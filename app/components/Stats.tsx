const bigStats = [
  { value: "73%", label: "of customers say they prefer AI-assisted support for simple questions", source: "Zendesk 2024" },
  { value: "40%", label: "average reduction in average handle time with AI agent assist", source: "McKinsey 2023" },
  { value: "3.5×", label: "ROI for companies deploying AI in customer service within 18 months", source: "IBM 2023" },
  { value: "80B", prefix: "$", label: "projected global market for AI in customer service by 2030", source: "Grand View Research" },
];

const smallStats = [
  { value: "83%", label: "of service pros say AI helps serve customers faster" },
  { value: "25%", label: "higher agent job satisfaction with AI assistance" },
  { value: "70%", label: "of CX leaders plan to integrate GenAI within 2 years" },
  { value: "14%", label: "more conversations per hour handled by AI-augmented agents" },
  { value: "~25%", label: "of organizations will use chatbots as primary channel by 2027" },
  { value: "79%", label: "say AI in service reduces operational costs" },
];

export default function Stats() {
  return (
    <section id="stats" className="py-28 px-8" style={{ background: "rgba(13,27,46,0.4)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold mb-4 flex items-center gap-3"
            style={{ color: "#2de8b0" }}>
            <span className="w-8 h-px inline-block" style={{ background: "#2de8b0" }} />
            Stats &amp; Data
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold" style={{ fontFamily: "Georgia, serif", color: "#e8f0fe" }}>
            By the numbers
          </h2>
        </div>

        {/* Big stat cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {bigStats.map((s, i) => (
            <div
              key={i}
              className="rounded-2xl p-7 flex flex-col gap-3"
              style={{
                background: "rgba(13,27,46,0.9)",
                border: "1px solid rgba(45,232,176,0.12)",
                boxShadow: "0 4px 32px rgba(0,0,0,0.3)",
              }}
            >
              <p className="text-5xl font-bold" style={{ color: "#2de8b0" }}>
                {s.prefix}{s.value}
              </p>
              <p className="text-sm leading-snug" style={{ color: "#7a90b0" }}>{s.label}</p>
              <p className="text-xs mt-auto" style={{ color: "rgba(122,144,176,0.6)" }}>{s.source}</p>
            </div>
          ))}
        </div>

        {/* Small stats grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {smallStats.map((s, i) => (
            <div
              key={i}
              className="rounded-xl px-6 py-5 flex items-center gap-5"
              style={{
                background: "rgba(13,27,46,0.6)",
                border: "1px solid rgba(45,232,176,0.08)",
              }}
            >
              <span className="text-2xl font-bold shrink-0 w-16" style={{ color: "#e8f0fe" }}>{s.value}</span>
              <span className="text-sm" style={{ color: "#7a90b0" }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
