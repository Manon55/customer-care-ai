const bigStats = [
  { value: "91%", label: "of CS leaders face executive pressure to implement AI in 2026", source: "Gartner, Feb 2026" },
  { value: "80%", label: "of common service issues will be resolved by agentic AI autonomously by 2029", source: "Gartner, Mar 2025" },
  { value: "$2.3M", label: "average annual savings for a 500-agent contact centre using AI for after-call work", source: "McKinsey, 2025" },
  { value: "128%", label: "more likely to report high ROI for companies prioritising AI personalisation", source: "Zendesk, 2025" },
];

const smallStats = [
  { value: "50%", label: "of service cases expected to be resolved by AI by 2027 (up from 30% in 2025)", source: "Salesforce, 2025" },
  { value: "49%", label: "of customer service jobs forecast to disappear by 2030", source: "Forrester, 2026" },
  { value: "90%", label: "of AI-forward CX teams report positive ROI from AI tools", source: "Zendesk, 2025" },
  { value: "88%", label: "of companies now use AI in at least one business function", source: "McKinsey, Nov 2025" },
  { value: "250%", label: "jump in 'shadow AI' usage by agents using unapproved tools YoY", source: "Zendesk, 2025" },
  { value: "30%", label: "reduction in operational costs expected from agentic AI by 2029", source: "Gartner, Mar 2025" },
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {bigStats.map((s, i) => (
            <div key={i} className="rounded-2xl p-7 flex flex-col gap-3"
              style={{
                background: "rgba(13,27,46,0.9)",
                border: "1px solid rgba(45,232,176,0.12)",
                boxShadow: "0 4px 32px rgba(0,0,0,0.3)",
              }}>
              <p className="text-5xl font-bold" style={{ color: "#2de8b0" }}>{s.value}</p>
              <p className="text-sm leading-snug" style={{ color: "#7a90b0" }}>{s.label}</p>
              <p className="text-xs mt-auto" style={{ color: "rgba(122,144,176,0.6)" }}>{s.source}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {smallStats.map((s, i) => (
            <div key={i} className="rounded-xl px-6 py-5 flex items-start gap-5"
              style={{
                background: "rgba(13,27,46,0.6)",
                border: "1px solid rgba(45,232,176,0.08)",
              }}>
              <span className="text-2xl font-bold shrink-0 w-16 pt-0.5" style={{ color: "#e8f0fe" }}>{s.value}</span>
              <div>
                <span className="text-sm block" style={{ color: "#7a90b0" }}>{s.label}</span>
                <span className="text-xs mt-1 block" style={{ color: "rgba(122,144,176,0.5)" }}>{s.source}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
