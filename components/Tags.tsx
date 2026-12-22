export default function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => <li key={t} className="rounded-full border border-line bg-low px-3 py-1 text-[13px] font-medium text-ink">{t}</li>)}
    </ul>
  );
}
