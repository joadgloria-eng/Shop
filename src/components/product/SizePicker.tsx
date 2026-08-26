interface SizePickerProps {
  sizes: number[];
  selected: number | null;
  onSelect: (size: number) => void;
}

export function SizePicker({ sizes, selected, onSelect }: SizePickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((size) => (
        <button
          key={size}
          onClick={() => onSelect(size)}
          className={`flex h-11 w-11 items-center justify-center rounded-lg border font-mono text-sm font-bold transition-colors ${
            selected === size
              ? "border-orange bg-orange text-black"
              : "border-line bg-charcoal text-ink hover:border-ink"
          }`}
        >
          {size}
        </button>
      ))}
    </div>
  );
}
