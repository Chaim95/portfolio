export function TagList({ items, label }: { items: string[]; label: string }) {
  if (items.length === 0) return null;

  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="mono rounded-sm bg-raised px-2 py-0.5 text-[13px] leading-[18px] text-ink-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
