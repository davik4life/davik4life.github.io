/* ==========================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Every section of the site is generated from the data below.
   Anything marked SAMPLE is placeholder content. Replace it with your own.
   ========================================================================== */

window.PORTFOLIO = {
  name: "Victor Adeshile",
  role: "Software Engineer",
  location: "Lagos, Nigeria",
  timezone: "Africa/Lagos",
  available: true, // shows "Available for work" in the hero
  intro:
    "I design and build reliable software across web, backend and mobile, taking products from first commit to production and keeping them running.", // SAMPLE

  email: "hello@example.com", // SAMPLE
  links: [
    { label: "GitHub", url: "https://github.com/" },        // SAMPLE
    { label: "LinkedIn", url: "https://www.linkedin.com/" }, // SAMPLE
    { label: "X", url: "https://x.com/" },                    // SAMPLE
    { label: "Resume", url: "#" },                            // SAMPLE
  ],

  /* Projects, shown newest first.
     id:        short unique slug (used in shareable links: yoursite/#project/<id>)
     category:  any label, e.g. "Web", "Backend", "Mobile", "Open Source"
     status:    "live" | "archived" | "in-progress"
     hue:       0 to 360, accent colour of the generated preview (optional)
     image:     optional screenshot path, e.g. "assets/atlas.jpg" (replaces the generated preview)
     featured:  true makes it a wider card */
  projects: [
    {
      id: "relay", category: "Backend", year: 2026, status: "in-progress", hue: 200,
      title: "Relay",
      summary: "Durable webhook delivery at scale.", // SAMPLE
      description: "Retries, signing and replay for outgoing webhooks, so integrations never silently lose an event. Currently in production testing.",
      role: "Architect", stack: ["Rust", "Kafka", "Kubernetes"],
      highlights: ["Exactly-once delivery semantics", "Replay any event from the last 30 days"],
      links: {},
    },
    {
      id: "purse", category: "Mobile", year: 2025, status: "live", hue: 150,
      title: "Purse",
      summary: "A savings-goals wallet for first-time savers.", // SAMPLE
      description: "Set a goal, lock funds and watch progress. Designed around clarity and trust for people saving for the first time.",
      role: "Mobile lead", stack: ["Flutter", "Dart", "Firebase"],
      highlights: ["10k+ downloads", "Biometric lock", "Offline-first"],
      links: { live: "https://example.com" },
    },
    {
      id: "atlas", category: "Web", year: 2024, status: "live", hue: 18, featured: true,
      title: "Atlas",
      summary: "The operations dashboard that replaced six spreadsheets.", // SAMPLE
      description: "One screen for fleet, orders and revenue at a logistics company: live maps, drill-down tables and exportable reports, used daily by the whole ops team.",
      role: "Full-stack developer", stack: ["Next.js", "TypeScript", "tRPC", "PostgreSQL"],
      highlights: ["Daily active ops team of 60", "Report generation cut from hours to seconds"],
      links: { live: "https://example.com", code: "https://github.com/" },
    },
    {
      id: "pulse", category: "Backend", year: 2023, status: "live", hue: 265,
      title: "Pulse",
      summary: "Uptime monitoring that wakes the right person.", // SAMPLE
      description: "Checks services from multiple regions and routes alerts to Slack, SMS or email based on who is on call.",
      role: "Backend engineer", stack: ["Go", "PostgreSQL", "Grafana"],
      highlights: ["200+ endpoints monitored", "Alerts in under 30 seconds"],
      links: { code: "https://github.com/" },
    },
    {
      id: "rider", category: "Mobile", year: 2022, status: "live", hue: 95,
      title: "Rider",
      summary: "Delivery tracking built for patchy networks.", // SAMPLE
      description: "Live routes, proof-of-delivery photos and an offline queue that syncs the moment a rider gets signal back.",
      role: "Mobile developer", stack: ["React Native", "Expo", "Maps SDK"],
      highlights: ["4.7 star rating", "Offline sync queue"],
      links: { live: "https://example.com" },
    },
    {
      id: "tiny-form", category: "Open Source", year: 2022, status: "live", hue: 45,
      title: "tiny-form",
      summary: "Form validation in 2kb.", // SAMPLE
      description: "A zero-dependency, schema-first validation library that works with any framework, or none.",
      role: "Author and maintainer", stack: ["TypeScript", "Vitest"],
      highlights: ["300+ GitHub stars", "Used in 40+ public repos"],
      links: { code: "https://github.com/" },
    },
    {
      id: "classroom-live", category: "Web", year: 2021, status: "live", hue: 330,
      title: "Classroom Live",
      summary: "Real-time quizzes for real classrooms.", // SAMPLE
      description: "Teachers launch a quiz, students join from any device with a six-digit code, and results stream in as answers land.",
      role: "Frontend lead", stack: ["React", "TypeScript", "WebSockets"],
      highlights: ["Used across 14 schools"],
      links: { live: "https://example.com", code: "https://github.com/" },
    },
    {
      id: "market-day", category: "Web", year: 2020, status: "archived", hue: 5,
      title: "Market Day",
      summary: "Storefronts for small market vendors.", // SAMPLE
      description: "Let vendors list products and take orders over WhatsApp without a full e-commerce stack. Where it all started.",
      role: "Solo build", stack: ["HTML", "CSS", "JavaScript", "Firebase"],
      highlights: ["120+ vendors onboarded", "Loads in under 1s on 3G"],
      links: { code: "https://github.com/" },
    },
  ],

  // Work history
  experience: [
    { when: "2024 to Now", title: "Senior Software Engineer", org: "Company Name", note: "Leading the platform team." },     // SAMPLE
    { when: "2022 to 2024", title: "Software Engineer", org: "Company Name", note: "Mobile and backend products used daily by thousands." }, // SAMPLE
    { when: "2020 to 2022", title: "Frontend Developer", org: "Company Name", note: "Fast, accessible interfaces." },     // SAMPLE
    { when: "2019", title: "First line of code", org: "Self-taught", note: "Never stopped." },                             // SAMPLE
  ],

  // Toolkit
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Go", "Python", "Dart", "SQL"] },
    { group: "Frontend", items: ["React", "Next.js", "Tailwind", "Accessibility"] },
    { group: "Backend", items: ["Node.js", "PostgreSQL", "Redis", "GraphQL", "Queues"] },
    { group: "Mobile", items: ["React Native", "Flutter", "Expo"] },
    { group: "Operations", items: ["Docker", "GitHub Actions", "AWS", "Vercel"] },
  ],
};
