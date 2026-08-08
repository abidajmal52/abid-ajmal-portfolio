function TechBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Technical grid */}
      <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:72px_72px]" />

      {/* Code symbols */}
      <div className="absolute left-[8%] top-[18%] text-4xl font-light text-white/[0.055]">
        {'</>'}
      </div>

      <div className="absolute right-[10%] top-[28%] text-5xl font-light text-white/[0.045]">
        {'{ }'}
      </div>

      {/* Binary */}
      <div className="absolute bottom-[20%] left-[12%] font-mono text-3xl text-white/[0.04]">
        {'01 10 01'}
      </div>

      <div className="absolute bottom-[28%] right-[12%] font-mono text-3xl text-white/[0.04]">
        {'[ ]'}
      </div>

      {/* Connection nodes */}
      <div className="absolute left-[24%] top-[32%] h-1.5 w-1.5 rounded-full bg-white/10" />
      <div className="absolute left-[34%] top-[42%] h-1 w-1 rounded-full bg-white/10" />
      <div className="absolute right-[28%] top-[38%] h-1.5 w-1.5 rounded-full bg-white/10" />
      <div className="absolute right-[20%] top-[48%] h-1 w-1 rounded-full bg-white/10" />

      {/* Connection lines */}
      <div className="absolute left-[24%] top-[32%] h-px w-[12%] rotate-[25deg] bg-white/[0.045]" />
      <div className="absolute right-[20%] top-[48%] h-px w-[10%] -rotate-[30deg] bg-white/[0.045]" />
    </div>
  )
}

export default TechBackground