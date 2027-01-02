export const site = {
  name: "Cynexsys IT",
  shortName: "Cynexsys",
  tagline: "Engineering the Intelligence Layer of Civilization",
  email: "cynexsysites@gmail.com",
  url: "https://cynexsys.vercel.app",
  founder: "Khaled Md Mehzabin Alam Prottoy",
  addressLines: [
    "Queensland 4006",
    "Level 1, Suite#4,  1024 Ann Street, Fortitude Valley QLD 4006",
  ],
  description:
    "Cynexsys is a technology and research venture founded in 2019. Cynexsys IT develops software, applied intelligence, research platforms, geospatial systems, and digital infrastructure. Cynexsys Aerospace is its emerging UAV, embedded engineering, and autonomous-systems R&D vertical.",
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/research", label: "Research" },
  { href: "/aerospace", label: "Cynexsys Aerospace" },
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/framework", label: "Framework" },
  { href: "/future", label: "Future" },
  { href: "/contact", label: "Contact" },
];

export const secondaryNav = [
  { href: "/founder", label: "Founder" },
  { href: "/insights", label: "Insights" },
  { href: "/investors", label: "Investors" },
  { href: "/downloads", label: "Downloads" },
  { href: "/ai-architecture", label: "AI Architecture" },
  { href: "/digital-twin-lab", label: "Digital Twin Lab" },
  { href: "/research-os", label: "Research OS" },
  { href: "/trust-layer", label: "Trust Layer" },
  { href: "/moat", label: "Moat" },
  { href: "/global-expansion", label: "Global Expansion" },
];

export const stats = [
  { value: "22", label: "Projects listed in the Cynexsys portfolio" },
  { value: "4", label: "Core platform concepts in the product portfolio" },
  { value: "20+", label: "Capability domains spanning AI, software, cloud, geospatial systems, and institutional transformation" },
  { value: "3", label: "Growth engines: services, platforms, and future infrastructure products" },
];

export const servicePillars = [
  {
    title: "AI Systems and Applied Intelligence",
    text: "Knowledge assistants, retrieval systems, orchestration layers, proposal support, report generation, and workflow automation built for real operations.",
    points: ["LLM integration", "Model evaluation", "Workflow agents", "Knowledge systems"],
  },
  {
    title: "Research Software Development",
    text: "Digital products for field data, environmental intelligence, geospatial workflows, remote sensing, social research, and evidence based decision support.",
    points: ["Research portals", "Data systems", "CRM and Dashboards", "Insight tools"],
  },
  {
    title: "Cloud Platforms and Infrastructure",
    text: "Production-grade frontend, backend, and cloud architecture using current tools that are fast, scalable, and maintainable.",
    points: ["Next.js", "FastAPI", "Docker", "Cloud deployment"],
  },
  {
    title: "Aerospace and Autonomous Systems R&D",
    text: "Early-stage engineering and applied research for affordable UAV concepts, embedded systems, payload integration, aerial data collection, and field-ready prototypes. Development is approached with safety, testing, and applicable aviation rules in view.",
    points: ["UAV concept development", "Embedded systems and avionics prototyping", "Sensor and payload integration", "Aerial mapping and inspection workflows"],
  },
  {
    title: "Institutional Digital Transformation",
    text: "Operational systems, reporting workflows, analytics, internal portals, and secure software for labs, NGOs, programs, and modern organizations.",
    points: ["Reporting engines", "Client portals", "Approvals", "Operational workflows"],
  },
];

export const researchDomains = [
  {
    title: "Environmental Intelligence",
    text: "Climate resilience, sustainability, adaptation, risk analytics, and environmental monitoring translated into decision-ready interfaces.",
  },
  {
    title: "Remote Sensing and Geospatial Systems",
    text: "Mapping interfaces, GIS dashboards, satellite data processing, spatial analytics, and monitoring systems that connect location with action.",
  },
  {
    title: "Social and Development Data",
    text: "Survey platforms, program analytics, community insight systems, and evidence pipelines for organizations that need measurable impact.",
  },
  {
    title: "GeoAI and Planetary Intelligence",
    text: "Spatial reasoning layers that combine AI with maps, satellite imagery, field data, and trend models.",
  },
  {
    title: "Institutional Operations Intelligence",
    text: "Dashboards, reporting engines, compliance workflows, and executive visibility systems that make operations transparent and scalable.",
  },
  {
    title: "Multimodal Research Operations",
    text: "Workflows where text, imagery, maps, tables, and analytics come together in one system instead of living in disconnected tools.",
  },
];

