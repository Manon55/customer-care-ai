const stats = [
  { value: "73%", label: "of customers prefer AI-assisted support for simple queries" },
  { value: "40%", label: "reduction in handle time with AI augmentation" },
  { value: "$80B", label: "projected AI in CX market size by 2030" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none animate-pulse-glow"
        style={{
          background: "radial-gradient(circle, rgba(45,232,176,0.12) 0%, transparent 70%)",
          transform: "translate(20%, -20%)",
        }}
      />
      {/* Subtle grid dots */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, #2de8b010 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full grid lg:grid-cols-2 gap-16 items-center py-24">
        {/* Left */}
        <div>
          <p className="text-xs uppercase tracking-[0.25em] font-semibold mb-6 flex items-center gap-3"
            style={{ color: "#2de8b0" }}>
            <span className="w-8 h-px inline-block" style={{ background: "#2de8b0" }} />
            Pon Datalab — Customer Care &amp; AI
          </p>
          <h1 className="text-6xl lg:text-7xl font-bold leading-[1.05] mb-6" style={{ fontFamily: "Georgia, serif" }}>
            <span style={{ color: "#e8f0fe" }}>The future of</span>
            <br />
            <span style={{ color: "#e8f0fe" }}>support is</span>
            <br />
            <span style={{ color: "#2de8b0" }}>intelligent.</span>
          </h1>
          <p className="text-lg leading-relaxed mb-10 max-w-md" style={{ color: "#7a90b0" }}>
            Curated research, key data, and emerging trends on how AI is reshaping customer care — built for teams who want to stay ahead.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#research"
              className="px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:opacity-90 flex items-center gap-2"
              style={{ background: "#2de8b0", color: "#060d1a" }}
            >
              Browse Research →
            </a>
            <a
              href="#trends"
              className="px-7 py-3.5 rounded-full font-semibold text-sm border transition-all duration-200 hover:border-white/30"
              style={{ border: "1px solid rgba(255,255,255,0.15)", color: "#e8f0fe" }}
            >
              Latest Trends
            </a>
          </div>
        </div>

        {/* Right — stat cards */}
        <div className="flex flex-col gap-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className="rounded-2xl p-7 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: "rgba(13,27,46,0.8)",
                border: "1px solid rgba(45,232,176,0.12)",
                boxShadow: "0 4px 32px rgba(0,0,0,0.3)",
              }}
            >
              <p className="text-4xl font-bold mb-2" style={{ color: i === 0 ? "#2de8b0" : "#e8f0fe" }}>
                {s.value}
                {i === 0 && <span style={{ color: "#2de8b0" }} />}
              </p>
              <p className="text-xs uppercase tracking-widest" style={{ color: "#7a90b0" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em]"
        style={{ color: "#7a90b0" }}>
        Scroll
      </p>
    </section>
  );
}
