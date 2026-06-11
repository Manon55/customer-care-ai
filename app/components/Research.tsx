const reports = [
  {
    tag: "Gartner",
    year: "2024",
    title: "Predicts 2024: AI Reshapes Customer Service",
    summary: "By 2027, chatbots will become the primary customer service channel for roughly a quarter of organizations.",
    link: "https://www.gartner.com",
  },
  {
    tag: "McKinsey",
    year: "2023",
    title: "The State of AI in Customer Operations",
    summary: "AI-powered customer service tools can reduce issue resolution time by up to 40% while improving CSAT scores.",
    link: "https://www.mckinsey.com",
  },
  {
    tag: "Forrester",
    year: "2024",
    title: "The AI-Augmented Agent of the Future",
    summary: "Agents using AI assistance handle 14% more conversations per hour and show 25% higher job satisfaction.",
    link: "https://www.forrester.com",
  },
  {
    tag: "Zendesk",
    year: "2024",
    title: "CX Trends 2024: Intelligent CX",
    summary: "70% of CX leaders plan to integrate generative AI into customer touchpoints within the next two years.",
    link: "https://www.zendesk.com",
  },
  {
    tag: "IBM",
    year: "2023",
    title: "The Value of AI-Powered Customer Service",
    summary: "Companies using AI in customer care see a 3.5× return on investment within the first 18 months of deployment.",
    link: "https://www.ibm.com",
  },
  {
    tag: "Salesforce",
    year: "2024",
    title: "State of Service, 6th Edition",
    summary: "83% of service decision-makers say AI helps them serve customers faster; 79% say it reduces operational costs.",
    link: "https://www.salesforce.com",
  },
];

export default function Research() {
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
          {reports.map((r, i) => (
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
                <span
                  className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{ background: "rgba(45,232,176,0.1)", color: "#2de8b0" }}
                >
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
              <span className="text-xs font-medium" style={{ color: "#2de8b0" }}>
                Read more →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