export const products = [
  {
    slug: "synapse",
    name: "SYNAPSE",
    tag: "Intelligence Core",
    summary: "A modular intelligence layer for retrieval, reasoning support, orchestration, and knowledge-centric workflows.",
    sections: [
      "Unifies documents, data, and action flows.",
      "Creates reusable intelligence capabilities that can move from client work to platform product.",
      "Designed to evolve into the cognitive backbone of future Cynexsys systems.",
    ],
  },
  {
    slug: "omnia",
    name: "OMNIA",
    tag: "AI Operating Assistant",
    summary: "A human-centered operational assistant for decision support, synthesis, task acceleration, and execution visibility.",
    sections: [
      "Supports leaders, analysts, researchers, and teams with context-aware assistance.",
      "Combines memory, retrieval, structured reasoning, and task support in one interface.",
      "Built as a service layer today and a scalable product tomorrow.",
    ],
  },
  {
    slug: "nexgrid",
    name: "NEXGRID",
    tag: "Cloud and Data Fabric",
    summary: "A resilient digital backbone for apps, APIs, data pipelines, and analytics systems across institutions and products.",
    sections: [
      "Powers secure infrastructure, integrations, and scalable delivery.",
      "Turns one off project architecture into a reusable platform pattern.",
      "Supports future client portals, dashboards, and intelligence products.",
    ],
  },
  {
    slug: "autoforge",
    name: "AUTOFORGE",
    tag: "Automation Engine",
    summary: "A workflow automation layer for reports, approvals, dashboards, operational triggers, and enterprise grade process acceleration.",
    sections: [
      "Reduces repetitive work and operational delay.",
      "Connects forms, data, dashboards, notifications, and approvals.",
      "Builds a transition path from service automation to software productization.",
    ],
  },
];

export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  challenge: string;
  solution: string;
  role: string;
  outcomes: string[];
  stack: string[];
  artwork?: { src: string; alt: string; width: number; height: number };
};

