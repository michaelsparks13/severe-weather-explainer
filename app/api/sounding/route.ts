import { NextRequest, NextResponse } from "next/server";

export const revalidate = 21600; // 6 hours

type IemProfileLevel = {
  pres?: number | null;
  tmpc?: number | null;
  dwpc?: number | null;
  hght?: number | null;
};

type IemProfile = {
  station?: string;
  valid?: string;
  profile?: IemProfileLevel[];
};

type IemResponse = {
  profiles?: IemProfile[];
  // Legacy shape (some endpoints use data[] with pressure_mb / hght_m)
  data?: Array<{
    pressure_mb?: number;
    tmpc?: number;
    dwpc?: number;
    hght_m?: number;
  }>;
};

export async function GET(req: NextRequest) {
  const station = req.nextUrl.searchParams.get("station");
  const ts = req.nextUrl.searchParams.get("ts");

  if (!station || !/^[A-Z0-9]{3,5}$/.test(station)) {
    return NextResponse.json({ error: "invalid station" }, { status: 400 });
  }
  if (!ts || !/^\d{4}-\d{2}-\d{2}T\d{2}:00:00Z$/.test(ts)) {
    return NextResponse.json(
      { error: "invalid ts — expect ISO at 00Z or 12Z" },
      { status: 400 },
    );
  }

  // IEM raob.py expects ts in %Y%m%d%H%M format (e.g. 202504201200)
  const tsPath = ts.replace(/[-T:Z]/g, "").slice(0, 12);
  const url = `https://mesonet.agron.iastate.edu/json/raob.py?ts=${tsPath}&station=${station}`;

  const res = await fetch(url, { next: { revalidate: 21600 } });
  if (!res.ok) {
    return NextResponse.json({ error: `IEM returned ${res.status}` }, { status: 502 });
  }
  const raw = (await res.json()) as IemResponse;

  // IEM raob.py returns profiles[].profile[] with pres/hght/tmpc/dwpc
  // Fall back to legacy data[] shape (pressure_mb/hght_m) if needed.
  const srcLevels: Array<{ p_hpa: number; t_c: number; td_c: number; h_m: number }> = [];

  if (raw.profiles && raw.profiles.length > 0) {
    const profile = raw.profiles[0].profile ?? [];
    for (const l of profile) {
      if (
        l.pres != null &&
        l.tmpc != null &&
        l.dwpc != null &&
        l.hght != null
      ) {
        srcLevels.push({ p_hpa: l.pres, t_c: l.tmpc, td_c: l.dwpc, h_m: l.hght });
      }
    }
  } else if (raw.data) {
    for (const l of raw.data) {
      if (
        l.pressure_mb != null &&
        l.tmpc !== undefined &&
        l.dwpc !== undefined &&
        l.hght_m !== undefined
      ) {
        srcLevels.push({ p_hpa: l.pressure_mb, t_c: l.tmpc!, td_c: l.dwpc!, h_m: l.hght_m! });
      }
    }
  }

  const levels = srcLevels.sort((a, b) => b.p_hpa - a.p_hpa);

  if (levels.length < 4) {
    return NextResponse.json({ error: "insufficient sounding data" }, { status: 404 });
  }

  return NextResponse.json({ station, time: ts, levels });
}
