import type { ContentItem } from "@/app/lib/types";

const staticTrends = [
  {
    category: "Agentic AI",
    date: "Mar 2025",
    title: "Agentic AI takes over tier-1 support",
    body: "Gartner predicts agentic AI will autonomously resolve 80% of common customer service issues by 2029 — taking real actions like cancelling memberships and negotiating rates, not just answering questions.",
    link: "https://www.gartner.com/en/newsroom/press-releases/2025-03-05-gartner-predicts-agentic-ai-will-autonomously-resolve-80-percent-of-common-customer-service-issues-without-human-intervention-by-20290",
  },
  {
    category: "Human + AI",
    date: "Dec 2025",
    title: "Blended intelligence is the winning model",
    body: "Gartner frames 'blending human strengths with AI intelligence' as the #1 priority for 2026. Agents shift from answering routine queries to managing AI systems and handling complex emotional cases.",
    link: "https://www.gartner.com/en/newsroom/press-releases/2025-12-17-customer-service-and-support-leaders-must-prioritize-blending-human-strengths-with-ai-intelligence-in-2026",
  },
  {
    category: "Self-Service Risk",
    date: "2026",
    title: "AI self-service backlash is coming",
    body: "Forrester warns 3 in 10 firms will damage their CX in 2026 by deploying AI self-service before it's ready, driven by cost-cutting pressure over data quality and process redesign.",
    link: "https://www.forrester.com/blogs/2026-the-year-ai-gets-real-for-customer-service-but-its-not-glamorous-work/",
  },
  {
    category: "Scaling Gap",
    date: "Nov 2025",
    title: "72% use GenAI — but can't scale it",
    body: "McKinsey finds two-thirds of GenAI adopters have not begun scaling across the organisation. Only 39% report measurable financial impact. In CX, this shows as pilots that work in demos but fail across all journeys.",
    link: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
  },
  {
    category: "Contextual AI",
    date: "Late 2025",
    title: "Contextual Intelligence: the new CX standard",
    body: "Zendesk's 2026 CX Trends declares the era of Contextual Intelligence — AI understanding full relationship history, sentiment and intent in real time to anticipate customer problems before they're raised.",
    link: "https://www.zendesk.com/newsroom/articles/ai-ushers-in-era-of-contextual-intelligence-redefining-customer-experience-in-2026/",
  },
  {
    category: "Workforce",
    date: "2025–2026",
    title: "Role transformation, not mass layoffs (yet)",
    body: "Gartner finds only 20% of CS leaders have reduced headcount due to AI. The shift is from handling tickets to managing AI systems. Forrester predicts the larger job losses come by 2030.",
    link: "https://www.gartner.com/en/newsroom/press-releases/2025-12-02-gartner-survey-finds-only-20-percent-of-customer-service-leaders-report-ai-driven-headcount-reduction",
  },
];

export default function Trends({ dynamicItems = [] }: { dynamicItems?: ContentItem[] }) {
  const dynamic = dynamicItems.filter((i) => i.type === "trend");
  const allTrends = [...staticTrends, ...dynamic.map((d) => ({
    category: d.tag,
    date: d.date,
    title: d.title,
    body: d.summary,
    link: d.link ?? d.pdfUrl,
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
            <a
              key={i}
              href={t.link ?? "#"}
              target={t.link ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group rounded-2xl p-8 flex flex-col gap-4 transition-all duration-300 hover:scale-[1.01]"
              style={{
                background: "rgba(13,27,46,0.8)",
                border: "1px solid rgba(45,232,176,0.1)",
                boxShadow: "0 4px 32px rgba(0,0,0,0.2)",
                textDecoration: "none",
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded"
                  style={{ background: "rgba(45,232,176,0.1)", color: "#2de8b0" }}>
                  {t.category}
                </span>
                <span className="text-xs" style={{ color: "#7a90b0" }}>{t.date}</span>
              </div>
              <h3 className="text-lg font-semibold leading-snug group-hover:text-[#2de8b0] transition-colors duration-200"
                style={{ color: "#e8f0fe" }}>{t.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#7a90b0" }}>{t.body}</p>
              {t.link && (
                <span className="text-xs font-medium mt-auto" style={{ color: "#2de8b0" }}>Read more →</span>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