export const projects: PortfolioProject[] = [
  {
    slug: "koposia",
    title: "Koposia",
    category: "Web & Platforms",
    status: "In progress",
    summary: "A Bangla and English plant marketplace and gardening services platform for Bangladesh.",
    challenge: "Plant buyers need a way to find nurseries and book gardening services, while nurseries need a channel for retail and wholesale enquiries.",
    solution: "The project brings together plant discovery, nursery listings, seller onboarding, and gardening service enquiries.",
    role: "Marketplace design and development by Cynexsys IT.",
    outcomes: ["Bilingual storefront design", "Seller onboarding and nursery listings", "Gardening and wholesale enquiry flows"],
    stack: ["E-commerce", "Marketplace", "Bilingual UX"],
  },
  {
    slug: "agunlabs",
    title: "Agunlabs",
    category: "Web & Platforms",
    status: "In progress",
    summary: "A storefront for automation software and digital products, with prices in USD.",
    challenge: "Customers need to see what each automation does, what it costs, and how to contact the seller.",
    solution: "The storefront organizes automation products by use case and provides space for Telegram contact and checkout options.",
    role: "Storefront design and development by Cynexsys IT.",
    outcomes: ["Automation product catalogue", "USD pricing", "Contact and payment options pending merchant setup"],
    stack: ["E-commerce", "Digital Products", "Responsive Web Design"],
  },
  {
    slug: "shikor-and-shoal",
    title: "Shikor & Shoal",
    category: "Web & Platforms",
    status: "Brand identity complete",
    summary: "A family-run nursery brand for succulents, cacti, garden plants, and aquatic plants.",
    challenge: "Give terrestrial and aquatic plants a shared nursery identity that works in Bengali and English.",
    solution: "The Bengali wordmark শিকড় ও শোল pairs white calligraphy and a pink ও with sage-green leaves and one continuous root system.",
    role: "Brand identity designed by Cynexsys IT.",
    outcomes: [
      "Approved Bengali wordmark with a supporting English name",
      "A shared identity for succulents, cacti, garden plants, and aquatic plants",
    ],
    stack: ["Brand Identity", "Bengali Typography"],
    artwork: {
      src: "/projects/shikor-and-shoal.webp",
      alt: "শিকড় ও শোল in white Bengali lettering with a pink ও, leaves, and a continuous root system",
      width: 2172,
      height: 724,
    },
  },
  {
    "slug": "solarfield",
    "title": "SolarField",
    "category": "Web & Platforms",
    "status": "Developed",
    "summary": "Solar energy solutions website for Bangladesh, presenting residential and commercial solar packages and customer enquiries.",
    "challenge": "Customers need clear information about solar system options and a convenient way to request quotations.",
    "solution": "Designed a solar energy website around package discovery, customer enquiries and service information.",
    "role": "Website design and development by Khaled Md Mehzabin Alam Prottoy.",
    "outcomes": [
      "Solar package presentation",
      "Customer enquiry experience",
      "Renewable energy service visibility"
    ],
    "stack": [
      "Web App",
      "Responsive Web Design"
    ]
  },
  {
    "slug": "snowtech",
    "title": "Snowtech",
    "category": "Web & Platforms",
    "status": "In Progress",
    "summary": "Air conditioning brand website and digital identity for the Bangladesh market.",
    "challenge": "An emerging AC brand needs a distinctive digital presence and clear product information.",
    "solution": "Designed a brand-focused website concept for air conditioning products and customer enquiries.",
    "role": "Brand identity, website design and development by Khaled Md Mehzabin Alam Prottoy.",
    "outcomes": [
      "AC brand identity",
      "Product presentation",
      "Customer enquiry experience"
    ],
    "stack": [
      "Web Design",
      "Brand Identity",
      "Responsive Web Design"
    ]
  },
  {
    "slug": "clima",
    "title": "CliMa",
    "category": "Web & Platforms",
    "status": "Developed",
    "summary": "Bilingual climate and women's health application developed by Cynexsys IT and the Center for People and Environ (CPE), funded by Cata Earth – Catalysing Transformative Change in Planetary Health Education.",
    "challenge": "Women facing extreme heat need accessible, locally relevant climate and reproductive health information.",
    "solution": "Designed a Bangla and English mobile health information experience combining heat outlooks, practical safety guidance and women's health awareness.",
    "role": "Jointly developed by Cynexsys IT and the Center for People and Environ (CPE).",
    "outcomes": [
      "Climate and heat-health awareness",
      "Bilingual health information",
      "Women's reproductive health support"
    ],
    "stack": [
      "Android",
      "Web App",
      "Open-Meteo"
    ]
  },
  {
    slug: "medicore-suite",
    title: "MediCore Suite",
    category: "Web & Platforms",
    status: "Practice workspace available",
    summary: "Hospital operations practice workspace for synthetic encounters, bill payments, and supply tracking.",
    challenge: "Healthcare operations often break across disconnected tools for registration, encounters, billing, inventory, and reporting. Teams need one reliable system instead of fragmented workflows.",
    solution: "Built an integrated hospital operations platform that brings core workflows into a unified interface for staff, finance, and administration.",
    role: "Full stack product design, workflow architecture, dashboard UX, implementation planning, and systems integration.",
    outcomes: ["Unified patient and billing workflow", "Operational visibility through KPI dashboards", "Role based access for structured hospital operations"],
    stack: ["Tailwind", "React", "Django", "SQL"],
  },
  {
    slug: "cashflow-cynex-rcm-dashboard",
    title: "CashFlow Cynex RCM Dashboard",
    category: "AI & Data",
    status: "Completed",
    summary: "Healthcare revenue-cycle and cash-flow analytics dashboard with interactive KPIs and modular financial data pipeline.",
    challenge: "Revenue-cycle teams need real-time visibility into financial health, bottlenecks, and collections performance without relying on static spreadsheets.",
    solution: "Designed a modular analytics dashboard for healthcare cash-flow visibility with KPI tracking, data pipelines, and executive-ready views.",
    role: "Analytics product strategy, dashboard design, full stack implementation planning, and reporting logic.",
    outcomes: ["Interactive KPI tracking", "Cleaner financial reporting workflow", "Better cash-flow visibility for decision making"],
    stack: ["React", "Django", "SQL", "Power BI"],
  },
  {
    slug: "spendox",
    title: "SpendoX",
    category: "Web & Platforms",
    status: "Completed",
    summary: "Fintech-style expense tracking dashboard with secure authentication, categorized insights, and responsive analytics UI.",
    challenge: "Expense management products often fail to make spending patterns understandable for everyday users and growing teams.",
    solution: "Created a responsive expense intelligence dashboard with authentication, categorization, and analytics-driven spending summaries.",
    role: "Frontend architecture, dashboard UX, backend integration planning, and product experience design.",
    outcomes: ["Clear categorized spend insights", "Secure user account flows", "Responsive dashboard experience across devices"],
    stack: ["React", "Node.js", "MongoDB", "Express"],
  },
  {
    slug: "deshojobazar-commerce-network",
    title: "E- Commerce Network",
    category: "Web & Platforms",
    status: "In Progress",
    summary: "E-commerce ecosystem connecting producers and consumers with vendor onboarding, inventory management, and payments.",
    challenge: "Emerging commerce networks need a way to onboard sellers, manage inventory, and enable payments in one scalable workflow.",
    solution: "Built the foundation of a marketplace ecosystem focused on vendor participation, inventory operations, and transaction enablement.",
    role: "Platform strategy, commerce workflow architecture, product structuring, and full stack planning.",
    outcomes: ["Vendor onboarding pipeline", "Inventory workflow foundation", "Payment-enabled marketplace structure"],
    stack: ["React", "Node.js", "MongoDB", "Stripe"],
  },
  {
    slug: "eduverse-portal",
    title: "EduVerse Portal",
    category: "Web & Platforms",
    status: "Completed",
    summary: "Learning portal with quizzes, certificates, and event booking for structured assessments.",
    challenge: "Training and education workflows often separate learning, assessment, certification, and event management into different tools.",
    solution: "Developed a structured education portal that combines learning content, assessments, certification, and event booking in one environment.",
    role: "Product design, user flow planning, assessment logic, and full stack system implementation.",
    outcomes: ["Centralized learning workflow", "Certificate and quiz automation", "Simplified event booking experience"],
    stack: ["React", "Django", "PostgreSQL"],
  },
  {
    slug: "chainvote",
    title: "ChainVote",
    category: "Immersive & Blockchain",
    status: "Proof of Concept",
    summary: "Blockchain e-voting platform using smart contracts for secure and verifiable ballots.",
    challenge: "Digital voting systems need trust, transparency, and verifiability while reducing manipulation and opaque counting.",
    solution: "Prototyped a blockchain-assisted e-voting platform using smart contracts to improve ballot integrity and auditability.",
    role: "Concept design, system architecture, voting workflow definition, and proof-of-concept implementation.",
    outcomes: ["Verifiable ballot logic", "Trust-oriented voting flow", "Proof of concept for secure digital elections"],
    stack: ["Solidity", "Ethereum", "Web3.js"],
  },
  {
    slug: "raid-or-run",
    title: "RAID or RUN",
    category: "Immersive & Blockchain",
    status: "In Progress",
    summary: "A turn-based survival game for two players sharing one device.",
    challenge: "Players must decide when to spend supplies to score points and when to build up their reserves.",
    solution: "The browser game alternates turns across six rounds, records each move, and awards the match to the player with the most points.",
    role: "Game rules, scoring, and the local two-player experience.",
    outcomes: ["Playable local matches", "Round-by-round scoring and match history", "Online matchmaking and shared leaderboards pending verification"],
    stack: ["React", "TypeScript"],
  },
  {
    slug: "arlearnhub",
    title: "ARLearnHub",
    category: "Immersive & Blockchain",
    status: "Completed",
    summary: "AR education and product try-on apps for immersive learning and shopping experiences.",
    challenge: "Users often struggle to understand products or concepts when digital interfaces remain flat and abstract.",
    solution: "Created AR-driven learning and try-on experiences that make products and educational content interactive in real space.",
    role: "Experience design, immersive product strategy, UX planning, and implementation direction.",
    outcomes: ["More immersive learning flow", "Interactive try-on experience", "Higher engagement through AR interaction"],
    stack: ["Unity", "ARCore", "ARKit"],
  },
  {
    slug: "krishoker-shor",
    title: "Krishoker Shor",
    category: "IoT & Hardware",
    status: "Completed",
    summary: "IoT soil monitoring system for data-driven crop optimization.",
    challenge: "Agricultural decisions are often made without continuous local sensor feedback, reducing yield efficiency and resource precision.",
    solution: "Designed an IoT monitoring setup for soil intelligence and crop optimization with sensor-driven insight collection.",
    role: "System concept, hardware-software workflow mapping, dashboard thinking, and IoT solution planning.",
    outcomes: ["Sensor-based crop visibility", "Better input timing decisions", "Data-driven agriculture workflow"],
    stack: ["Arduino", "IoT", "Raspberry Pi", "Cloud Analytics"],
  },
  {
    slug: "aquasmart-feeder",
    title: "AquaSmart Feeder",
    category: "IoT & Hardware",
    status: "In Progress",
    summary: "Browser-based fish feeding schedule planner with CSV export.",
    challenge: "Operators need a way to translate a daily feed allowance into consistent, timed portions.",
    solution: "The planner divides the operator's daily target into portions accurate to one tenth of a gram and exports a schedule in local time.",
    role: "Feeding schedule workflow and planning interface.",
    outcomes: ["Daily portion calculation", "CSV schedule export", "Feeder control and telemetry pending physical device validation"],
    stack: ["React", "TypeScript"],
  },
  {
    slug: "routeiq",
    title: "RouteIQ",
    category: "AI & Data",
    status: "Completed",
    summary: "Smart-city congestion sensing platform exposing traffic insights via APIs and dashboards.",
    challenge: "Urban congestion analysis needs a system that turns distributed sensing into usable traffic insight for platforms and planning teams.",
    solution: "Built a smart-city traffic intelligence layer that surfaces congestion data through APIs and dashboard interfaces.",
    role: "Data product strategy, API thinking, visualization planning, and solution architecture.",
    outcomes: ["Traffic insight APIs", "Dashboard-based urban visibility", "Better congestion understanding for planning use cases"],
    stack: ["React", "Node.js", "GIS", "APIs"],
  },
  {
    slug: "orbisvoice",
    title: "OrbisVoice",
    category: "IoT & Hardware",
    status: "Completed",
    summary: "Multi-room voice-controlled home automation system with Dockerized backend.",
    challenge: "Home automation becomes fragmented when devices, voice controls, and services cannot coordinate reliably.",
    solution: "Created a voice-enabled home automation system with multi-room control and a Dockerized backend architecture.",
    role: "System orchestration planning, automation experience design, backend container strategy, and IoT product direction.",
    outcomes: ["Multi-room control flow", "Voice-driven automation", "Containerized backend structure"],
    stack: ["Node.js", "Docker", "MQTT", "Voice API"],
  },
  {
    slug: "autotrade-ai",
    title: "AutoTrade.AI",
    category: "AI & Data",
    status: "Completed",
    summary: "ML-driven automated stock trading bot with performance tracking.",
    challenge: "Algorithmic trading tools need disciplined data pipelines, model logic, and clear performance monitoring to be practically useful.",
    solution: "Built an ML-assisted trading bot concept with analytics, automation flow, and performance tracking for strategy evaluation.",
    role: "ML workflow design, data modeling, experimentation strategy, and product framing.",
    outcomes: ["Automated strategy execution pipeline", "Model-driven trade logic", "Performance tracking for iteration"],
    stack: ["Python", "Pandas", "Scikit-learn", "APIs"],
  },
  {
    slug: "climateiq",
    title: "ClimateIQ",
    category: "AI & Data",
    status: "Completed",
    summary: "Time-series ML weather forecasting pipeline.",
    challenge: "Forecasting workflows require models that can learn from time-series signals and expose output in a usable operational format.",
    solution: "Developed a weather forecasting pipeline using ML-based time-series modeling and cloud-ready data handling.",
    role: "Model workflow design, data pipeline planning, forecasting structure, and solution strategy.",
    outcomes: ["Forecast-oriented ML pipeline", "Time-series data processing flow", "Reusable weather prediction framework"],
    stack: ["Python", "TensorFlow", "Pandas", "Cloud"],
  },
  {
    slug: "mediscreen",
    title: "MediScreen",
    category: "AI & Data",
    status: "Completed",
    summary: "OCR-powered diagnostics and resume screening tools.",
    challenge: "Document-heavy processes become slow when extraction, screening, and interpretation still depend on manual review.",
    solution: "Created OCR-assisted workflows for diagnostics-style parsing and resume screening to accelerate document interpretation.",
    role: "Applied AI workflow design, OCR integration planning, backend orchestration, and UX framing.",
    outcomes: ["Faster document screening", "OCR-based extraction workflow", "Reduced manual review effort"],
    stack: ["Python", "OpenCV", "Tesseract", "Django"],
  },
  {
    slug: "visigate",
    title: "VisiGate",
    category: "AI & Data",
    status: "Completed",
    summary: "Facial-recognition access control system with web-based management interface.",
    challenge: "Access systems need better identity verification and centralized management without relying on purely manual gatekeeping.",
    solution: "Built a facial-recognition based access control concept with an administrative web interface for management and oversight.",
    role: "Computer vision solution design, admin workflow architecture, access flow planning, and implementation direction.",
    outcomes: ["Identity-aware access workflow", "Web-based management interface", "Computer vision-assisted monitoring"],
    stack: ["Python", "OpenCV", "Django", "React"],
  }

  {
    slug: "cynexsys-aerospace",
    title: "Cynexsys Aerospace",
    category: "Aerospace & Autonomous Systems",
    status: "Ongoing",
    summary: "An emerging research and development initiative focused on affordable UAV concepts, embedded systems, payload integration, and aerial data applications for Bangladesh.",
    challenge: "Develop practical and cost-conscious aerial technology capabilities for local research, environmental monitoring, agriculture, mapping, and field applications.",
    solution: "Developing the engineering foundation through UAV concept research, Raspberry Pi and microcontroller-based embedded systems, sensor integration, prototyping, and safety-led testing.",
    role: "Research and development initiative by Cynexsys IT, bringing together embedded engineering, software, and applied research.",
    outcomes: ["UAV concept and platform research", "Embedded systems and sensor integration development", "Aerial mapping and environmental application exploration", "Prototype testing and validation roadmap"],
    stack: ["UAV R&D", "Raspberry Pi", "Arduino", "Embedded Systems", "Sensors", "GIS"]
  },
];

