interface ColorPickerProps {
  colors: string[];
  selected: string | null;
  onSelect: (color: string) => void;
}

export function ColorPicker({ colors, selected, onSelect }: ColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => onSelect(color)}
          className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors ${
            selected === color
              ? "border-orange bg-orange text-black"
              : "border-line bg-charcoal text-ink hover:border-ink"
          }`}
        >
          {color}
        </button>
      ))}
    </div>
  );
}
