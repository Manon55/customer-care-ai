export default function Footer() {
  return (
    <footer className="py-12 px-8 border-t" style={{ borderColor: "rgba(45,232,176,0.1)" }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div>
            <p className="text-lg font-bold tracking-tight" style={{ color: "#e8f0fe" }}>
              CX<span style={{ color: "#2de8b0" }}>×</span>AI
            </p>
            <p className="text-xs" style={{ color: "#7a90b0" }}>by Pon Datalab</p>
          </div>
        </div>
        <p className="text-sm text-center" style={{ color: "#7a90b0" }}>
          Curated intelligence on AI in customer care —<br className="hidden sm:block" /> built by Pon&apos;s in-house Data &amp; AI team.
        </p>
        <div className="flex gap-6 text-sm" style={{ color: "#7a90b0" }}>
          {["Research", "Stats", "Trends"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
