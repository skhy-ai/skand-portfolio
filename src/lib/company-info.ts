// Centralized Single Source of Truth for SKAND Technologies Details & Legal Entities
// Commercial offer + pricing per ADR-0001 (docs/decisions/0001-commercial-vs-labs-boundary-and-pricing.md)

export const COMPANY_INFO = {
  name: "SKAND Technologies",
  brand: "SKAND.SYSTEMS",
  tagline: "Web Development Boutique — Transactional Platforms for MY/SEA",
  description:
    "Kuala Lumpur web development boutique building transactional platforms — e-commerce, subscription, booking and SaaS-lite with FPX/DuitNow/Stripe payments, auth and dashboards — plus white-label overflow development for MY/SG agencies.",

  // Malaysia International Sales Office & Entity
  malaysiaEntity: {
    title: "International Sales Office",
    legalName: "SKAND TECHNOLOGIES SDN BHD",
    registrationNo: "202601038169 (1700264-U)",
    locations: ["Kuala Lumpur", "Malaysia"],
    building: "1-19-03, Menara Bangkok Bank, Laman Sentral Berjaya",
    street: "No. 105, Jalan Ampang",
    postalCode: "50450",
    city: "Kuala Lumpur",
    country: "Malaysia",
    formattedAddress:
      "1-19-03, Menara Bangkok Bank, Laman Sentral Berjaya, No. 105, Jalan Ampang, 50450 Kuala Lumpur, Malaysia",
    mapsUrl: "https://maps.google.com/?q=Menara+Bangkok+Bank+Kuala+Lumpur",
  },

  // Direct Communication (@skand.systems mailbox provisioned/verified before publishing — ADR-0001 Q-B)
  contact: {
    primaryEmail: "contact@skand.systems",
    inquiryEmail: "contact@skand.systems",
    phoneMalaysia: "+601116370315",
    whatsappMalaysia: "+601116370315",
    whatsappUrl:
      "https://wa.me/601116370315?text=Hello%20SKAND%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project.",
    website: "https://skand.systems",
  },

  // Portfolio entries. `relationship` is SSOT truth and must never be guessed:
  // - GeoHy + Swarn Capital = "Client" (external client websites — NOT SKAND internal offerings)
  // - aimiddleware.io / Skhy AI / SecureShieldPQ = "SKAND Sibling Company"
  // `display` is the ADR-0001 portfolio-display classification:
  //   commercial-case | portfolio-example | Labs-only (Sibling/internal only) | remove-pending-legal
  clients: [
    {
      id: "aimiddleware",
      name: "AI Middleware",
      relationship: "SKAND Sibling Company" as const,
      display: "portfolio-example" as const,
      url: "https://aimiddleware.io",
      domain: "aimiddleware.io",
      tagline: "Web Development & Autonomous Multi-Agent AI Orchestration",
      category: "Web Development & AI Platform",
      summary:
        "Full-stack web application and developer control plane for routing multi-model AI pipelines, Model Context Protocol (MCP) tools, and real-time inference workflows.",
      highlights: [
        "Custom React & TypeScript web dashboard with live execution telemetry",
        "Unified API gateway & multi-provider LLM routing architecture",
        "Developer-first SDK, webhook orchestration & role-based access control",
      ],
      image: null,
      previewImage: "/images/websites/aimiddleware-preview.png",
    },
    {
      id: "skhy",
      name: "Skhy AI",
      relationship: "SKAND Sibling Company" as const,
      display: "Labs-only" as const,
      url: "https://skhy.systems",
      domain: "skhy.systems",
      tagline: "Autonomous Systems Simplified & Jamming-Resilient Defense Intelligence",
      category: "Defense Intelligence & Sovereign AI",
      summary:
        "End-to-end multi-agent execution plane powered by Vidur, continuous threat intelligence scraping via DataC, and real-time RF/IoT streaming via DataS.",
      highlights: [
        "Vidur Execution Plane with multi-GPU model routing on port 8000",
        "Threat Awareness Manager with real-time situational coastal planning",
        "Zero-cloud-egress autonomous drone sensor fusion",
      ],
      videoId: "Z_lzV_X4cis",
      videoTitle: "Vidur Manager Overview & Task Execution",
      image: "/images/products/threat-awareness/threat-awareness-planning-network.png",
      previewImage: "/images/websites/skhy-preview.png",
    },
    {
      id: "swarn",
      name: "Swarn Capital",
      relationship: "Client" as const,
      display: "portfolio-example" as const,
      url: "https://swarncapital.com",
      domain: "swarncapital.com",
      tagline: "Institutional Capital & Sovereign State Financing",
      category: "Fintech & Institutional Capital",
      summary:
        "Bilateral asset financing and structured institutional capital placements for sovereign states, central banks, and corporate credit facilities (€5M+).",
      highlights: [
        "Principal-to-principal protocol executed under ECB & BIS frameworks",
        "Closed-loop supply chain financing underwritten on AAA offtakers",
        "Encrypted sovereign deal-room and private credit facility orchestration",
      ],
      image: null,
      previewImage: "/images/websites/swarncapital-preview.png",
    },
    {
      id: "geohy",
      name: "GeoHy",
      relationship: "Client" as const,
      display: "portfolio-example" as const,
      url: "https://geohy.com",
      domain: "geohy.com",
      tagline: "Geological Hydrogen & Lithospheric Reactors",
      category: "Deep Tech & Clean Energy",
      summary:
        "Targeting 4 to 5 km lithospheric depths to trigger natural Fischer-Tropsch Type (FTT) synthesis, producing synthetic Hy10 baseload fuel with organic Rankine cycle co-generation.",
      highlights: [
        "Lithospheric reactor mapping utilizing AI and robotics to mitigate HPHT drilling risks",
        "Natural serpentinization heat capture driving ORC turbines for site power",
        "Midstream pipeline-compatible Hy10 synthetic hydrogen/methane fuel blend",
      ],
      image: null,
      previewImage: "/images/websites/geohy-preview.png",
      simulatorUrl: "/apps/geohy-simulator.html",
      simulatorImage: "/images/websites/geohy-simulator-preview.png",
    },
    {
      id: "shieldpq",
      name: "SecureShieldPQ",
      relationship: "SKAND Sibling Company" as const,
      display: "Labs-only" as const,
      url: "https://shieldpq.com",
      domain: "shieldpq.com",
      tagline: "Be Quantum Ready — Workstation Threat Sentinel & DAST Auditor",
      category: "Cybersecurity & Post-Quantum Cryptography",
      summary:
        "Zero-cloud-egress desktop threat sentinel and dynamic application security testing (DAST) engine engineered for defense workstations and edge appliances.",
      highlights: [
        "Two-stage verification eliminating false positives with streaming IPC HUD",
        "TLS cipher & Kyber/ML-KEM hybrid post-quantum readiness auditor",
        "Encrypted local Quarantine Vault with active file remediation",
      ],
      image: null,
      previewImage: "/images/websites/shieldpq-preview.png",
    },
    {
      // Client confirmed by owner 2026-12-21 (supersedes earlier separate-company
      // classification in ADR-0001); screenshot captured from the live site that day.
      id: "stratoforge",
      name: "Stratoforge",
      relationship: "Client" as const,
      display: "portfolio-example" as const,
      url: "https://stratoforge.space",
      domain: "stratoforge.space",
      tagline: "Marketing website with a gated executive-summary request",
      category: "Aerospace & Space Systems",
      summary:
        "Client website for Stratoforge, a company developing an ABEP-powered spaceplane. Shown as a website portfolio example — the website is the client work; the spaceplane programme is Stratoforge's own.",
      highlights: [
        "Clear enquiry calls to action",
        "Email-gated executive summary request form",
        "Modern single-page marketing website",
      ],
      image: null,
      previewImage: "/images/websites/stratoforge-preview.png",
    },
  ],

  // Reserved for any future separate-company portfolio examples (ADR-0001).
  // Stratoforge lives in clients[] above — it is a Client, not a separate company here.
  separateCompanies: [],

  // Interactive Simulators & Apps Catalog (Labs/internal only — not front-door commercial demos)
  simulators: [
    {
      id: "geohy-litho",
      title: "GeoHy Lithographic Reactor Simulator",
      category: "Clean Energy & Subterranean Physics",
      description:
        "Interactive geologic hydrogen modeling application targeting 4-5 km depths. Features dynamic Leaflet source (ultramafic), heat, and seal overlays, lateral drill path trajectory design, CAPEX/OPEX cost calculation, and 30-year Hy10 gas yield curves.",
      appUrl: "/apps/geohy-simulator.html",
      previewImage: "/images/websites/geohy-simulator-preview.png",
      badge: "Production Interactive App",
      tags: ["Leaflet Map", "FTT Synthesis", "CAPEX/OPEX Modeling", "Hy10 Yield Curves"],
      externalOrigin: "https://geohy.com",
    },
    {
      id: "skhy-mission-architect",
      title: "Skhy AI Mission Architect & Scenario Planner",
      category: "Defense Intelligence & Avionics",
      description:
        "4-phase mission configuration wizard for defense UAVs, rovers, and sensor meshes. Generates deterministic electronic wiring blueprints, power distribution budgets, and persistent scenario profiles.",
      previewImage: "/images/products/mission-architect/mission_architect_map.png",
      badge: "Scenario Architecture",
      tags: ["Mermaid Blueprint", "Power Budgeting", "RF Resilience", "Avionics Topology"],
      externalOrigin: "https://skhy.systems",
    },
    {
      id: "skhy-threat-awareness",
      title: "Skhy Threat Awareness Tactical Planner",
      category: "Counter-UAS & Situational Awareness",
      description:
        "Tactical sensor coverage planning engine modeling coastal radar lines-of-sight, acoustic sensor blindspot elimination, hostile threat ETA calculation, and automated deployment Bill-of-Materials (BOM).",
      previewImage: "/images/products/threat-awareness/threat-awareness-planning-network.png",
      badge: "Tactical Planning Engine",
      tags: ["Radar Mesh", "Hostile ETA", "Deployment BOM", "Edge Sensor Fusion"],
      externalOrigin: "https://skhy.systems",
    },
  ],

  // Open Source Engineering Projects
  openSourceProjects: [
    {
      id: "tami-cama",
      name: "TAMI-CAMA",
      subtitle: "Telemetry, Analytics, Monitoring & Integration Architecture Stack",
      category: "Nuclear Fusion & Industrial Control (I&C)",
      description:
        "Enterprise Instrumentation & Control (I&C) stack and multi-reactor digital twin for Quasi-Isodynamic (QI-HTS) Stellarators, Advanced Tokamaks, and Inertial Confinement Fusion (ICF). Engineered with an Obsidian Tactical C2 interface, strict Purdue 6-Tier architecture isolation, and IEC 62443 zero-trust conduits.",
      highlights: [
        "3D WebGL Multi-Reactor Digital Twin Studio (Stellarator, Tokamak, ICF) with Three.js",
        "2D Interactive Sankey Energy Flow Simulator computing net electrical gain (Q_sci)",
        "Level 1 Edge Quench Protection Kernel in Rust (<50µs breaker actuation into helium dump)",
        "Polymorphic Protocol Buffers schema (skhy_telemetry.proto) tracking 18 failure modes",
      ],
      techStack: [
        "Rust",
        "Three.js",
        "Python / FastAPI",
        "Protocol Buffers",
        "Strawberry GraphQL",
        "HDF5",
      ],
      repoUrl: "https://github.com/skhy-ai/tami-cama",
      status: "Public GitHub Repository",
    },
    {
      id: "ultrasudo",
      name: "Ultrasudo",
      subtitle: "Secure & Private Post-Quantum Desktop Workspace",
      category: "Cybersecurity & Operating Systems",
      description:
        "High-performance, secure, and purely private desktop environment built with React 19, Rust, Electron, and Tauri. Features native local Post-Quantum Cryptography (Kyber-1024, AES-256-GCM) protecting user credentials, notes, and datasets without telemetry egress.",
      highlights: [
        "Native Post-Quantum Security with local Kyber-1024 KEM and AES-256-GCM encryption",
        "Dual Runtime Support: Runs seamlessly across Electron and ultra-lightweight Tauri",
        "Consolidated Native Hubs: Finance Hub, Productivity Hub (Kanban/Pomodoro), and Health Suite",
        "Zero-tracking feeds stripped of telemetry, corporate tracking, and analytic scripts",
      ],
      techStack: ["React 19", "Rust", "Tauri", "Electron", "Kyber-1024 PQC", "Chart.js"],
      repoUrl: "https://github.com/skhy-ai/ultrasudo",
      status: "Public GitHub Repository",
    },
    {
      id: "wsl-cleaner",
      name: "wsl-linux-disk-manager-cleaner",
      subtitle: "WSL2 Virtual Disk Compact & Storage Reclamation Utility",
      category: "Developer Tooling & System Administration",
      description:
        "Custom Linux/Windows utility script engineered by skhy-ai to audit, analyze, and shrink dynamically expanding WSL2 virtual hard disk files (ext4.vhdx) on Windows host machines, reclaiming gigabytes of disk space.",
      highlights: [
        "Automated ext4.vhdx size audit and unused sector trimming",
        "Safe disk shrinking without risking Linux distribution corruption",
        "One-command execution for development workstations",
      ],
      techStack: ["Shell", "PowerShell", "WSL2", "Hyper-V"],
      repoUrl: "https://github.com/skhy-ai/wsl-linux-disk-manager-cleaner",
      status: "Public GitHub Repository",
    },
  ],

  // Fixed MYR price ladder (ADR-0001 Decision 3): no discounts, no tiers, no bundles.
  pricing: {
    prototype: {
      id: "prototype",
      title: "Paid 5-Day Prototype",
      startingPriceMYR: "1,500",
      pricePrefix: "fixed",
      unit: "fixed · 5 days",
      flyerImage: "/images/flyers/auth-person.jpg",
      flyerLead: "Web Platform Team • Kuala Lumpur",
      flyerBadges: ["5-Day", "RM1,500 Credited", "Fixed Scope"],
      description:
        "A paid 5-day prototype of your core transactional flow (checkout, subscription, booking or SaaS-lite dashboard). The RM1,500 fee is credited in full toward the Launch Platform Sprint if you proceed.",
      deliverables: [
        "Working prototype of one core transactional flow",
        "Payments path mapped (FPX / DuitNow / Stripe, as applicable)",
        "Auth + dashboard shell with sample data",
        "Fixed-scope launch plan and price, in writing",
      ],
    },
    offers: [
      {
        id: "launch-sprint",
        title: "Launch Platform Sprint",
        startingPriceMYR: "9,800",
        pricePrefix: "fixed",
        unit: "fixed · 3 weeks",
        flyerImage: "/images/flyers/web-dev-person.jpg",
        flyerLead: "Full-Stack Web Engineering Team • Kuala Lumpur",
        flyerBadges: ["FPX", "DuitNow", "Stripe", "Auth & Roles", "Dashboard"],
        description:
          "One transactional platform launched in three weeks — e-commerce, subscription, booking or SaaS-lite — with payments, authentication and a working dashboard included.",
        deliverables: [
          "Storefront, subscription or booking flows",
          "FPX, DuitNow & Stripe checkout with webhooks",
          "Secure auth, roles and customer dashboard",
          "Admin dashboard and launch support",
        ],
      },
      {
        id: "mvp",
        title: "MVP Platform",
        startingPriceMYR: "24,800",
        pricePrefix: "from",
        unit: "from",
        flyerImage: "/images/flyers/stripe-person.jpg",
        flyerLead: "Payments & Checkout Team • Kuala Lumpur",
        flyerBadges: ["FPX", "DuitNow", "Stripe", "Subscriptions", "Reporting"],
        description:
          "A larger first release: a multi-role platform with richer catalogue, subscription or booking operations, reporting and integrations beyond a single sprint.",
        deliverables: [
          "Everything in the Launch Platform Sprint, extended",
          "Multi-role accounts and order/subscription management",
          "Reporting, notifications and third-party integrations",
          "Staged launch with training and handover",
        ],
      },
      {
        id: "retainer",
        title: "Monthly Retainer",
        startingPriceMYR: "1,500",
        pricePrefix: "",
        unit: "per month",
        flyerImage: "/images/flyers/database-person.jpg",
        flyerLead: "Data & Platform Team • Kuala Lumpur",
        flyerBadges: ["Monthly", "Fixes & Changes", "Email & WhatsApp"],
        description:
          "Ongoing changes, fixes and improvements after launch, in a monthly block of engineering time.",
        deliverables: [
          "Product changes and bug fixes each month",
          "Payments, content and integration updates",
          "Priority support over email and WhatsApp",
        ],
      },
      {
        id: "audit",
        title: "Platform & Payments Audit",
        startingPriceMYR: "2,800",
        pricePrefix: "",
        unit: "add-on",
        flyerImage: "/images/flyers/ent-security-person.jpg",
        flyerLead: "Platform Security Review Team • Kuala Lumpur",
        flyerBadges: ["FPX / DuitNow / Stripe", "Security Review", "Performance"],
        description:
          "A fixed-price audit of your existing platform: checkout and payments reliability, auth/session security, performance and conversion blockers — with a prioritised fix list.",
        deliverables: [
          "Checkout and FPX/DuitNow/Stripe reliability review",
          "Auth, roles and data-access security review",
          "Speed and mobile usability review",
          "Prioritised remediation plan with fixed quotes",
        ],
      },
    ],
    terms: {
      upfront: "50% upfront",
      note: "Every engagement starts with 50% upfront. The RM1,500 prototype fee is credited toward the Launch Platform Sprint.",
    },
  },

  // Open Source Governance & Notice (commercial site: Labs/legal-pending wording, ADR-0001)
  openSource: {
    enterpriseNotice:
      "Some sibling-company and Labs technologies are proprietary and are shared only under signed mutual NDAs, pending legal review. This commercial site offers web development for transactional platforms and agency overflow only — it does not offer defence, sovereign-finance or deep-tech systems.",
  },
};

/** Websites labelled `portfolio-example` (clients + any separate companies), SSOT-filtered once. */
export function getPortfolioExamples() {
  return [
    ...COMPANY_INFO.clients.filter((c) => c.display === "portfolio-example"),
    ...COMPANY_INFO.separateCompanies.filter((c) => c.display === "portfolio-example"),
  ];
}
