import { RolePacket } from "@/lib/types";

export const sierraRole: RolePacket = {
  slug: "sierra-software-engineer-agent",
  company: "Sierra",
  title: "Software Engineer, Agent",
  summary:
    "A production-focused AI agent engineering role centered on shipping revenue-critical enterprise agents, owning the full agent development lifecycle, and shaping the platform through direct customer work.",
  themes: [
    "production agent systems",
    "enterprise customer outcomes",
    "platform evolution",
    "craftsmanship and speed",
    "full lifecycle ownership",
  ],
  fit:
    "Best framed as elite product engineering for AI agents in production, with customer obsession and strong execution judgment.",
  scorecard: {
    mission:
      "Build production-grade AI agents that materially improve enterprise customer experience and business outcomes.",
    work:
      "Own agent design, deployment, tuning, platform feedback, and customer-facing iteration from pilot through production.",
    interviewStyle:
      "Likely heavy on execution, ownership, customer reasoning, reliability, and engineering taste under pressure.",
    edge:
      "Show that you can ship robust AI systems fast while staying grounded in customer outcomes and platform leverage.",
  },
  curriculum: [
    {
      id: "production-agents",
      title: "Production-grade AI agent engineering",
      whyItMatters:
        "Sierra is explicit that these are not prototypes, they are core systems operating in finance, healthcare, commerce, and other high-stakes environments.",
      outcomes: [
        "Describe what production readiness means for an agent",
        "Reason about reliability and observability",
        "Connect architecture choices to business outcomes",
      ],
      lessons: [
        {
          title: "What production-grade really means",
          summary:
            "An enterprise AI agent is only good if it behaves reliably under realistic operational stress.",
          bullets: [
            "Clear failure handling matters as much as happy-path quality",
            "Latency, escalation, auditability, and trust are product features",
            "Operational observability is part of the core system, not an afterthought",
          ],
          drills: [
            "Explain how you would know an agent is safe to roll out to more traffic",
            "Describe what traces, metrics, and QA loops you would insist on",
          ],
        },
        {
          title: "Systems over demos",
          summary:
            "Sierra wants builders who can move from demo energy to sustained production quality.",
          bullets: [
            "Plan for degraded modes and escalation paths",
            "Use evals and monitoring to close the feedback loop",
            "Build with maintainability and operator trust in mind",
          ],
        },
      ],
    },
    {
      id: "agent-dev-lifecycle",
      title: "The Agent Development Lifecycle",
      whyItMatters:
        "The role explicitly mentions owning the full lifecycle and setting best practices for ADLC.",
      outcomes: [
        "Define a clear lifecycle from pilot to iteration",
        "Show what high-quality ownership looks like",
        "Translate customer needs into a platform advantage",
      ],
      lessons: [
        {
          title: "ADLC stages",
          summary:
            "Treat agent development like a disciplined product and systems loop.",
          bullets: [
            "Discovery: understand user goals, constraints, and business metrics",
            "Prototype: prove capability fast without pretending it is production",
            "Instrumentation: add evals, traces, human review, and fallback logic",
            "Deployment: controlled rollout with explicit success criteria",
            "Iteration: refine quality while feeding platform learnings back upstream",
          ],
        },
      ],
    },
    {
      id: "customer-obsession",
      title: "Customer obsession with engineering taste",
      whyItMatters:
        "Sierra's values are loud and specific: trust, customer obsession, craftsmanship, intensity, family.",
      outcomes: [
        "Demonstrate you can work directly with customers without becoming purely reactive",
        "Balance speed, polish, and robustness",
        "Show platform-building instincts from customer engagements",
      ],
      lessons: [
        {
          title: "Customer work as product input",
          summary:
            "They do not want a feature factory. They want engineers who can generalize from customer pain.",
          bullets: [
            "Listen for patterns, not just requests",
            "Protect product coherence while solving urgent customer issues",
            "Use direct customer work to shape shared tooling and platform capabilities",
          ],
        },
      ],
    },
  ],
  interviewBank: [
    {
      id: "s1",
      prompt:
        "How would you decide whether an AI agent is ready to move from pilot to production for an enterprise customer?",
      intent:
        "Tests production judgment, risk awareness, and metrics thinking.",
      strongAnswerShape: [
        "Define user and business success metrics",
        "Set quality thresholds and escalation paths",
        "Require observability, evals, and staged rollout",
        "Explain how to monitor and iterate post-launch",
      ],
    },
    {
      id: "s2",
      prompt:
        "A customer wants a capability that would complicate the platform. How do you handle it?",
      intent:
        "Tests product judgment, customer handling, and platform instincts.",
      strongAnswerShape: [
        "Understand the underlying need, not just the requested feature",
        "Assess whether the pattern is likely to recur",
        "Offer a pragmatic near-term path and a principled longer-term view",
        "Protect platform quality while preserving customer trust",
      ],
    },
    {
      id: "s3",
      prompt:
        "What does great craftsmanship look like in AI agent engineering?",
      intent:
        "Tests engineering taste, detail orientation, and quality bar.",
      strongAnswerShape: [
        "Clear UX and trustworthy behavior",
        "Clean system boundaries and good observability",
        "Low-friction operator experience and debuggability",
        "Willingness to fix the rough edges others ignore",
      ],
    },
  ],
  companyNotes: [
    {
      title: "What they seem to value",
      body: [
        "Builders who can ship quickly and own outcomes end to end",
        "Customer obsession paired with technical depth",
        "High standards for quality, polish, and platform leverage",
        "Comfort working in intensity without becoming chaotic",
      ],
    },
    {
      title: "What to emphasize about yourself",
      body: [
        "You are a strong software engineer first, with AI pragmatism layered on top",
        "You care about real systems and operator trust, not toy demos",
        "You know how to convert messy external requests into coherent product direction",
        "You can move fast without losing taste",
      ],
    },
  ],
  prepPlan: [
    {
      day: "Day 1",
      focus: "Production agent systems",
      tasks: [
        "Define your own checklist for production readiness in AI agents",
        "Prepare one system story that demonstrates reliability judgment",
      ],
    },
    {
      day: "Day 2",
      focus: "ADLC and platform thinking",
      tasks: [
        "Write a one-page view of the ideal agent development lifecycle",
        "Prepare an example of turning customer work into reusable tooling or platform improvements",
      ],
    },
    {
      day: "Day 3",
      focus: "Taste, customer obsession, and execution",
      tasks: [
        "Practice answering how you trade off speed and quality",
        "Prepare a story where attention to detail materially improved the product",
      ],
    },
  ],
};
