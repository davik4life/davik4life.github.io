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
    { label: "GitHub", url: "https://github.com/davik4life" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/davik4lifeinternetwork/" },
    { label: "X", url: "https://x.com/davik4life" },
    { label: "Resume", url: "#" }, // Add your resume link here (e.g. "assets/resume.pdf"); hidden until then
  ],

  /* Projects, shown newest first.
     id:        short unique slug (used in shareable links: yoursite/#project/<id>)
     category:  any label, e.g. "Web", "Backend", "Mobile", "Open Source"
     status:    "live" | "archived" | "in-progress"
     hue:       0 to 360, accent colour of the generated preview (optional)
     image:     screenshot path, e.g. "assets/zyria.webp". Until the file exists, a generated preview is shown.
     featured:  true makes it a wider card */
  projects: [
    {
      id: "zyria", category: "Web App", year: 2026, status: "live", hue: 28, featured: true, // CONFIRM year
      title: "Zyria",
      image: "assets/zyria.webp",
      summary: "A multi-seller marketplace for lifestyle shopping in Nigeria.",
      description: "Zyria lets independent sellers open storefronts and sell fashion, fragrances, tech, beauty and home goods to shoppers nationwide. It also offers a personal sourcing service for items that are not in the catalogue, and a field-agent programme that helps businesses get online.",
      role: "", // CONFIRM: your role, e.g. "Full-stack developer"
      stack: [], // CONFIRM: e.g. ["Next.js", "TypeScript", "PostgreSQL", "Sentry"]
      highlights: [
        "Multi-seller storefronts with a seller dashboard and vendor verification",
        "Checkout with wallet, card and Interswitch payments",
        "Nationwide delivery with order tracking",
        "\"Source for me\" requests for items not in the catalogue",
      ],
      links: { live: "https://zyria.ng" },
    },
    {
      id: "express-wages", category: "Website", year: 2026, status: "live", hue: 150, // CONFIRM year
      title: "Express Wages",
      image: "assets/express-wages.webp",
      summary: "Marketing site for an earned wage access platform.",
      description: "Express Wages lets hourly and frontline workers access pay they have already earned before payday, at no cost to employers. The site serves both audiences, with employer and employee journeys, a savings calculator, demo booking, sign-up and logins, and a resource hub.",
      role: "", // CONFIRM
      stack: ["Framer"], // CONFIRM: add anything else you used
      highlights: [
        "Separate journeys for employers and employees",
        "Savings calculator and demo booking flow",
        "Blog, case studies, white papers and help centre",
      ],
      links: { live: "https://expresswages.com" },
    },
    {
      id: "pinnacle-mutual", category: "Website", year: 2026, status: "live", hue: 215, // CONFIRM year
      title: "Pinnacle Mutual Consulting",
      image: "assets/pinnacle-mutual.webp",
      summary: "Website for a US consulting, engineering and training firm.",
      description: "Pinnacle Mutual Consulting is a Georgia-based firm offering IT consulting, software engineering, transformation and training. The site presents its services in four groups, runs a blog, and turns visitors into consultation requests.",
      role: "", // CONFIRM
      stack: [], // CONFIRM
      highlights: [
        "Services and blog posts loaded dynamically by slug",
        "Consultation booking and contact flow",
        "SEO and social sharing metadata on every page",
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
      stack: [], // CONFIRM
      highlights: [
        "New quests released every day, with a live countdown to the next drop",
        "Story categories like Be Someone, Show Up and Go Somewhere",
        "Built to be played, laughed at and shared with friends",
        "Seasonal Detty December Survivor event",
      ], // CONFIRM: add player numbers if you have them
      links: { live: "https://survivenaija.com" },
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
