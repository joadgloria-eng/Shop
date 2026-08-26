function formatFcfa(value: number) {
  return `${value.toLocaleString("fr-FR")} F`;
}

interface PriceTagProps {
  price: number;
  oldPrice?: number | null;
  size?: "sm" | "lg";
}

export function PriceTag({ price, oldPrice, size = "sm" }: PriceTagProps) {
  const nowClass = size === "lg" ? "text-2xl" : "text-sm";
  return (
    <div className="flex items-baseline gap-2 font-mono">
      <span className={`font-bold ${nowClass}`}>{formatFcfa(price)}</span>
      {oldPrice ? <span className="text-xs text-muted line-through">{formatFcfa(oldPrice)}</span> : null}
    </div>
  );
}
