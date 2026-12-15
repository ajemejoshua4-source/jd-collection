import { cn } from '@/utils'

interface LengthSelectorProps {
  lengths: number[]
  value: number
  onChange: (length: number) => void
}

export function LengthSelector({ lengths, value, onChange }: LengthSelectorProps) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.2em]">
        <span>Length</span>
        <span className="font-normal normal-case tracking-normal text-brand-deep/60">{value} inches</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {lengths.map((length) => {
          const selected = length === value
          return (
            <label
              key={length}
              className={cn(
                'flex h-11 min-w-14 cursor-pointer items-center justify-center border px-3 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand',
                selected
                  ? 'border-brand bg-brand text-ivory'
                  : 'border-brand-deep/20 bg-paper text-brand-deep hover:border-brand-deep',
              )}
            >
              <input
                type="radio"
                name="length"
                value={length}
                checked={selected}
                onChange={() => onChange(length)}
                className="sr-only"
              />
              {length}&quot;
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
