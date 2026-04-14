import { RolePacket } from "@/lib/types";

export const openAiRole: RolePacket = {
  slug: "openai-startups-deployment-engineer",
  company: "OpenAI",
  title: "AI Deployment Engineer, Startups",
  location: "Singapore",
  summary:
    "A high-agency applied AI role at the intersection of startup customers, agent workflows, evaluation systems, and product feedback loops.",
  themes: [
    "applied ai systems",
    "customer-facing engineering",
    "eval design",
    "prompt and agent iteration",
    "startup ecosystem credibility",
  ],
  fit:
    "Best framed as product-minded applied AI engineering plus founder-facing technical judgment, not pure research and not generic solutions engineering.",
  scorecard: {
    mission:
      "Help frontier startups deploy OpenAI technology effectively, then convert real customer pain into durable product and model improvements.",
    work:
      "Debug workflows, prototype prompts and agents, create evals, extract product signals, and present credibly to technical startup audiences.",
    interviewStyle:
      "Likely heavy on ambiguity, systems thinking, customer empathy, model behavior reasoning, and communication range.",
    edge:
      "Show that you can transform messy real-world usage into repeatable evaluation and product improvements, not just patch a customer issue.",
  },
  curriculum: [
    {
      id: "workflow-diagnosis",
      title: "Diagnosing AI workflow failures",
      whyItMatters:
        "OpenAI will want someone who can locate the true bottleneck across model behavior, prompt design, tool use, retrieval, and product UX.",
      outcomes: [
        "Reason clearly about failure modes in multi-step AI systems",
        "Separate model problems from orchestration and product problems",
        "Explain tradeoffs in a crisp founder-friendly way",
      ],
      lessons: [
        {
          title: "Failure mode taxonomy",
          summary:
            "Build a mental map for where AI systems actually break in production.",
          bullets: [
            "Prompt ambiguity creates inconsistent intent capture",
            "Tool schemas and side effects often fail harder than the model",
            "RAG quality depends more on retrieval discipline than chunking mythology",
            "Bad UX can masquerade as bad model quality",
          ],
          drills: [
            "Take one workflow and name the top five plausible failure points",
            "Practice saying what evidence would distinguish one failure mode from another",
          ],
        },
        {
          title: "From anecdote to signal",
          summary:
            "Turn startup complaints into evidence the product and research teams can use.",
          bullets: [
            "Capture inputs, expected outputs, and observed failure behavior",
            "Cluster issues by pattern rather than account",
            "Create evals that reproduce the failure and measure improvement",
          ],
        },
      ],
    },
    {
      id: "evals-and-durability",
      title: "Evaluation systems and durable improvements",
      whyItMatters:
        "This role explicitly wants reproducible evals and reusable quality improvements rather than one-off customer fixes.",
      outcomes: [
        "Explain what makes an eval useful",
        "Design metrics that preserve reality instead of gaming it",
        "Connect customer work to roadmap and research feedback",
      ],
      lessons: [
        {
          title: "Good evals",
          summary: "A good eval mirrors user value and catches regressions early.",
          bullets: [
            "Use concrete representative tasks",
            "Measure both quality and failure severity",
            "Include edge cases from actual users",
            "Keep the eval understandable enough to drive action",
          ],
        },
        {
          title: "Durable improvement mindset",
          summary:
            "Interviewers will likely test whether you reach for systems, not heroics.",
          bullets: [
            "Prefer reusable prompts, tools, guardrails, and eval harnesses",
            "Document a pattern so the next similar customer starts ahead",
            "Feed product and research with precise artifacts, not vibes",
          ],
        },
      ],
    },
    {
      id: "founder-facing-communication",
      title: "Founder-facing and ecosystem communication",
      whyItMatters:
        "The posting explicitly calls out presentations, demos, and startup ecosystem relationship-building.",
      outcomes: [
        "Speak at both strategic and implementation levels",
        "Earn trust with technical founders",
        "Present a sharp but humble point of view on AI systems",
      ],
      lessons: [
        {
          title: "Communication range",
          summary:
            "You need to move cleanly between room-level strategy and logs-level diagnosis.",
          bullets: [
            "Start with customer value, not model trivia",
            "Translate ambiguity into concrete next experiments",
            "Sound opinionated without sounding rigid",
          ],
        },
      ],
    },
  ],
  interviewBank: [
    {
      id: "o1",
      prompt:
        "A startup says its support agent is unreliable. How would you diagnose whether the issue is model quality, prompt design, retrieval, tool use, or product flow?",
      intent:
        "Tests structured debugging, breadth of AI systems reasoning, and customer-facing clarity.",
      strongAnswerShape: [
        "Define the workflow and success criteria first",
        "Instrument and inspect traces before proposing fixes",
        "Segment likely failure classes and gather evidence",
        "Propose both immediate mitigation and durable eval coverage",
      ],
    },
    {
      id: "o2",
      prompt:
        "How would you turn repeated customer pain into a benchmark that product and research teams can use?",
      intent:
        "Tests your ability to create reusable learning from messy reality.",
      strongAnswerShape: [
        "Abstract a repeated pattern from customer incidents",
        "Capture representative examples and edge cases",
        "Define measurable pass/fail dimensions",
        "Show how the benchmark would influence product or model iteration",
      ],
    },
    {
      id: "o3",
      prompt:
        "What makes a startup-facing AI engineer credible to technical founders?",
      intent:
        "Tests communication style, humility, and real-world judgment.",
      strongAnswerShape: [
        "Fast problem framing",
        "Honesty about model/system limits",
        "Bias toward experiments and evidence",
        "Ability to tie fixes to user and business outcomes",
      ],
    },
  ],
  companyNotes: [
    {
      title: "What they seem to value",
      body: [
        "Customer reality as a source of truth for model and product quality",
        "High agency in ambiguous environments",
        "Applied AI depth without getting lost in theory for its own sake",
        "Strong communication with startups and broader developer audiences",
      ],
    },
    {
      title: "What to emphasize about yourself",
      body: [
        "You can debug real systems, not just talk conceptually",
        "You have product taste and know what actually matters to users",
        "You can explain technical tradeoffs clearly to strong operators",
        "You create reusable systems and patterns, not fragile fixes",
      ],
    },
  ],
  prepPlan: [
    {
      day: "Day 1",
      focus: "Role model and failure mode fluency",
      tasks: [
        "Write your own 1-page view of what the role is actually optimizing for",
        "List ten common failure modes in agent workflows",
        "Practice diagnosing one workflow verbally in under five minutes",
      ],
    },
    {
      day: "Day 2",
      focus: "Evals and durable improvements",
      tasks: [
        "Draft a benchmark from one hypothetical startup complaint",
        "Prepare one story where you turned ambiguous pain into a repeatable system",
      ],
    },
    {
      day: "Day 3",
      focus: "Founder-facing communication",
      tasks: [
        "Practice a technical but concise explanation of AI workflow tradeoffs",
        "Prepare a mock developer talk opening on reliable agent systems",
      ],
    },
  ],
};