export const frameworkLetters = [
  ["C", "Compute Evolution", "Scalable systems and resilient digital infrastructure that can support growth over time."],
  ["I", "Intelligence Layer", "Unified AI and decision support capability across products, institutions, and data environments."],
  ["V", "Virtual Autonomy", "Automation that removes friction and multiplies execution speed where repetition is high."],
  ["I", "Integration", "Seamless connection between people, systems, data, maps, workflows, and future models."],
  ["L", "Learning Systems", "Continuous improvement through analytics, feedback, evaluation, and operational memory."],
  ["I", "Infrastructure", "Cloud ready architecture designed for security, maintainability, and future scale."],
  ["Z", "Zero Friction", "Elegant user experience, operational simplicity, and lower cognitive load across systems."],
  ["E", "Expansion", "A platform mindset that lets services become modules, modules become products, and products become infrastructure."],
];

export const futureModules = [
  {
    title: "Multi model intelligence layer",
    text: "Use Claude, GPT, open models, domain tuned models, and internal agents in one operating layer so each task is routed to the best model for quality, speed, privacy, and cost.",
  },
  {
    title: "Model router and orchestration core",
    text: "Route drafting, coding, retrieval, classification, synthesis, and planning tasks to the most capable model automatically.",
  },
  {
    title: "Private knowledge system",
    text: "Unify documents, reports, email, files, maps, and institutional memory into one secure search and reasoning fabric.",
  },
  {
    title: "AI agents",
    text: "Deploy agents that generate proposals, monitor program signals, summarize research, update dashboards, and prepare executive outputs.",
  },
  {
    title: "GeoAI systems",
    text: "Combine GIS, satellite imagery, remote sensing, drone data, and environmental models for climate, resilience, risk, and spatial decision support.",
  },
  {
    title: "Institution dashboards",
    text: "Create live reporting systems for NGOs, labs, partners, and programs with layered access and operational insight.",
  },
  {
    title: "Client portals",
    text: "Build secure workspaces for project tracking, files, communication, approvals, analytics, and long term service delivery.",
  },
  {
    title: "Research OS",
    text: "Create one workspace for text, maps, tables, images, reports, and analysis instead of fragmented tool stacks.",
  },
  {
    title: "Institutional digital twins",
    text: "Build operational mirrors of organizations for forecasting, simulation, and higher confidence decisions.",
  },
  {
    title: "Synthetic simulation labs",
    text: "Scenario environments for policy, climate, infrastructure, logistics, and capital planning decisions.",
  },
  {
    title: "Autonomous decision environments",
    text: "AI suggestions, controls, approvals, and monitored execution loops for complex organizations.",
  },
  {
    title: "Edge intelligence",
    text: "Offline first AI systems for field teams, disaster zones, and remote operations where resilience matters.",
  },
  {
    title: "Multimodal intelligence fabric",
    text: "Analyze voice, video, maps, sensor data, tables, and documents together in one reasoning environment.",
  },
  {
    title: "Trust and verification layer",
    text: "Evidence tracing, uncertainty scoring, human approval loops, and verifiable outputs for high stakes work.",
  },
  {
    title: "Future product studio",
    text: "Turn services into reusable systems, then platforms, then APIs, then long horizon infrastructure products.",
  },
  {
    title: "Domain specific model ecosystem",
    text: "Models specialized for environment, research operations, mapping, institutional reporting, and strategic planning.",
  },
  {
    title: "Human AI operating systems",
    text: "Personalized execution environments for leaders, analysts, researchers, and operational teams.",
  },
  {
    title: "Digital twin lab",
    text: "A dedicated environment for organization mirrors, risk simulation, and scenario design.",
  },
  {
    title: "Global expansion narrative",
    text: "An Australia anchored and globally aware brand that can serve South Asia, the Pacific, and wider international markets.",
  },
  {
    title: "Civilization infrastructure layer",
    text: "The long horizon vision where SYNAPSE, OMNIA, NEXGRID, and AUTOFORGE grow into foundational intelligence infrastructure.",
  },
];

