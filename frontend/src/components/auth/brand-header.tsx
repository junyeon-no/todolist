type BrandHeaderProps = {
  title: string
  description: string
}

export function BrandHeader({ title, description }: BrandHeaderProps) {
  return (
    <div className="space-y-3 text-left">
      <div className="inline-flex items-center rounded-full border border-brand-500/25 bg-brand-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-brand-400">
        TodoList
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl">
          {title}
        </h1>
        <p className="text-sm leading-6 text-neutral-500">{description}</p>
      </div>
    </div>
  )
}
