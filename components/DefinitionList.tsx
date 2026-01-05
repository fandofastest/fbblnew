type Item = { term: string; detail: string }

export default function DefinitionList({ items }: { items: Item[] }) {
  if (!items?.length) return null
  return (
    <dl className="divide-y divide-gray-200">
      {items.map((it) => (
        <div key={it.term} className="grid grid-cols-3 gap-4 py-2">
          <dt className="col-span-1 text-sm text-gray-600">{it.term}</dt>
          <dd className="col-span-2 text-sm font-medium text-brand-dark">{it.detail}</dd>
        </div>
      ))}
    </dl>
  )
}
