const trends = [
  {
    category: "Generative AI",
    date: "Jun 2025",
    title: "Agentic AI takes over tier-1 support",
    body: "Autonomous AI agents now handle entire support journeys — from intake to resolution — without human handoff for routine requests, reducing tickets reaching human agents by up to 60%.",
  },
  {
    category: "Voice AI",
    date: "May 2025",
    title: "Real-time voice AI goes mainstream",
    body: "Conversational voice AI with sub-200ms latency is being deployed at scale by telecom and financial services firms, with customer satisfaction scores matching — and sometimes exceeding — human agents.",
  },
  {
    category: "Agent Assist",
    date: "Apr 2025",
    title: "Co-pilot tools redefine agent roles",
    body: "Real-time AI co-pilots now suggest responses, surface knowledge base articles, and flag sentiment shifts during live conversations, shifting agents toward complex problem-solving.",
  },
  {
    category: "Personalisation",
    date: "Mar 2025",
    title: "Hyper-personalised service at scale",
    body: "AI systems combining CRM data, interaction history, and real-time intent signals can now deliver deeply contextual responses that match the tone and history of each customer relationship.",
  },
  {
    category: "Analytics",
    date: "Feb 2025",
    title: "Predictive churn prevention via CX AI",
    body: "Leading telecoms and SaaS companies are using AI to detect churn signals in customer service interactions and trigger proactive outreach — reducing churn rates by 15–20%.",
  },
  {
    category: "Ethics & Trust",
    date: "Jan 2025",
    title: "Transparency mandates reshape AI deployment",
    body: "New EU AI Act requirements are driving brands to build explainability into AI customer interactions — disclosing when AI is involved and giving customers an opt-out path.",
  },
];

export default function Trends() {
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
          {trends.map((t, i) => (
            <article
              key={i}
              className="rounded-2xl p-8 flex flex-col gap-4 transition-all duration-300 hover:scale-[1.01] cursor-pointer"
              style={{
                background: "rgba(13,27,46,0.8)",
                border: "1px solid rgba(45,232,176,0.1)",
                boxShadow: "0 4px 32px rgba(0,0,0,0.2)",
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{ background: "rgba(45,232,176,0.1)", color: "#2de8b0" }}
                >
                  {t.category}
                </span>
                <span className="text-xs" style={{ color: "#7a90b0" }}>{t.date}</span>
              </div>
              <h3 className="text-lg font-semibold leading-snug" style={{ color: "#e8f0fe" }}>
                {t.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#7a90b0" }}>
                {t.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
