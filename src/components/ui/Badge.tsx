interface BadgeProps {
  label: string;
  tone?: "orange" | "dark";
}

export function Badge({ label, tone = "orange" }: BadgeProps) {
  const toneClass =
    tone === "orange"
      ? "bg-orange text-black"
      : "bg-black text-ink border border-line";
  return (
    <span className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide ${toneClass}`}>
      {label}
    </span>
  );
}
