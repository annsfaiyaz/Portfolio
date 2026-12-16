// Editorial guides. Examples illustrate design decisions, not client outcomes.
export const articles = [
  {
    slug: "finance-automation",
    serviceSlug: "financial-ai",
    caseSlug: "payments-ledger",
    topic: "Finance",
    title: "Where AI automation pays off in finance operations",
    date: "2026-12-17",
    summary:
      "Before automating invoice review, find out where the work actually goes. A queue of exceptions can tell you more than the total invoice count.",
    body: [
      {
        heading: "Follow one invoice all the way through",
        paragraphs: [
          "Ask a reviewer to walk you through the last invoice that took longer than expected. Watch what happens after the file arrives. They might spend a minute reading the invoice and the rest of the afternoon waiting for a purchase order number.",
          "Pull a small sample from a normal week and a month-end close. For each invoice, separate time spent reading, checking, correcting and waiting. If missing information drives most delays, start by getting that information into the queue earlier.",
        ],
      },
      {
        heading: "Give each step the simplest tool that works",
        paragraphs: [
          "An exact supplier ID can be looked up directly. A total can be recalculated. Both checks are easy to repeat and explain. A model is more useful when a supplier puts the order reference in a different place on every invoice.",
          "In a pilot, ask the model to suggest the reference and show the source line. Check it against the order system. If there are several matches, present them to a reviewer and record which one they choose. Keep payment approval separate.",
        ],
      },
      {
        heading: "Measure the cost of a completed review",
        paragraphs: [
          "Run the pilot beside the current process on the same sample. Include the time reviewers spend confirming suggestions and fixing errors. Add processing costs and the work required to keep the integration running.",
          "Compare the cost per correctly reviewed invoice, the age of the oldest unresolved items and the number of mistakes caught downstream. If the easy cases move faster but exceptions pile up, focus the next iteration on that queue.",
        ],
      },
    ],
  },
  {
    slug: "human-review",
    serviceSlug: "ai-agents",
    caseSlug: "ai-automation",
    topic: "AI oversight",
    title: "How to keep AI decisions auditable with human review",
    date: "2026-12-17",
    summary:
      "A reviewer needs enough evidence to challenge a suggestion. Design the review screen and the decision record together.",
    body: [
      {
        heading: "Define the decision a person owns",
        paragraphs: [
          "Imagine a document arriving with two different delivery dates. The model picks the later date. Before designing an approval button, ask who can decide which date applies and what they need to see.",
          "A useful rule might send every conflicting date to an operations lead. Until that person resolves the conflict, the order stays on hold. Give them a way to request a corrected document if neither date is reliable.",
        ],
      },
      {
        heading: "Put the evidence next to the suggestion",
        paragraphs: [
          "Show both excerpts with their page numbers, the current order record and the reason for the hold. Keep the source visible while the reviewer chooses a date. Make correction and escalation as easy to find as approval.",
          "Try the screen with a deliberately wrong suggestion. Can the reviewer spot the mistake, explain it and stop the order from changing? If they have to leave the screen to find the relevant document, the interface needs another pass.",
        ],
      },
      {
        heading: "Check what the record can explain later",
        paragraphs: [
          "Store a reference to the source version, the model and rule versions, the proposed date, the reviewer’s action and the resulting order change. Limit access to the underlying documents. Avoid copying an entire customer file into every log entry.",
          "Ask another reviewer to reconstruct the decision from that record. Then collect recurring corrections as test cases. Run those tests whenever the model or review rules change.",
        ],
      },
    ],
  },
  {
    slug: "legacy-modernisation",
    serviceSlug: "custom-software",
    caseSlug: "modernisation",
    topic: "Engineering",
    title: "Modernising a legacy system without downtime",
    date: "2026-12-17",
    summary:
      "Move one workflow at a time. An order status lookup is a useful place to practise comparing results and switching back safely.",
    body: [
      {
        heading: "Choose a boundary people recognise",
        paragraphs: [
          "Start with one question your application already answers, such as “Where is my order?” List the systems that contribute to that answer. A warehouse may mark a parcel as packed while the carrier still reports that it has no tracking information.",
          "Agree on what the customer should see in those edge cases. Capture a set of examples with expected results, including partial shipments, returns and cancelled orders. They become a practical acceptance test for the replacement.",
        ],
      },
      {
        heading: "Compare answers before changing traffic",
        paragraphs: [
          "Keep serving the existing answer. For a small sample of requests, ask the new service for its answer in the background. Make this second path read-only so a repeated request cannot trigger another notification or shipment.",
          "Compare the visible status and delivery estimate, allowing for the time it takes updates to arrive. Investigate persistent differences with the people who handle support tickets. Sometimes the old system has a workaround nobody documented.",
        ],
      },
      {
        heading: "Practise switching back",
        paragraphs: [
          "Before the first live switch, decide who can restore the old route and which signals should trigger it. Test that switch under load. Watch missing orders and incorrect statuses alongside latency and errors.",
          "Move a small share of traffic first. Expand only when both systems agree on the cases that matter. Keep the previous path available until the new service has handled a representative business cycle. Treat a later move of write operations as a separate project with its own recovery plan.",
        ],
      },
    ],
  },
].map((article) => {
  const words = [
    article.summary,
    ...article.body.flatMap(({ heading, paragraphs }) => [
      heading,
      ...paragraphs,
    ]),
  ]
    .join(" ")
    .split(/\s+/).length;
  return {
    ...article,
    minutes: Math.ceil(words / 210),
    dateLabel: new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(article.date)),
  };
});

export const readinessChecks = [
  {
    label: "One task has a clear owner",
    action:
      "Pick a repeatable task. Name the person who can change the process and sign off on a pilot.",
  },
  {
    label: "You know what the task costs today",
    action:
      "Measure handling time, rework and volume for a typical week. Choose one outcome to improve and a target.",
  },
  {
    label: "You can use a representative sample",
    action:
      "Confirm permission to use the data. Remove unnecessary personal details and include unusual cases alongside routine ones.",
  },
  {
    label: "You can recognise a wrong answer",
    action:
      "Collect examples with agreed answers. Include missing, conflicting and ambiguous inputs, and define when the system should stop.",
  },
  {
    label: "A person can stop or correct the workflow",
    action:
      "Identify which actions require approval, who handles exceptions and what evidence they will see.",
  },
  {
    label: "There is a way to test and switch back",
    action:
      "Run the pilot alongside the current process. Agree on when to pause it and practise returning to the original workflow.",
  },
];
