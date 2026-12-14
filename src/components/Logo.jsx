export function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-moss-600/25 ring-1 ring-moss-400/35">
        <span className="text-sm font-black tracking-widest text-moss-200">
          OH
        </span>
      </div>
      <div className="min-w-0 leading-tight">
        <div className="text-sm font-extrabold tracking-wide text-stone-50">
          Ohio Hardscapes
        </div>
        <div className="truncate text-[11px] font-semibold tracking-wide text-stone-300">
          Patios • Walls • Outdoor Living
        </div>
      </div>
    </div>
  )
}

