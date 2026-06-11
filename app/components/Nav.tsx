export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
      style={{ background: "linear-gradient(to bottom, rgba(6,13,26,0.95), transparent)" }}>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight" style={{ color: "#e8f0fe" }}>
            CX<span style={{ color: "#2de8b0" }}>×</span>AI
          </span>
        </div>
        {/* Divider */}
        <span className="hidden sm:block w-px h-5" style={{ background: "rgba(255,255,255,0.15)" }} />
        <div className="hidden sm:flex flex-col leading-tight">
          <span className="text-xs font-semibold" style={{ color: "#e8f0fe" }}>Pon Datalab</span>
          <span className="text-[10px] uppercase tracking-widest" style={{ color: "#7a90b0" }}>Intelligence Hub</span>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: "#7a90b0" }}>
        {["Research", "Stats", "Trends"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="hover:text-white transition-colors duration-200"
          >
            {item}
          </a>
        ))}
      </div>
      <a
        href="#research"
        className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:opacity-90"
        style={{ background: "#2de8b0", color: "#060d1a" }}
      >
        Explore →
      </a>
    </nav>
  );
}