export const insights = [
  {
    slug: "why-institutions-need-intelligence-systems",
    title: "Why Institutions Need Intelligence Systems, Not Just Software",
    summary: "The next generation of organizational software will combine visibility, memory, reasoning, and action in one system.",
  },
  {
    slug: "geoai-is-becoming-a-core-decision-layer",
    title: "GeoAI Is Becoming a Core Decision Layer",
    summary: "Maps, remote sensing, field data, and AI are converging into a new category of operational intelligence.",
  },
  {
    slug: "service-to-product-is-the-cynexsys-flywheel",
    title: "Service To Product Is The Cynexsys Flywheel",
    summary: "High value services can be transformed into reusable systems, then into software products with compounding value.",
  },
];

export const investorMetrics = [
  { label: "Artificial intelligence market", value: "$2T+" },
  { label: "Cloud and infrastructure market", value: "$1T+" },
  { label: "Data and analytics market", value: "$500B+" },
  { label: "Autonomous systems and robotics market", value: "$800B+" },
];

export const downloadDocs = [
  { title: "Company Profile", subtitle: "Brand overview, capabilities, services, and vision" },
  { title: "Investor Snapshot", subtitle: "Short brief with market opportunity, roadmap, and growth thesis" },
  { title: "Service Capabilities", subtitle: "Practical overview of delivery areas, stack, and engagement model" },
  { title: "Future Systems Brief", subtitle: "A long horizon view of AI architecture, digital twins, and intelligence infrastructure" },
];
