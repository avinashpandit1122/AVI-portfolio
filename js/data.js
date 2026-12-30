window.PORTFOLIO_DATA = {
  emailPlaceholder: "avinashpandit944@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/avinash-pandit-healthcare-research-ai",

  expertise: [
    {
      index: "01",
      title: "Healthcare",
      tag: "Patient-Centered",
      group: "health-science",
      guidingQuestion: "How can emergency and everyday care feel calmer and easier to navigate?",
      relatedProjects: ["hospease-ai"],
      description:
        "Examining patient journeys, care coordination bottlenecks, and ways to make health support calmer, faster, and more human.",
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M12 5v14M5 12h14"/><rect x="3" y="3" width="18" height="18" rx="4"/></svg>`,
    },
    {
      index: "02",
      title: "Artificial Intelligence",
      tag: "Assistive Systems",
      group: "ai-tech",
      guidingQuestion: "How can AI support human judgment without feeling intrusive or robotic?",
      relatedProjects: ["hospease-ai", "dark"],
      description:
        "Exploring conversational companions, assistive triage concepts, and thoughtful AI interfaces designed to augment human judgment.",
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83"/></svg>`,
    },
    {
      index: "03",
      title: "Digital Health",
      tag: "Connected Care",
      group: "health-science",
      guidingQuestion: "What happens when clinical awareness meets mobile-first accessibility?",
      relatedProjects: ["hospease-ai"],
      description:
        "Bridging clinical awareness with mobile-first accessibility to imagine tools that support everyday health decisions and emergency readiness.",
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>`,
    },
    {
      index: "04",
      title: "Pharmaceutical Sciences",
      tag: "B.Pharm Lens",
      group: "health-science",
      guidingQuestion: "How can scientific precision translate into clearer patient understanding?",
      relatedProjects: ["hospease-ai"],
      description:
        "Drawing on B.Pharm coursework to understand therapeutics, safety, and the real-world gap between medical knowledge and patient understanding.",
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>`,
    },
    {
      index: "05",
      title: "Product Development",
      tag: "0 to 1 Framing",
      group: "product-media",
      guidingQuestion: "How do raw observations become structured, human-centered product concepts?",
      relatedProjects: ["spryzen-technologies", "only4u"],
      description:
        "Moving ideas from initial spark to structured concept—defining the core problem, mapping user experience, and iterating with intention.",
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>`,
    },
    {
      index: "06",
      title: "Mobile Applications",
      tag: "Resilient UX",
      group: "ai-tech",
      guidingQuestion: "How do we design mobile tools that work even when connectivity doesn't?",
      relatedProjects: ["tap-and-learn", "bubble-panda"],
      description:
        "Designing lightweight, resilient mobile experiences—from casual games to offline-first utilities built for real-world connectivity constraints.",
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>`,
    },
    {
      index: "07",
      title: "Technology Innovation",
      tag: "Spatial & AR",
      group: "ai-tech",
      guidingQuestion: "Where can location, AR, and connected systems spark real-world interaction?",
      relatedProjects: ["realm-wars", "spryzen-technologies"],
      description:
        "Experimenting with emerging modalities including GPS-based spatial mechanics, augmented reality concepts, and connected product ecosystems.",
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="12" cy="12" r="9"/><path d="M12 3a14.5 14.5 0 0 0 0 18 14.5 14.5 0 0 0 0-18"/><path d="M3 12h18"/></svg>`,
    },
    {
      index: "08",
      title: "Communication & Media",
      tag: "Storytelling",
      group: "product-media",
      guidingQuestion: "How can storytelling make digital experiences feel personal and memorable?",
      relatedProjects: ["only4u"],
      description:
        "Exploring clear messaging, emotional resonance, and user-centered storytelling across digital products and experiences.",
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    },
  ],

  projects: [
    {
      id: "hospease-ai",
      index: "01",
      name: "HospEase AI",
      category: "Healthcare × AI",
      filterGroup: "healthcare-ai",
      status: "Concept",
      featured: true,
      accentFrom: "#65A30D",
      accentTo: "#16A34A",
      shortDescription:
        "An emergency healthcare coordination concept designed to reduce friction and confusion during critical medical moments.",
      problem:
        "During medical emergencies, patients and families often lose vital time navigating fragmented hospital availability, unclear triage steps, and high-stress communication barriers.",
      solution:
        "A concept for an AI-assisted coordination layer that streamlines emergency intake readiness, surface-level guidance, and clearer handoffs between callers and care facilities.",
      techStack: ["Concept Architecture", "AI-Assisted Workflow Design"],
      artworkType: "hospease",
    },
    {
      id: "only4u",
      index: "02",
      name: "Only4U",
      category: "Digital Experience × Communication",
      filterGroup: "digital-edtech",
      status: "In Exploration",
      featured: false,
      accentFrom: "#84CC16",
      accentTo: "#15803D",
      shortDescription:
        "A personalized digital wishes and experiences platform built to make personal milestones feel thoughtful and memorable.",
      problem:
        "Generic messaging templates often strip away the warmth and personal context of meaningful occasions and celebrations.",
      solution:
        "A curated digital experience platform focused on customizable, story-driven wishes that let senders craft tailored, emotionally resonant moments.",
      techStack: ["Web Experience Design", "Personalization Flow"],
      artworkType: "only4u",
    },
    {
      id: "bubble-panda",
      index: "03",
      name: "Bubble Panda",
      category: "Mobile Gaming",
      filterGroup: "gaming-ar",
      status: "Exploration / Prototype",
      featured: false,
      accentFrom: "#22C55E",
      accentTo: "#65A30D",
      shortDescription:
        "A mobile bubble shooter game focused on approachable mechanics, tactile feedback, and lighthearted play.",
      problem:
        "Many casual mobile games overwhelm players with cluttered interfaces and aggressive friction instead of offering clean, relaxing gameplay.",
      solution:
        "A streamlined bubble shooter experience centered on intuitive aim-and-pop mechanics, playful visual charm, and bite-sized sessions.",
      techStack: ["Mobile Game Design", "Casual Arcade Mechanics"],
      artworkType: "bubblepanda",
    },
    {
      id: "tap-and-learn",
      index: "04",
      name: "Tap & Learn",
      category: "EdTech × Mobile",
      filterGroup: "digital-edtech",
      status: "In Exploration",
      filterLabel: "Digital & EdTech",
      featured: false,
      accentFrom: "#4D7C0F",
      accentTo: "#22C55E",
      shortDescription:
        "An offline-first learning application concept created for accessible, distraction-free skill and concept building.",
      problem:
        "Reliable internet access is not universal, leaving learners in low-connectivity environments cut off from interactive digital study tools.",
      solution:
        "An offline-first mobile learning concept emphasizing tap-based micro-interactions, local-first content access, and low-bandwidth resilience.",
      techStack: ["Offline-First Architecture", "Mobile UI/UX Concept"],
      artworkType: "taplearn",
    },
    {
      id: "dark",
      index: "05",
      name: "D.ARK",
      category: "Artificial Intelligence",
      filterGroup: "healthcare-ai",
      status: "Concept",
      featured: false,
      accentFrom: "#15803D",
      accentTo: "#84CC16",
      shortDescription:
        "An AI companion concept exploring more thoughtful, context-aware human-AI interaction.",
      problem:
        "Most conversational AI tools feel transactional—built for one-off prompts rather than calm, continuous, human-centered dialogue.",
      solution:
        "A conceptual AI companion focused on reflective interaction design, clarity of tone, and supportive everyday utility.",
      techStack: ["Concept Architecture", "Conversational UX Design"],
      artworkType: "dark",
    },
    {
      id: "realm-wars",
      index: "06",
      name: "REALM WARS",
      category: "Spatial Gaming × AR",
      filterGroup: "gaming-ar",
      status: "Concept",
      featured: false,
      accentFrom: "#16A34A",
      accentTo: "#65A30D",
      shortDescription:
        "A GPS and augmented reality multiplayer gaming concept that turns real-world surroundings into a shared strategic arena.",
      problem:
        "Traditional multiplayer games keep players anchored indoors, rarely blending physical movement with shared territorial strategy.",
      solution:
        "A location-aware AR multiplayer concept where players interact with dynamic digital zones mapped onto real-world geography.",
      techStack: ["GPS & Location Mechanics (Concept)", "Augmented Reality UX (Concept)"],
      artworkType: "realmwars",
    },
    {
      id: "spryzen-technologies",
      index: "07",
      name: "Spryzen Technologies",
      category: "Technology × Product Development",
      filterGroup: "product-work",
      status: "Ongoing Exploration",
      featured: false,
      accentFrom: "#65A30D",
      accentTo: "#22C55E",
      shortDescription:
        "Technology and product development initiatives focused on turning practical ideas into structured digital solutions.",
      problem:
        "Early-stage ideas often stall between raw inspiration and coherent product execution without clear technical and user-centered framing.",
      solution:
        "Hands-on product thinking, digital prototyping, and technology exploration aimed at building purposeful, user-focused experiences.",
      techStack: ["Product Strategy", "Digital Product Development"],
      artworkType: "spryzen",
    },
  ],

  journal: [
    {
      index: "Note 01",
      tag: "Ideas & Observations",
      title: "Why Good Technology Feels Quiet",
      excerpt:
        "The best tools rarely announce their complexity. Watching how people actually use apps in stressful or rushed moments reveals how much clarity matters more than feature count.",
    },
    {
      index: "Note 02",
      tag: "Problems Worth Solving",
      title: "Designing for the First Five Minutes of an Emergency",
      excerpt:
        "Healthcare isn't only about clinical breakthroughs—it's also about coordination, comprehension, and calm. Reducing friction at the moment someone seeks help is a design problem worth obsessing over.",
    },
    {
      index: "Note 03",
      tag: "Current Explorations",
      title: "Where Pharmaceutical Thinking Meets Product Design",
      excerpt:
        "Studying B.Pharm trains scientific precision, while building digital products demands human empathy. I'm exploring how clinical accuracy and clear human communication can reinforce each other in digital health.",
    },
    {
      index: "Note 04",
      tag: "Future Vision",
      title: "Offline-First, Human-First",
      excerpt:
        "Emerging technology shouldn't assume ideal conditions. Whether it's an AI companion or a learning app, resilient design means building for real connectivity, real stress, and real people.",
    },
    {
      index: "Note 05",
      tag: "Learning & Experimentation",
      title: "Why Playful Experiments Matter",
      excerpt:
        "Building concepts like Bubble Panda or REALM WARS isn't a detour from serious work—play teaches pacing, feedback loops, and delight that carry directly into everyday utility products.",
    },
  ],

  blogs: [
    {
      id: "bpharm-to-product-systems",
      title: "From B.Pharm Labs to Digital Health Product Systems",
      category: "Healthcare",
      date: "2026-12-18",
      readTime: "4 min read",
      tags: ["B.Pharm", "Digital Health", "Care UX"],
      excerpt:
        "How pharmaceutical precision—dosage safety, clinical workflows, and patient empathy—translates into calmer digital health interfaces.",
      content:
        "Studying pharmaceutical sciences trains you to respect precision: every milligram, interaction, and contraindication carries real-world weight.\n\nWhen we design healthcare software, that same discipline matters. Patients and families rarely interact with health tools when they feel calm; they open them during moments of uncertainty, urgency, or fatigue.\n\n## Designing for High-Stress Moments\n\nInstead of crowding screens with clinical jargon, product systems should surface the next clear action first—whether that is triaging symptoms, locating a nearby facility, or tracking a medication schedule without cognitive overload.\n\nThat intersection of clinical rigor and calm human communication is where meaningful digital health products are built."
    },
    {
      id: "offline-first-edtech-design",
      title: "Why Offline-First Design Still Wins in Emerging Tech",
      category: "Product",
      date: "2026-12-10",
      readTime: "5 min read",
      tags: ["Offline-First", "EdTech", "Mobile"],
      excerpt:
        "Great software shouldn't assume fiber internet. Lessons from framing Tap & Learn for real-world classrooms and patchy connectivity.",
      content:
        "Most modern apps are tested on fast Wi-Fi and flagship phones. Yet the moment you step outside a major metro, connectivity drops, data plans are metered, and latency breaks fragile cloud-only flows.\n\n## Resilience as a Core Feature\n\nBuilding Tap & Learn forced a simple rule: every core learning loop must work with zero signal. Local caching, compact assets, and instant feedback aren't fallback states—they are the primary experience.\n\nWhen products respect real-world constraints from day one, they end up faster and more reliable for everyone."
    },
    {
      id: "assistive-ai-human-judgment",
      title: "Assistive AI: Augmenting Human Judgment Without Noise",
      category: "AI & Tech",
      date: "2026-12-02",
      readTime: "4 min read",
      tags: ["AI", "HospEase AI", "Human-Centered"],
      excerpt:
        "Exploring how AI companions and triage tools can reduce decision fatigue while keeping humans firmly in control.",
      content:
        "The best AI interfaces don't try to replace human agency—they clear away the friction that clouds good judgment.\n\nIn concepts like HospEase AI and D.ARK, the goal is never to overwhelm users with chatty walls of text. Instead, assistive systems should summarize context, highlight what needs attention right now, and explain their reasoning transparently.\n\n## Calm Intelligence\n\nAs models become faster and more capable, the real differentiator is restraint: knowing when to surface an insight and when to stay out of the way."
    }
  ],

  journey: [
    {
      phase: "Phase 01 · Foundation",
      title: "Stepping Into Healthcare & Pharmaceutical Sciences",
      description:
        "Began pursuing B.Pharm coursework, building a grounding in pharmaceutical sciences, clinical awareness, and how health systems impact everyday lives.",
    },
    {
      phase: "Phase 02 · Convergence",
      title: "Exploring Media, Communication & Storytelling",
      description:
        "Developed a strong focus on clear communication and digital storytelling—exploring how thoughtful design bridges the gap between complex knowledge and everyday people.",
    },
    {
      phase: "Phase 03 · Exploration",
      title: "Diving Into AI, Mobile & Emerging Tech",
      description:
        "Started translating curiosity into product concepts—investigating AI companions (D.ARK), emergency health coordination (HospEase AI), and offline-first learning (Tap & Learn).",
    },
    {
      phase: "Phase 04 · Creation",
      title: "Building Across Play, Utility & Product Work",
      description:
        "Experimenting across interactive digital experiences—from Only4U, Bubble Panda, and REALM WARS to technology and product development work with Spryzen Technologies.",
    },
  ],
};

/**
 * Generates unique generative geometric SVG artwork for each project.
 * Uses a counter suffix so card & drawer instances never share duplicate SVG <defs> IDs.
 */
let svgUidCounter = 0;
window.createProjectArtwork = function createProjectArtwork(project) {
  if (project && project.coverImage) {
    const safeName = String(project.name || "Project cover").replace(/"/g, "&quot;");
    return `<img src="${project.coverImage}" alt="${safeName}" class="h-full w-full object-cover" />`;
  }
  svgUidCounter += 1;
  const uid = `${project.id}-${svgUidCounter}`;
  const gradId = `grad-${uid}`;
  const gridId = `grid-${uid}`;

  const motifs = {
    hospease: `
      <path d="M 35 125 L 115 125 L 135 80 L 160 158 L 185 95 L 205 125 L 295 125"
        fill="none" stroke="${project.accentFrom}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="295" cy="125" r="5" fill="${project.accentFrom}"/>
      <circle cx="295" cy="125" r="14" fill="none" stroke="${project.accentFrom}" stroke-opacity="0.35" stroke-width="1.5"/>
      <circle cx="115" cy="125" r="4" fill="${project.accentTo}"/>
    `,
    only4u: `
      <rect x="130" y="55" width="140" height="110" rx="18" fill="none" stroke="${project.accentFrom}" stroke-opacity="0.55" stroke-width="1.5"/>
      <rect x="150" y="72" width="100" height="76" rx="12" fill="none" stroke="${project.accentTo}" stroke-opacity="0.45" stroke-width="1.5"/>
      <path d="M 200 94 C 206 86, 220 88, 220 100 C 220 112, 200 124, 200 124 C 200 124, 180 112, 180 100 C 180 88, 194 86, 200 94 Z"
        fill="${project.accentFrom}" fill-opacity="0.28" stroke="${project.accentFrom}" stroke-width="1.75"/>
    `,
    bubblepanda: `
      <circle cx="155" cy="105" r="34" fill="${project.accentFrom}" fill-opacity="0.16" stroke="${project.accentFrom}" stroke-width="1.75"/>
      <circle cx="220" cy="88" r="24" fill="${project.accentTo}" fill-opacity="0.2" stroke="${project.accentTo}" stroke-width="1.75"/>
      <circle cx="242" cy="140" r="18" fill="none" stroke="#15803D" stroke-opacity="0.35" stroke-width="1.5"/>
      <circle cx="122" cy="150" r="12" fill="none" stroke="${project.accentFrom}" stroke-opacity="0.5" stroke-width="1.5"/>
    `,
    taplearn: `
      <rect x="148" y="45" width="104" height="130" rx="16" fill="none" stroke="${project.accentFrom}" stroke-opacity="0.6" stroke-width="1.75"/>
      <line x1="170" y1="80" x2="230" y2="80" stroke="#0F172A" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
      <line x1="170" y1="100" x2="215" y2="100" stroke="${project.accentFrom}" stroke-opacity="0.7" stroke-width="2" stroke-linecap="round"/>
      <circle cx="200" cy="138" r="12" fill="${project.accentFrom}" fill-opacity="0.25" stroke="${project.accentFrom}" stroke-width="1.5"/>
    `,
    dark: `
      <circle cx="200" cy="110" r="56" fill="none" stroke="${project.accentFrom}" stroke-opacity="0.3" stroke-width="1.25" stroke-dasharray="4 6"/>
      <circle cx="200" cy="110" r="36" fill="${project.accentFrom}" fill-opacity="0.14" stroke="${project.accentFrom}" stroke-width="1.75"/>
      <circle cx="200" cy="110" r="10" fill="#15803D" fill-opacity="0.85"/>
    `,
    realmwars: `
      <polygon points="200,45 256,78 256,142 200,175 144,142 144,78" fill="none" stroke="${project.accentFrom}" stroke-opacity="0.55" stroke-width="1.75"/>
      <polygon points="200,72 232,90 232,130 200,148 168,130 168,90" fill="${project.accentTo}" fill-opacity="0.16" stroke="${project.accentTo}" stroke-width="1.5"/>
      <circle cx="200" cy="110" r="5" fill="#65A30D"/>
    `,
    spryzen: `
      <path d="M 80 155 L 155 80 L 210 128 L 315 55" fill="none" stroke="${project.accentFrom}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="155" cy="80" r="5" fill="${project.accentFrom}"/>
      <circle cx="210" cy="128" r="5" fill="${project.accentTo}"/>
      <circle cx="315" cy="55" r="6" fill="#15803D"/>
    `,
  };

  return `
    <svg viewBox="0 0 400 220" class="h-full w-full object-cover" aria-hidden="true">
      <defs>
        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${project.accentFrom}" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="${project.accentTo}" stop-opacity="0.1"/>
        </linearGradient>
        <pattern id="${gridId}" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(15,23,42,0.05)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="400" height="220" fill="#F4FAF0"/>
      <rect width="400" height="220" fill="url(#${gridId})"/>
      <circle cx="320" cy="40" r="110" fill="url(#${gradId})" opacity="0.55"/>
      ${motifs[project.artworkType] || ""}
    </svg>
  `;
};

/* Merge custom & edited projects & blogs added via /admin (persisted in localStorage) */
(function mergeAdminLocalData() {
  try {
    const customProjectsRaw = localStorage.getItem("avi_portfolio_custom_projects");
    if (customProjectsRaw) {
      const customProjects = JSON.parse(customProjectsRaw);
      if (Array.isArray(customProjects)) {
        customProjects.forEach((proj) => {
          if (!proj || !proj.id) return;
          const idx = window.PORTFOLIO_DATA.projects.findIndex((p) => p.id === proj.id);
          if (idx !== -1) {
            window.PORTFOLIO_DATA.projects[idx] = proj;
          } else {
            window.PORTFOLIO_DATA.projects.push(proj);
          }
        });
      }
    }

    const customBlogsRaw = localStorage.getItem("avi_portfolio_custom_blogs");
    if (customBlogsRaw) {
      const customBlogs = JSON.parse(customBlogsRaw);
      if (Array.isArray(customBlogs)) {
        customBlogs.forEach((blog) => {
          if (!blog || !blog.id) return;
          const idx = window.PORTFOLIO_DATA.blogs.findIndex((b) => b.id === blog.id);
          if (idx !== -1) {
            window.PORTFOLIO_DATA.blogs[idx] = blog;
          } else {
            window.PORTFOLIO_DATA.blogs.unshift(blog);
          }
        });
      }
    }
  } catch (e) {
    // Ignore storage parse errors
  }
})();
