// Source tags refer to the supplied portfolio plan. Only use the approved
// qualitative summaries below. Figures and employer names need separate clearance.
export type CaseStudy = {
  slug: string;
  title: string;
  sector: string;
  context: string;
  challenge: string;
  built: string;
  result: string;
  highlight: string;
  flow: [string, string, string];
  tech: string[];
  takeaway: string;
  serviceSlugs: string[];
};

// Verified · anonymised summaries of the four initiatives in section 5.
export const cases: CaseStudy[] = [
  {
    slug: "ai-automation",
    title: "Enterprise AI automation platform",
    sector: "FinTech & healthcare",
    context:
      "Financial compliance teams reviewed customer records. Healthcare teams processed documents for prior authorisation. Both workflows involved sensitive personal information.",
    challenge:
      "How can reviewers spend less time on routine checks without exposing sensitive records or giving an AI the final say?",
    built:
      "A group of Claude agents used shared tools to process documents. Redaction removed personal and health information, and fixed rules constrained the actions each agent could take.",
    result:
      "The platform automated routine steps in identity, anti-money-laundering and prior authorisation reviews. People retained oversight of exceptions.",
    highlight: "Automated review",
    flow: [
      "Sensitive documents",
      "Redaction and AI checks",
      "Reviewer decision",
    ],
    tech: [
      "Claude",
      "Model Context Protocol",
      "PII and PHI redaction",
      "Rule-based controls",
    ],
    takeaway:
      "Start with the work reviewers repeat on every file. Test that step against known examples and define when a person needs to take over before adding more automation.",
    serviceSlugs: ["ai-automation", "financial-ai", "ai-agents"],
  },
  {
    slug: "payments-ledger",
    title: "Real-time payment and ledger engine",
    sector: "Banking",
    context:
      "A banking platform needed to settle payments and maintain a record of every movement of money as events arrived.",
    challenge:
      "A delayed response can cause a payment system to retry a request. The ledger must recognise the original transfer and avoid posting it twice.",
    built:
      "An event-driven settlement pipeline gave each operation a stable identity. A double-entry ledger recorded the corresponding debits and credits.",
    result:
      "The engine processed payments in real time and kept the ledger consistent when the same settlement request arrived again.",
    highlight: "Duplicate prevention",
    flow: ["Payment event", "Settlement check", "Balanced entries"],
    tech: ["Event-driven settlement", "Idempotency", "Double-entry ledger"],
    takeaway:
      "Ask what happens when a transfer succeeds but its confirmation never arrives. The answer should explain how your systems retry the request and how finance can trace the original entry.",
    serviceSlugs: ["fintech", "system-integration"],
  },
  {
    slug: "modernisation",
    title: "Modernising a live SaaS platform",
    sector: "Enterprise SaaS",
    context:
      "An enterprise software platform served multiple customers from one application. Releases required coordination across a large engineering group.",
    challenge:
      "Changes to one part of the product held up unrelated releases. Customers still needed continuous access during the migration.",
    built:
      "The engineering initiative split the application into smaller services around distinct business functions. Each service supported multiple customers and could be deployed independently.",
    result:
      "Releases took less time, cloud spending fell and the platform stayed online through the migration.",
    highlight: "Faster releases",
    flow: ["Shared application", "Business functions", "Independent releases"],
    tech: [
      "Domain-driven design",
      "Microservices",
      "Multi-tenant architecture",
    ],
    takeaway:
      "Choose one business function that changes often. Separating it first gives the team a way to measure release speed and operating costs before committing to a broader migration.",
    serviceSlugs: ["custom-software", "system-integration"],
  },
  {
    slug: "commerce-logistics",
    title: "Commerce and supply chain integration",
    sector: "Retail & logistics",
    context:
      "Seasonal shopping peaks put the storefront, inventory records and fulfilment partners under pressure at the same time.",
    challenge:
      "A storefront can accept an order against outdated stock while the warehouse is still processing the last sale.",
    built:
      "Real-time inventory updates kept stock records in sync. Automated routing sent orders to fulfilment partners through their existing EDI and API connections.",
    result:
      "The platform kept inventory and order routing running together through peak-season demand.",
    highlight: "Live inventory",
    flow: ["Storefront order", "Stock update", "Partner routing"],
    tech: ["Inventory synchronisation", "EDI", "Partner APIs", "Order routing"],
    takeaway:
      "Follow one order from checkout to warehouse acceptance. Identifying who owns each stock update helps you spot overselling and delayed handoffs before the next peak.",
    serviceSlugs: ["commerce-ai", "system-integration"],
  },
];

