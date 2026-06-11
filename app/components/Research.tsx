import type { ContentItem } from "@/app/lib/types";

const staticReports = [
  {
    tag: "Gartner",
    year: "Feb 2026",
    title: "91% of Customer Service Leaders Under Pressure to Implement AI",
    summary: "Survey of 321 CS leaders: 91% face executive pressure to implement AI in 2026. Only 20% report actual headcount reduction — 55% handle higher volumes with the same staff.",
    link: "https://www.gartner.com/en/newsroom/press-releases/2026-02-18-gartner-survey-finds-ninety-one-percent-of-customer-service-leaders-under-pressure-to-implement-ai-in-2026",
  },
  {
    tag: "Gartner",
    year: "Mar 2025",
    title: "Agentic AI Will Autonomously Resolve 80% of Common Service Issues by 2029",
    summary: "Agentic AI will handle 80% of routine issues without human intervention by 2029, reducing operational costs by 30%. But 40% of agentic AI projects will be cancelled by 2027 due to unclear business value.",
    link: "https://www.gartner.com/en/newsroom/press-releases/2025-03-05-gartner-predicts-agentic-ai-will-autonomously-resolve-80-percent-of-common-customer-service-issues-without-human-intervention-by-20290",
  },
  {
    tag: "Zendesk",
    year: "2025",
    title: "CX Trends 2025: Human-Centric AI Drives Loyalty",
    summary: "90% of AI-forward CX teams report positive ROI. Companies prioritising AI personalisation are 128% more likely to report high ROI. Shadow AI usage jumped 250% year-on-year.",
    link: "https://www.zendesk.com/newsroom/articles/2025-cx-trends-report/",
  },
  {
    tag: "Salesforce",
    year: "2025",
    title: "State of Service Report, 7th Edition",
    summary: "AI jumped from #10 to #2 on service leaders' priority lists in a single year. 30% of service cases now resolved by AI — expected to reach 50% by 2027.",
    link: "https://www.salesforce.com/news/stories/state-of-service-report-announcement-2025/",
  },
  {
    tag: "McKinsey",
    year: "Nov 2025",
    title: "The State of AI in 2025: Agents, Innovation, and Transformation",
    summary: "88% of companies use AI in at least one function. For 500-agent contact centres, McKinsey estimates $2.3M in average annual savings from AI for after-call work alone.",
    link: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
  },
  {
    tag: "Forrester",
    year: "2026",
    title: "Predictions 2026: AI Gets Real for Customer Service",
    summary: "1 in 4 brands will see 10% gains in self-service success. But 3 in 10 will damage their CX through poorly implemented AI. 49% of CS jobs forecast to disappear by 2030.",
    link: "https://www.forrester.com/blogs/2026-the-year-ai-gets-real-for-customer-service-but-its-not-glamorous-work/",
  },
  {
    tag: "Deloitte",
    year: "2025",
    title: "Customer Service Excellence 2025",
    summary: "AI adoption in contact centres increased 15% from 2023–2025. Yet average CX scores dropped 0.5 points — adding AI without integration does not automatically improve experience.",
    link: "https://www.deloittedigital.com/be/en/insights/perspective/customer-service-excellence-2025.html",
  },
  {
    tag: "Zendesk",
    year: "Late 2025",
    title: "CX Trends 2026: The Era of Contextual Intelligence",
    summary: "AI now understands full relationship history, sentiment and intent in real time — shifting service from reactive to proactive, anticipating problems before customers raise them.",
    link: "https://www.zendesk.com/newsroom/articles/ai-ushers-in-era-of-contextual-intelligence-redefining-customer-experience-in-2026/",
  },
];

export default function Research({ dynamicItems = [] }: { dynamicItems?: ContentItem[] }) {
  const dynamic = dynamicItems.filter((i) => i.type === "research");
  const allReports = [...staticReports, ...dynamic.map((d) => ({
    tag: d.tag,
    year: d.date,
    title: d.title,
    summary: d.summary,
    link: d.link ?? d.pdfUrl ?? "#",
  }))];

  return (
    <section id="research" className="py-28 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold mb-4 flex items-center gap-3"
            style={{ color: "#2de8b0" }}>
            <span className="w-8 h-px inline-block" style={{ background: "#2de8b0" }} />
            Research &amp; Reports
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold" style={{ fontFamily: "Georgia, serif", color: "#e8f0fe" }}>
            What the research says
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {allReports.map((r, i) => (
            <a
              key={i}
              href={r.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl p-7 flex flex-col gap-4 transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: "rgba(13,27,46,0.8)",
                border: "1px solid rgba(45,232,176,0.1)",
                boxShadow: "0 4px 32px rgba(0,0,0,0.2)",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded"
                  style={{ background: "rgba(45,232,176,0.1)", color: "#2de8b0" }}>
                  {r.tag}
                </span>
                <span className="text-xs" style={{ color: "#7a90b0" }}>{r.year}</span>
              </div>
              <h3 className="text-base font-semibold leading-snug group-hover:text-[#2de8b0] transition-colors duration-200"
                style={{ color: "#e8f0fe" }}>
                {r.title}
              </h3>
              <p className="text-sm leading-relaxed flex-1" style={{ color: "#7a90b0" }}>
                {r.summary}
              </p>
              <span className="text-xs font-medium" style={{ color: "#2de8b0" }}>Read more →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
