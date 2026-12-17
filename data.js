/*!
 * Victor Adeshile portfolio (https://davik4life.github.io)
 * Copyright (c) 2026 Victor Adeshile. All rights reserved.
 * Not open source. No license is granted to copy, modify or reuse this code. See LICENSE.
 */
/* ==========================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Every section of the site is generated from the data below.
   Anything marked SAMPLE is placeholder content. Replace it with your own.
   ========================================================================== */

window.PORTFOLIO = {
  name: "Victor Adeshile",
  role: "Software Engineer",
  photo: "assets/victor.webp", // your picture in the hero; remove this line to hide it
  location: "Lagos, Nigeria",
  timezone: "Africa/Lagos",
  available: true, // shows "Available for work" in the hero
  intro:
    "Full-stack software engineer building scalable web applications, RESTful APIs and containerized services. I care about clean code, thorough testing, and owning work end to end.",

  email: "davik4life@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/davik4life" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/davik4lifeinternetwork/" },
    { label: "X", url: "https://x.com/davik4life" },
    { label: "Resume", url: "assets/resume.pdf" },
  ],

  /* Projects, shown newest first.
     id:        short unique slug (used in shareable links: yoursite/#project/<id>)
     category:  any label, e.g. "Web", "Backend", "Mobile", "Open Source"
     status:    "live" | "archived" | "in-progress"
     hue:       0 to 360, accent colour of the generated preview (optional)
     image:     screenshot path, e.g. "assets/zyria.webp". Until the file exists, a generated preview is shown.
     period:    optional text shown instead of the year, e.g. "2023 to now"
     featured:  true makes it a wider card */
  projects: [
    {
      id: "trndline", category: "Web App", year: 2026, status: "live", hue: 265, featured: true,
      title: "TRNDLINE",
      image: "assets/trndline.webp",
      summary: "A 24/7 AI market mentor for traders.",
      description: "TRNDLINE monitors your trading around the clock, marks entry, exit and stop-loss levels on your chart, refines your strategy and coaches you through a simulated practice platform. Each insight shows the market read, the likely direction, and the exact price at which the idea would be wrong. I build and ship full-stack production features for it at TradeIT Solutions.",
      role: "Software Engineer, TradeIT Solutions",
      stack: ["Node.js", "Python", "JavaScript", "AI & ML", "PostgreSQL"],
      highlights: [
        "AI insights with market read, direction, and entry, exit and stop levels drawn on the chart",
        "Real-time market setup monitoring and radar alerts",
        "Designed and maintained backend APIs and user onboarding flows",
        "End-to-end QA testing across user tiers",
        "Containerized services with Docker for local development and production",
      ],
      links: { live: "https://trndline.ai" },
    },
    {
      id: "zyria", category: "Web App", year: 2026, status: "live", hue: 28, featured: true, // CONFIRM year
      title: "Zyria",
      image: "assets/zyria.webp",
      summary: "A multi-seller marketplace for lifestyle shopping in Nigeria.",
      description: "Zyria lets independent sellers open storefronts and sell fashion, fragrances, tech, beauty and home goods to shoppers nationwide. It also offers a personal sourcing service for items that are not in the catalogue, and a field-agent programme that helps businesses get online.",
      role: "", // CONFIRM: your role, e.g. "Full-stack developer"
      stack: ["Node.js", "JavaScript", "Python", "PostgreSQL"],
      highlights: [
        "Multi-seller storefronts with a seller dashboard and vendor verification",
        "Checkout with wallet, card and Interswitch payments",
        "Nationwide delivery with order tracking",
        "\"Source for me\" requests for items not in the catalogue",
      ],
      links: { live: "https://zyria.ng" },
    },
    {
      id: "layer5", category: "Open Source", year: 2026, status: "live", hue: 170, featured: true,
      title: "Layer5 and Meshery",
      image: "assets/layer5.webp",
      summary: "Open-source contributor to Meshery, the cloud native manager from Layer5.",
      description: "Layer5 builds open-source tools for cloud native engineering teams. Its flagship project, Meshery, is a CNCF project for designing, deploying and managing Kubernetes-based infrastructure collaboratively. I contribute to Meshery and its design ecosystem, and I am a Certified Meshery Contributor.",
      role: "Open-source contributor", // CONFIRM: e.g. "Contributor, Meshery UI"
      stack: ["Meshery", "Kubernetes", "Go", "React", "Cloud Native"],
      highlights: [
        "Certified Meshery Contributor (CMC), issued by the Meshery Authors",
        "Earned the Layer5 Design Pioneer badge (level 1) for publishing infrastructure designs",
        "Contributions to the Meshery open-source codebase and community", // CONFIRM: name specific PRs or features
      ],
      links: { live: "https://layer5.io", code: "https://github.com/meshery/meshery" },
    },
    {
      id: "express-wages", category: "Mobile App", year: 2023, period: "2023 to now", status: "live", hue: 150,
      title: "Express Wages",
      image: "assets/express-wages.webp",
      summary: "Earned wage access platform: mobile app, backend and website.",
      description: "Express Wages lets hourly and frontline workers access pay they have already earned before payday, at no cost to employers and with no change to payroll. The platform spans a Flutter mobile app where employees see their available balance and start transfers, a C# backend with MongoDB, and a Framer marketing site with separate journeys for employers and employees.",
      role: "", // CONFIRM
      stack: ["Flutter", "Dart", "C#", "MongoDB", "Framer"],
      highlights: [
        "Mobile app showing available earned balance, daily limits and instant transfers",
        "Separate journeys for employers and employees",
        "Savings calculator and demo booking flow",
        "Blog, case studies, white papers and help centre",
      ],
      links: { live: "https://expresswages.com" },
    },
    {
      id: "pinnacle-mutual", category: "Website", year: 2021, period: "2021 to 2025", status: "live", hue: 215,
      title: "Pinnacle Mutual Consulting",
      image: "assets/pinnacle-mutual.webp",
      summary: "Website for a US consulting, engineering and training firm.",
      description: "Pinnacle Mutual Consulting is a Georgia-based firm offering IT consulting, software engineering, transformation and training. As full-stack developer from 2021 to 2025, I led the team that built, maintained and deployed its production web applications, working with design and product stakeholders on continuous improvements.",
      role: "Full-stack developer and team lead",
      stack: ["PHP", "JavaScript", "phpMyAdmin"],
      highlights: [
        "Led a team of two mid-level developers",
        "Owned deployments from staging to production",
        "Services and blog posts loaded dynamically by slug",
        "Consultation booking and contact flow",
      ],
      links: { live: "https://pinnaclemutualconsulting.com" },
    },
    {
      id: "survive-naija", category: "Game", year: 2026, status: "live", hue: 120, // CONFIRM year
      title: "Survive Naija",
      image: "assets/survive-naija.webp",
      summary: "Daily story quests about everyday Nigerian life.",
      description: "A browser game with new short story quests every day, built around situations every Nigerian knows: your first day as a corper at your PPA, a birthday party where you are paying, the bank queue on a Monday morning. Players make choices, laugh, and share the result with their friends. A seasonal \"Detty December Survivor\" mode challenges players to make one salary last until January 1st.",
      role: "", // CONFIRM
      stack: ["HTML", "CSS", "JavaScript", "PWA"],
      highlights: [
        "New quests released every day, with a live countdown to the next drop",
        "Story categories like Be Someone, Show Up and Go Somewhere",
        "Built to be played, laughed at and shared with friends",
        "Seasonal Detty December Survivor event",
        "Installable Progressive Web App (PWA)",
      ], // CONFIRM: add player numbers if you have them
      links: { live: "https://survivenaija.com" },
    },
  ],

  // Work history (newest first). "points" are optional bullet lines.
  experience: [
    {
      when: "2026 to Present", title: "Software Engineer", org: "TradeIT Solutions", place: "USA, Remote",
      note: "Building TRNDLINE, a trading strategy and paper-trading analytics platform.",
      points: [
        "Built and shipped full-stack production features",
        "Designed and maintained backend APIs, onboarding flows and real-time market monitoring services",
        "Containerized services with Docker for reliable local and production environments",
      ],
    },
    {
      when: "Mar 2021 to Oct 2025", title: "Full-Stack Developer", org: "Pinnacle Mutual Consulting LLC", place: "USA, Remote",
      note: "Led a team of two mid-level developers to build, maintain and deploy production web applications from staging to production.",
      points: ["Worked with design and product stakeholders to ship continuous site enhancements and client web solutions"],
    },
    {
      when: "Dec 2018 to Feb 2021", title: "Web Developer (Contract)", org: "P4 Groups LLC", place: "USA, Remote",
      note: "Part of a five-person engineering and product team shipping website releases, managing staging-to-production pipelines and maintaining client platforms.",
    },
    {
      when: "Jul 2016 to Oct 2019", title: "Web Developer and Lead Technical Support", org: "TnT Virgin Noni (Crews LTD)",
      note: "Delivered technical support, resolved system and network issues within SLAs, and worked with engineering on product releases.",
    },
  ],

  education: [
    {
      when: "Expected 2027", title: "B.S. in Computer Science", org: "Brigham Young University-Idaho", place: "Remote",
      note: "Coursework: Data Structures and Algorithms, Object-Oriented Programming, Web and Backend Engineering, Distributed and Cloud Fundamentals.",
    },
    {
      when: "2009 to 2011", title: "Diploma in Computer Engineering and Networking", org: "SOFT-TECH Computer Engineering College",
    },
  ],

  /* Certificates and badges.
     type:    "certificate" | "badge"
     image:   preview shown on the card (a webp of the badge, or of the certificate's first page)
     file:    the full certificate or badge, opened when the card's image is clicked
     verify:  optional public verification link
     issued / expires / id: optional details */
  credentials: [
    {
      type: "certificate",
      title: "Certified Meshery Contributor",
      issuer: "Meshery Authors",
      issued: "Dec 2026", expires: "Dec 2028",
      id: "739a0efb-fc5d-4fd5-9834-4e0c151099c6",
      image: "assets/credentials/meshery-contributor-certificate.webp",
      file: "assets/credentials/meshery-contributor-certificate.pdf",
      verify: "https://cloud.meshery.io/academy/certificates/739a0efb-fc5d-4fd5-9834-4e0c151099c6",
    },
    {
      type: "badge",
      title: "Meshery Contributor (CMC)",
      issuer: "Meshery",
      issued: "Dec 2026",
      image: "assets/credentials/meshery-contributor-badge.webp",
      file: "assets/credentials/meshery-contributor-badge.png",
      verify: "https://cloud.meshery.io/academy/certificates/739a0efb-fc5d-4fd5-9834-4e0c151099c6",
    },
    {
      type: "badge",
      title: "Design Pioneer, Level 1",
      issuer: "Layer5",
      image: "assets/credentials/layer5-design-pioneer-badge.webp",
      file: "assets/credentials/layer5-design-pioneer-badge.png",
    },
  ],

  // Toolkit
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "Python", "PHP", "C#", "Dart", "Go (foundational)", "HTML5", "CSS3"] },
    { group: "Frontend and Web", items: ["React", "Next.js", "Node.js", "Flutter", "Django", "RESTful APIs", "WordPress", "Webflow"] },
    { group: "Cloud and DevOps", items: ["Docker", "Kubernetes (foundational)", "Linux", "CI/CD", "Git", "GitHub"] },
    { group: "Databases and Tools", items: ["PostgreSQL", "MongoDB", "Redis", "VS Code", "Jira", "Trello", "Slack"] },
  ],
};