export type Service = {
  slug: string;
  group: "Automate" | "Build" | "Finance" | "Grow & Decide";
  title: string;
  headline: string;
  outcome: string;
  problem: string;
  deliverables: string[];
  audience: string;
  steps: [string, string, string];
  caseSlug: string;
};

// Proposed · service offers in section 4. Each caseSlug points to separate
// evidence of a related capability, never a claim that the package was sold.
export const services: Service[] = [
  {
    slug: "ai-automation",
    group: "Automate",
    title: "AI and process automation",
    headline: "Give your team fewer routine checks.",
    outcome:
      "Automate data entry, document checks and approvals so staff can focus on exceptions.",
    problem:
      "Every form, invoice or report passes through the same checks. When volume grows, the queue grows with it, and the unusual cases get harder to spot.",
    deliverables: [
      "Document processing workflows",
      "An exception queue for reviewers",
      "A process map with approval rules",
      "A dashboard for turnaround time and corrections",
    ],
    audience:
      "Operations managers whose teams spend hours moving information between forms, inboxes and internal systems.",
    steps: [
      "Follow a sample request from arrival to sign-off and record how long each step takes.",
      "Automate a routine step and agree which missing or uncertain details send it back to a person.",
      "Run the workflow alongside the current process and compare review time, errors and exceptions.",
    ],
    caseSlug: "ai-automation",
  },
  {
    slug: "system-integration",
    group: "Automate",
    title: "Workflow and system integration",
    headline: "Enter a change once and carry it across your systems.",
    outcome:
      "Connect existing tools so orders, records and status updates reach the right team automatically.",
    problem:
      "Sales updates a record in the CRM, operations retypes it, and finance sees a different version. Nobody knows where the handoff failed.",
    deliverables: [
      "API and event integrations",
      "EDI connections for trading partners",
      "A map of records and system ownership",
      "Failed-transfer alerts and retry controls",
    ],
    audience:
      "Businesses coordinating work across sales, finance, fulfilment, warehouse or enterprise software.",
    steps: [
      "Identify which system owns each field and where duplicate entries happen.",
      "Connect a single handoff, including the rules for repeated, late and missing updates.",
      "Test failures with both teams and give them a way to find and replay missed updates.",
    ],
    caseSlug: "commerce-logistics",
  },
  {
    slug: "ai-agents",
    group: "Build",
    title: "Custom AI agents and applications",
    headline: "Let an assistant do a specific job inside your tools.",
    outcome:
      "Build an AI assistant that can look up records, prepare work and request approval before it acts.",
    problem:
      "A general chatbot can explain a process, but staff still have to find the right record, check permissions and copy answers into the next system.",
    deliverables: [
      "A task-specific AI assistant",
      "Approval screens for sensitive actions",
      "Tool connections and MCP servers",
      "A streaming web interface",
      "Tests and monitoring for agent behaviour",
    ],
    audience:
      "Product and operations teams with a clear task for an assistant and a defined boundary for what it may read or change.",
    steps: [
      "Describe one successful task, the allowed tools and the situations where the assistant must stop.",
      "Connect the minimum data needed and show the user what the assistant proposes to do.",
      "Test ambiguous requests, denied permissions and failed actions before expanding access.",
    ],
    caseSlug: "ai-automation",
  },
  {
    slug: "custom-software",
    group: "Build",
    title: "Custom software and modernisation",
    headline: "Upgrade the platform while the business keeps running.",
    outcome:
      "Build a new product or replace fragile software in stages your team can test and roll back.",
    problem:
      "Every release depends on the entire application. Small changes carry more risk than they should, and the cost of running the platform keeps rising.",
    deliverables: [
      "A phased migration plan",
      "A working product or replacement service",
      "Cloud architecture and cost estimates",
      "Automated build, test and release pipelines",
    ],
    audience:
      "Technology leaders responsible for ageing platforms and founders who need a first product that can grow with demand.",
    steps: [
      "Map the dependencies behind a critical user journey and define the cost of an interruption.",
      "Build one independent feature with tests, monitoring and a way to undo a release.",
      "Shift traffic gradually, compare performance and retire old components once the replacement is stable.",
    ],
    caseSlug: "modernisation",
  },
  {
    slug: "fintech",
    group: "Finance",
    title: "FinTech platforms and payments",
    headline: "Trace every payment from checkout to settlement.",
    outcome:
      "Connect payments, ledger entries and reconciliation so finance can explain where each amount went.",
    problem:
      "A payment appears complete in one system and pending in another. Finance has to match entries by hand, and a retry may create a duplicate.",
    deliverables: [
      "Payment gateway integrations",
      "Double-entry ledgers and reconciliation tools",
      "Customer onboarding and identity checks",
      "Loan application and servicing portals",
    ],
    audience:
      "FinTech founders, lenders and platforms that collect, move or reconcile money across providers.",
    steps: [
      "Trace a payment, refund and failed transfer from request to reconciliation.",
      "Define posting rules, permissions and how to recognise a repeated request.",
      "Test provider outages and disputed entries, then compare settlement reports with the ledger.",
    ],
    caseSlug: "payments-ledger",
  },
  {
    slug: "financial-ai",
    group: "Finance",
    title: "AI for finance and compliance",
    headline: "Give reviewers the evidence behind each decision.",
    outcome:
      "Help finance teams query ledgers and review documents while people retain approval authority.",
    problem:
      "Reviewers spend much of each case finding records and checking documents. They need to know where each answer came from before they can use it.",
    deliverables: [
      "AI-assisted document review",
      "Plain-language ledger queries",
      "Sensitive data redaction",
      "Decision logs with reviewer sign-off",
    ],
    audience:
      "Banking, lending, compliance and finance teams that need traceable answers and clear ownership of decisions.",
    steps: [
      "Choose a review queue and define which fields the assistant may access or must redact.",
      "Link suggestions to their source records and flag missing evidence for a reviewer.",
      "Compare suggestions with known decisions and review overrides before a wider rollout.",
    ],
    caseSlug: "ai-automation",
  },
  {
    slug: "commerce-ai",
    group: "Grow & Decide",
    title: "E-commerce AI and automation",
    headline: "Keep orders moving as your store grows.",
    outcome:
      "Coordinate stock, fulfilment and customer support so teams spend less time chasing orders.",
    problem:
      "A customer asks about a late shipment. Support checks the storefront, the warehouse and the carrier before it can give a reliable answer.",
    deliverables: [
      "Stock updates and order routing",
      "A support assistant with order lookup",
      "Product catalogue enrichment",
      "Shopify or other storefront integrations",
    ],
    audience:
      "Online retailers and direct-to-consumer brands managing multiple channels, fulfilment partners or seasonal peaks.",
    steps: [
      "Trace an order across the storefront, warehouse and support queue to find costly delays.",
      "Connect stock and order events, then define which customer questions require a handoff.",
      "Trial the workflow on a limited catalogue and check errors and support time per order.",
    ],
    caseSlug: "commerce-logistics",
  },
  {
    slug: "business-intelligence",
    group: "Grow & Decide",
    title: "Business intelligence and analytics",
    headline: "Get answers your team can check.",
    outcome:
      "Bring scattered data together and let teams ask plain-language questions about the numbers.",
    problem:
      "Two departments report different figures for the same week. Each uses its own export, filters and definition of a sale.",
    deliverables: [
      "A shared reporting dashboard",
      "Plain-language data queries",
      "Data pipelines and agreed metric definitions",
      "Alerts for missing or unusual data",
    ],
    audience:
      "Finance, operations and product teams that spend more time assembling reports than acting on them.",
    steps: [
      "Choose a recurring business question and agree how the team should calculate the answer.",
      "Connect the source records and make the definitions, filters and reporting period visible.",
      "Compare the dashboard with known reports before adding natural-language questions and alerts.",
    ],
    caseSlug: "payments-ledger",
  },
  {
    slug: "ai-strategy",
    group: "Grow & Decide",
    title: "AI strategy and assessment",
    headline: "Find the first AI project worth funding.",
    outcome:
      "Rank opportunities by time saved, cost and risk before committing to a build.",
    problem:
      "Several teams have ideas for AI, but nobody can explain which pilot would pay for itself or what a safe rollout would require.",
    deliverables: [
      "A fixed-scope AI opportunity assessment",
      "A prioritised roadmap",
      "An architecture and data access plan",
      "Evaluation criteria and safeguards",
      "A staged rollout plan",
    ],
    audience:
      "Founders and leadership teams choosing between AI pilots or deciding whether to expand an existing one.",
    steps: [
      "Measure the current effort, errors and cost of a few candidate workflows.",
      "Compare likely savings with data availability, operating cost and the consequences of a wrong answer.",
      "Select a pilot, define the tests it must pass and agree when to proceed or stop.",
    ],
    caseSlug: "ai-automation",
  },
];

