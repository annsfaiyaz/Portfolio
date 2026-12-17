// Positioning and proposed services from the strategy plan.
export const copy = {
  cta: "Book a free consultation",
  hero: {
    eyebrow: "AI, FinTech & automation",
    description:
      "Veluee builds AI automation, FinTech platforms and custom software for teams that need to cut manual work and keep decisions auditable.",
    motion: "Motion",
    motionLabel: "Animate the neural graphic and page transitions",
    reducedMotionHint:
      "Motion is paused to respect your reduced-motion preference.",
  },
};

// Verified background in sections 1 and 3 of the plan. Sector and initiative
// counts reflect the named sectors and the four documented case studies.
// Performance numbers need owner approval before they can be shown.
export const credentials = [
  { value: 12, suffix: "+", label: "Years in software engineering" },
  { value: 25, suffix: "", label: "Engineers led on one initiative" },
  { value: 5, suffix: "", label: "Industries served" },
  { value: 4, suffix: "", label: "Featured engagements" },
];

export const challenges = [
  [
    "Repetitive work eats up the day",
    "Automate routine steps and give people a clear queue of exceptions.",
    "ai-automation",
  ],
  [
    "Reviews hold up approvals",
    "Let AI check each document against the rules and flag decisions for human sign-off.",
    "financial-ai",
  ],
  [
    "Your systems disagree",
    "Connect tools so every team works from the same order, payment or customer record.",
    "system-integration",
  ],
  [
    "Every release feels risky",
    "Upgrade one part of a live system at a time, with a tested way back.",
    "custom-software",
  ],
  [
    "Order errors cut into margins",
    "Keep stock, fulfilment and customer updates in sync as orders arrive.",
    "commerce-ai",
  ],
  [
    "The return on AI is unclear",
    "Compare opportunities by cost, risk and hours saved before committing to a build.",
    "ai-strategy",
  ],
] as const;

export const steps = [
  [
    "Discover",
    "Walk through one real process with the people who run it.",
    "A map of handoffs, delays and decision owners.",
  ],
  [
    "Assess",
    "Compare the cost of doing nothing with the cost of a pilot.",
    "A shortlist of opportunities and a baseline to measure against.",
  ],
  [
    "Design",
    "Set boundaries for data access and decisions that need a person.",
    "A system design, review rules and acceptance criteria.",
  ],
  [
    "Build",
    "Test short iterations against everyday work and difficult exceptions.",
    "Working software, regular demos and a record of test results.",
  ],
  [
    "Integrate and launch",
    "Connect the tools, train operators and release in stages.",
    "A rollout plan with monitoring, approvals and rollback steps.",
  ],
  [
    "Optimise",
    "Compare real results with the baseline and investigate failures.",
    "A results review and a prioritised list of improvements.",
  ],
] as const;

// Verified tools and experience. No certifications or endorsements implied.
export const expertise = [
  [
    "AI and agents",
    "Claude API, tool use, MCP, multi-agent workflows, RAG, pgvector, Pinecone, Qdrant, guardrails and evaluations",
  ],
  [
    "Backend and messaging",
    "Python, Node.js, Go, Java, Spring Boot, .NET, Kafka, RabbitMQ, REST, GraphQL and gRPC",
  ],
  ["Web applications", "React, TypeScript and Next.js"],
  [
    "Data and infrastructure",
    "PostgreSQL, CockroachDB, Redis, AWS, Google Cloud, Kubernetes, Terraform and observability",
  ],
] as const;

export const advantages = [
  [
    "AI in regulated workflows",
    "Production experience with financial reviews and healthcare documents shapes how exceptions are handled.",
  ],
  [
    "Senior engineering throughout",
    "Work directly with the engineer who scopes the problem, designs the system and ships the code.",
  ],
  [
    "A measurable starting point",
    "Agree on a metric like time per review or cost per order before choosing a tool.",
  ],
  [
    "Decisions people can trace",
    "Keep the inputs, actions and approvals together so a reviewer can reconstruct a decision.",
  ],
  [
    "Continuity during change",
    "Experience leading large migrations helps keep a live platform running while individual parts change.",
  ],
  [
    "Data protection by design",
    "Define what an AI can see, redact sensitive fields and limit access before it runs.",
  ],
] as const;

export const questions = [
  [
    "What happens on the free call?",
    "In 30 minutes, we’ll walk through a bottleneck, discuss your constraints and identify a sensible first step. Bring an example of the process without sharing private records.",
  ],
  [
    "Can we start with a small assessment?",
    "Yes. A fixed-scope AI opportunity assessment ranks potential uses by business value, feasibility and risk. You get a roadmap and can decide whether to proceed.",
  ],
  [
    "How do you protect confidential data?",
    "An NDA can come first. Before development, we agree on approved environments, permissions, retention and which fields to remove or mask.",
  ],
  [
    "What if the AI gets something wrong?",
    "Test against examples with known answers, put fixed checks around actions and send uncertain or consequential decisions to a named reviewer.",
  ],
  [
    "How are projects priced?",
    "A defined pilot can have a fixed price. Evolving projects can use time and materials, and ongoing support can use a retainer. Scope and fees are agreed before work starts.",
  ],
] as const;
