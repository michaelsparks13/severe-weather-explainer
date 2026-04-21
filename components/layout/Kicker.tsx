type KickerProps = {
  numeral?: string;
  label: string;
  className?: string;
};

export function Kicker({ numeral, label, className = "" }: KickerProps) {
  return (
    <p className={`font-kicker text-current/70 ${className}`}>
      {numeral && <span>Chapter {numeral}</span>}
      {numeral && <span className="mx-2 opacity-50">·</span>}
      <span>{label}</span>
    </p>
  );
}