export type Industry = {
  slug: string;
  title: string;
  challenge: string;
  experience: string;
  offer: string[];
  tags: string[];
  caseSlug: string;
  serviceSlugs: string[];
};

// Verified · industry experience in section 3.5, except startups.
// Proposed · all offers, and the entire startups entry.
export const industries: Industry[] = [
  {
    slug: "banking",
    title: "FinTech & banking",
    challenge:
      "Payment exceptions, identity reviews and settlement reports sit in separate systems. Following one transaction can take hours.",
    experience:
      "Past work spans payment gateways, double-entry ledgers, loan origination, customer checks and Open Banking integrations.",
    offer: [
      "Match payments to settlement records and flag exceptions.",
      "Route uncertain onboarding checks to a reviewer.",
      "Let finance query ledger entries with a record of each request.",
    ],
    tags: ["KYC / AML", "Open Banking", "ISO 20022"],
    caseSlug: "payments-ledger",
    serviceSlugs: ["fintech", "financial-ai", "business-intelligence"],
  },
  {
    slug: "retail",
    title: "E-commerce & retail",
    challenge:
      "When online sales and warehouse updates move at different speeds, customers can order products that have already sold out.",
    experience:
      "Previous work connected high-traffic storefronts to live inventory records, order management and fulfilment systems.",
    offer: [
      "Synchronise stock across stores and warehouses.",
      "Route orders as soon as inventory is allocated.",
      "Help support staff answer order questions from live records.",
    ],
    tags: ["Inventory sync", "Order management", "Partner APIs"],
    caseSlug: "commerce-logistics",
    serviceSlugs: [
      "commerce-ai",
      "system-integration",
      "business-intelligence",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    challenge:
      "Staff have to gather information from disconnected records before a review can start. Each handoff involves sensitive data.",
    experience:
      "Projects have included integrations with electronic health records, telemedicine portals and workflows that handle protected health information.",
    offer: [
      "Connect record systems using HL7 and FHIR.",
      "Check incoming documents for missing fields.",
      "Redact sensitive information before automated processing.",
    ],
    tags: ["HL7", "FHIR", "PHI handling"],
    caseSlug: "ai-automation",
    serviceSlugs: ["ai-automation", "system-integration", "ai-agents"],
  },
  {
    slug: "logistics",
    title: "Logistics",
    challenge:
      "A warehouse, carrier and customer can each have a different status for the same shipment. Finding the cause ties up dispatch.",
    experience:
      "Previous work covered fleet telemetry, warehouse management, electronic data exchange and automated customs and invoice processing.",
    offer: [
      "Bring shipment updates into a shared operations view.",
      "Connect warehouses and trading partners through EDI or APIs.",
      "Flag discrepancies between orders, shipments and invoices.",
    ],
    tags: ["Fleet telemetry", "WMS", "EDI"],
    caseSlug: "commerce-logistics",
    serviceSlugs: [
      "system-integration",
      "business-intelligence",
      "ai-automation",
    ],
  },
  {
    slug: "startups",
    title: "Startups",
    challenge:
      "A small team needs to test a product idea quickly and still have a clear way to support more users if demand grows.",
    experience: "",
    offer: [
      "Define a first release around one customer problem.",
      "Test a useful AI feature with a clear cost limit.",
      "Plan how to scale the parts of the product that get busy.",
    ],
    tags: ["MVP design", "AI assessment", "Platform scaling"],
    caseSlug: "modernisation",
    serviceSlugs: ["custom-software", "ai-strategy", "ai-agents"],
  },
];
