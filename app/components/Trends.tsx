import type { ContentItem } from "@/app/lib/types";

const staticTrends = [
  {
    category: "Agentic AI",
    date: "Mar 2025",
    title: "Agentic AI takes over tier-1 support",
    body: "Gartner predicts agentic AI will autonomously resolve 80% of common customer service issues by 2029 — taking real actions like cancelling memberships and negotiating rates, not just answering questions.",
  },
  {
    category: "Human + AI",
    date: "Dec 2025",
    title: "Blended intelligence is the winning model",
    body: "Gartner frames 'blending human strengths with AI intelligence' as the #1 priority for 2026. Agents shift from answering routine queries to managing AI systems and handling complex emotional cases.",
  },
  {
    category: "Self-Service Risk",
    date: "2026",
    title: "AI self-service backlash is coming",
    body: "Forrester warns 3 in 10 firms will damage their CX in 2026 by deploying AI self-service before it's ready, driven by cost-cutting pressure over data quality and process redesign.",
  },
  {
    category: "Scaling Gap",
    date: "Nov 2025",
    title: "72% use GenAI — but can't scale it",
    body: "McKinsey finds two-thirds of GenAI adopters have not begun scaling across the organisation. Only 39% report measurable financial impact. In CX, this shows as pilots that work in demos but fail across all journeys.",
  },
  {
    category: "Contextual AI",
    date: "Late 2025",
    title: "Contextual Intelligence: the new CX standard",
    body: "Zendesk's 2026 CX Trends declares the era of Contextual Intelligence — AI understanding full relationship history, sentiment and intent in real time to anticipate customer problems before they're raised.",
  },
  {
    category: "Workforce",
    date: "2025–2026",
    title: "Role transformation, not mass layoffs (yet)",
    body: "Gartner finds only 20% of CS leaders have reduced headcount due to AI. The shift is from handling tickets to managing AI systems. Forrester predicts the larger job losses come by 2030.",
  },
];

export default function Trends({ dynamicItems = [] }: { dynamicItems?: ContentItem[] }) {
  const dynamic = dynamicItems.filter((i) => i.type === "trend");
  const allTrends = [...staticTrends, ...dynamic.map((d) => ({
    category: d.tag,
    date: d.date,
    title: d.title,
    body: d.summary,
  }))];

  return (
    <section id="trends" className="py-28 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold mb-4 flex items-center gap-3"
            style={{ color: "#2de8b0" }}>
            <span className="w-8 h-px inline-block" style={{ background: "#2de8b0" }} />
            Trends &amp; News
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold" style={{ fontFamily: "Georgia, serif", color: "#e8f0fe" }}>
            What&apos;s shaping the field
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {allTrends.map((t, i) => (
            <article key={i} className="rounded-2xl p-8 flex flex-col gap-4 transition-all duration-300 hover:scale-[1.01]"
              style={{
                background: "rgba(13,27,46,0.8)",
                border: "1px solid rgba(45,232,176,0.1)",
                boxShadow: "0 4px 32px rgba(0,0,0,0.2)",
              }}>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded"
                  style={{ background: "rgba(45,232,176,0.1)", color: "#2de8b0" }}>
                  {t.category}
                </span>
                <span className="text-xs" style={{ color: "#7a90b0" }}>{t.date}</span>
              </div>
              <h3 className="text-lg font-semibold leading-snug" style={{ color: "#e8f0fe" }}>{t.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#7a90b0" }}>{t.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
