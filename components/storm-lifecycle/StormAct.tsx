import { ReactNode } from "react";
import { Kicker } from "@/components/layout/Kicker";

type StormActProps = {
  id: string;
  numeral: string;
  title: string;
  kicker: string;
  children: ReactNode;
};

export function StormAct({ id, numeral, title, kicker, children }: StormActProps) {
  return (
    <section
      id={id}
      data-act={id}
      className="relative py-24 md:py-32 min-h-screen px-6 md:px-12"
    >
      <div className="max-w-3xl mx-auto">
        <Kicker numeral={numeral} label={kicker} className="mb-5 text-current/70" />
        <h2 className="font-serif text-[length:var(--type-act)] font-semibold mb-10 leading-[1.05]">
          {title}
        </h2>
        <div className="space-y-6 text-[length:var(--type-body)] leading-[1.7]">
          {children}
        </div>
      </div>
    </section>
  );
}
