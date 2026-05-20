export type DetailSection = {
  title: string;
  body: string;
  bullets?: string[];
};

export type DetailPage = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "solution" | "service";
  headline: string;
  summary: string;
  tags: string[];
  cta: string;
  image: string;
  seoTitle: string;
  metaDescription: string;
  sections: DetailSection[];
  faqs: { question: string; answer: string }[];
};

export const solutionPages: DetailPage[] = [
  {
    slug: "time-attendance",
    title: "Time and Attendance Solutions",
    shortTitle: "Time and Attendance",
    category: "solution",
    headline: "Accurate attendance. Better workforce visibility. Smarter payroll readiness.",
    summary:
      "Tech Aura helps organizations across Fiji and the wider Micronesian market move from manual attendance and weak shift visibility to structured, multi-site workforce control.",
    tags: ["Biometric attendance", "Face recognition", "Mobile attendance", "Payroll readiness"],
    cta: "Request Attendance Assessment",
    image: "/graphics/time-attendance-flow.svg",
    seoTitle: "Time Attendance System Fiji and Micronesia | Tech Aura",
    metaDescription:
      "Time attendance solutions for Fiji and Micronesian organizations with biometric capture, mobile attendance, shift rules, dashboards, and HRMS-ready reporting.",
    sections: [
      {
        title: "Why this matters",
        body:
          "Attendance is not just about clock-in and clock-out. It affects payroll accuracy, overtime visibility, compliance readiness, management reporting, and operational discipline across sites.",
      },
      {
        title: "Common business challenges",
        body: "We typically step in where organizations face:",
        bullets: [
          "Manual registers and spreadsheet-based consolidation",
          "Proxy attendance or weak user verification",
          "Shift complexity across outlets, sites, or teams",
          "Slow reconciliation of leave, overtime, and exceptions",
          "Limited visibility for HR, operations, and management",
        ],
      },
      {
        title: "Core capabilities",
        body: "A Tech Aura attendance environment can include biometric devices, face recognition, mobile attendance for field teams, shift management logic, leave and overtime workflows, and structured reporting dashboards.",
        bullets: [
          "Biometric and face-based attendance capture",
          "Mobile attendance for distributed teams",
          "Shift, grace-period, and exception logic",
          "Leave and overtime visibility",
          "Multi-site attendance control and dashboards",
          "Integration planning for payroll and HRMS workflows",
        ],
      },
      {
        title: "Implementation approach",
        body:
          "We start with how your workforce actually operates, then map devices, rules, exceptions, approvals, and reporting around that model. The result is a solution that works operationally, not just technically.",
      },
    ],
    faqs: [
      {
        question: "Can the solution support multiple branches or remote sites?",
        answer: "Yes. Multi-site visibility is a core design use case, especially for distributed operations.",
      },
      {
        question: "Can attendance connect with payroll or HRMS processes?",
        answer: "Yes, subject to implementation scope and the surrounding system environment.",
      },
      {
        question: "Can field staff use mobile attendance?",
        answer: "Yes. Mobile attendance can be included for suitable roles and operating environments.",
      },
    ],
  },
  {
    slug: "access-control",
    title: "Access Control Solutions",
    shortTitle: "Access Control",
    category: "solution",
    headline: "Secure every entry point with intelligent access control.",
    summary:
      "Tech Aura designs access environments for offices, campuses, hospitality, industrial spaces, and multi-site organizations that need stronger movement governance and auditability.",
    tags: ["Biometrics", "Visitor control", "Door management", "Audit trail"],
    cta: "Request Site Security Review",
    image: "/graphics/access-control-layer.svg",
    seoTitle: "Access Control System Fiji and Micronesia | Tech Aura",
    metaDescription:
      "Access control solutions for Fiji and Micronesian organizations with visitor management, door controllers, biometrics, elevator logic, and centralized audit trails.",
    sections: [
      {
        title: "Security and governance focus",
        body:
          "Access control is most valuable when it supports both physical security and day-to-day governance. We help define who should have access, where, when, and under what conditions.",
      },
      {
        title: "Typical deployment areas",
        body: "This is especially relevant for spaces such as:",
        bullets: [
          "Corporate offices and administration areas",
          "Server rooms, finance areas, and restricted departments",
          "Hotels, resorts, and back-of-house zones",
          "Warehouses, factories, and gate entries",
          "Education and institutional campuses",
        ],
      },
      {
        title: "Core capabilities",
        body:
          "A Tech Aura access environment can combine door controllers, biometric or credential-based access, visitor workflows, elevator access restrictions, interlock logic, fire-alarm considerations, and CCTV-linked event review.",
        bullets: [
          "Identity-based access verification",
          "Restricted zone and floor-level access",
          "Visitor and contractor management",
          "Multi-site centralized administration",
          "Emergency and surveillance integration planning",
          "Structured event logging and audit trail",
        ],
      },
      {
        title: "Why Tech Aura",
        body:
          "We treat access control as an operating policy and site-design challenge, not just a hardware install. That helps ensure the final system is practical for users and meaningful for management.",
      },
    ],
    faqs: [
      {
        question: "Can access control integrate with CCTV?",
        answer: "Yes. Event-linked surveillance visibility is one of the strongest combined use cases.",
      },
      {
        question: "Can access be managed across multiple buildings?",
        answer: "Yes. Multi-site administration is a common requirement and can be planned into the solution.",
      },
      {
        question: "Is visitor management part of the solution?",
        answer: "It can be, depending on the site's operating model and security expectations.",
      },
    ],
  },
  {
    slug: "video-surveillance",
    title: "CCTV and Video Surveillance",
    shortTitle: "Video Surveillance",
    category: "solution",
    headline: "From recording incidents to preventing them.",
    summary:
      "Tech Aura helps organizations shift from passive CCTV recording to smarter surveillance environments with centralized visibility, analytics-ready workflows, and stronger response capability.",
    tags: ["Remote viewing", "Centralized monitoring", "Perimeter control", "Analytics"],
    cta: "Request Surveillance Review",
    image: "/graphics/video-surveillance-ecosystem.svg",
    seoTitle: "CCTV Solutions Fiji and Micronesia | Tech Aura",
    metaDescription:
      "Smart CCTV and video surveillance solutions for Fiji and Micronesian organizations with centralized monitoring, remote viewing, perimeter security, and command-center-ready architecture.",
    sections: [
      {
        title: "Smarter surveillance outcomes",
        body:
          "Modern surveillance should improve response, reduce blind spots, support investigations, and help teams monitor multiple locations with more confidence.",
      },
      {
        title: "Where surveillance adds value",
        body: "Organizations typically use surveillance to strengthen:",
        bullets: [
          "Entry and perimeter security",
          "Retail and branch visibility",
          "Remote site monitoring",
          "Incident reconstruction and review",
          "Operational oversight in active environments",
        ],
      },
      {
        title: "Solution architecture",
        body:
          "We plan camera placement, NVR and VMS structure, storage logic, monitoring workflows, alerting patterns, and integration opportunities with access environments where appropriate.",
        bullets: [
          "Camera, NVR, and VMS architecture",
          "Centralized multi-site monitoring",
          "Remote live and recorded access",
          "Perimeter-oriented deployment thinking",
          "Optional analytics-ready environment design",
        ],
      },
      {
        title: "Operational view",
        body:
          "The strongest surveillance environments support both security teams and management visibility. That means not just collecting footage, but shaping how it gets used.",
      },
    ],
    faqs: [
      {
        question: "Can users monitor multiple sites from one place?",
        answer: "Yes. Centralized monitoring is one of the main design goals for larger environments.",
      },
      {
        question: "Can surveillance integrate with access control?",
        answer: "Yes. Linking access events with video review improves incident visibility and auditability.",
      },
      {
        question: "Can this support perimeter-focused environments?",
        answer: "Yes. Perimeter and entry-focused coverage is a common planning requirement.",
      },
    ],
  },
  {
    slug: "pbx-solutions",
    title: "PBX and IP Telephony",
    shortTitle: "PBX Solutions",
    category: "solution",
    headline: "Modern business communication for connected teams.",
    summary:
      "Tech Aura helps organizations modernize internal and customer-facing communication with PBX and IP telephony environments designed for branch coordination, call handling, and service visibility.",
    tags: ["IVR", "Call routing", "Mobile extension", "Branch communication"],
    cta: "Review Communication Setup",
    image: "/graphics/pbx-communication-flow.svg",
    seoTitle: "PBX System Fiji and Micronesia | Tech Aura",
    metaDescription:
      "PBX and IP telephony solutions for Fiji and Micronesian organizations with IVR, call routing, mobile extensions, analytics, and multi-branch communication.",
    sections: [
      {
        title: "Communication that supports service quality",
        body:
          "Legacy phone systems often hide missed calls, weak routing, and fragmented branch communication. We help shape a more connected and manageable communication layer.",
      },
      {
        title: "Strong fit environments",
        body: "PBX modernization is especially relevant for:",
        bullets: [
          "Hotels and resorts",
          "Multi-branch offices",
          "Support and service teams",
          "Customer-facing businesses",
          "Operations that need structured call handling",
        ],
      },
      {
        title: "Core capabilities",
        body:
          "A Tech Aura PBX environment can support on-premise or hybrid deployment models, IVR, SIP-based calling, branch connectivity, call recording, analytics, and mobile extension scenarios.",
        bullets: [
          "IVR and department routing",
          "Hybrid or on-premise PBX planning",
          "Call recording and service review",
          "Mobile extension support",
          "Multi-branch communication visibility",
        ],
      },
      {
        title: "Implementation mindset",
        body:
          "We focus on how calls flow through the business, not only on the telephony feature list. That creates a more useful communication design for operations and customer experience.",
      },
    ],
    faqs: [
      {
        question: "Can staff use mobile devices as extensions?",
        answer: "Yes. Mobile extension workflows can be planned where appropriate.",
      },
      {
        question: "Can this support branch connectivity?",
        answer: "Yes. Multi-branch communication is one of the core use cases for PBX modernization.",
      },
      {
        question: "Is IVR part of the design?",
        answer: "Yes. IVR can be included where structured routing improves customer handling.",
      },
    ],
  },
  {
    slug: "process-automation",
    title: "Process Automation",
    shortTitle: "Process Automation",
    category: "solution",
    headline: "Turn manual approvals into measurable digital workflows.",
    summary:
      "Tech Aura helps organizations in Fiji and across Micronesian markets digitize internal processes so teams spend less time chasing approvals and more time moving work forward.",
    tags: ["Approvals", "Paperless workflows", "ERP integration", "Dashboards"],
    cta: "Discuss Workflow Automation",
    image: "/graphics/process-automation-board.svg",
    seoTitle: "Process Automation Fiji and Micronesia | Tech Aura",
    metaDescription:
      "Workflow automation solutions for Fiji and Micronesian organizations with digital approvals, paperless operations, dashboarding, HR workflows, and integration-ready design.",
    sections: [
      {
        title: "Manual processes create hidden costs",
        body:
          "Paper forms, spreadsheet follow-ups, and email-based approvals slow down decisions, reduce visibility, and weaken accountability. We help replace them with structured digital workflow logic.",
      },
      {
        title: "Common automation use cases",
        body: "Organizations often begin with workflows such as:",
        bullets: [
          "Leave and HR approvals",
          "Procurement and purchase requests",
          "Inventory and store movements",
          "Internal service or maintenance requests",
          "Exception approvals and escalation chains",
        ],
      },
      {
        title: "Automation building blocks",
        body:
          "A Tech Aura workflow environment can include approval matrices, user roles, digital forms, dashboards, status tracking, and integration planning for ERP, HRMS, finance, or inventory systems.",
        bullets: [
          "Digital approvals and audit trail",
          "Paperless operational workflows",
          "Dashboard visibility and turnaround tracking",
          "API and system integration planning",
          "Custom workflow logic by department or role",
        ],
      },
      {
        title: "Transformation value",
        body:
          "Automation creates better governance, fewer delays, and stronger management visibility. It also helps teams scale internal control without scaling paperwork.",
      },
    ],
    faqs: [
      {
        question: "Do we need a full ERP to start automating workflows?",
        answer: "No. Many organizations start with targeted digital approvals or department-level workflows.",
      },
      {
        question: "Can workflow automation connect with existing systems?",
        answer: "Yes. Integration planning can be included based on your current environment and priorities.",
      },
      {
        question: "Can workflows be tailored by department?",
        answer: "Yes. Approval logic, roles, and routing can be structured around business needs.",
      },
    ],
  },
] as const;

export const servicePages: DetailPage[] = [
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    category: "service",
    headline: "Professional websites built for credibility, conversion, and long-term growth.",
    summary:
      "Tech Aura develops business websites for Fiji-first and Micronesia-ready organizations that need stronger digital presence, trust signals, and lead generation.",
    tags: ["Corporate websites", "Responsive design", "SEO-ready structure"],
    cta: "Plan Website Project",
    image: "/graphics/service-web-platform.svg",
    seoTitle: "Website Development Fiji and Micronesia | Tech Aura",
    metaDescription:
      "Website development services for Fiji and Micronesian businesses with conversion-focused structure, responsive design, and SEO-aware implementation.",
    sections: [
      {
        title: "What we build",
        body:
          "We build corporate websites, service-focused websites, landing pages, and content-led digital experiences designed to support trust, clarity, and enquiry flow.",
      },
      {
        title: "Business outcomes",
        body: "A well-structured website helps organizations improve:",
        bullets: [
          "Credibility with corporate and institutional buyers",
          "Lead capture and enquiry quality",
          "Service clarity across multiple offerings",
          "Search visibility and content discoverability",
        ],
      },
      {
        title: "Delivery approach",
        body:
          "Our approach combines UX structure, business messaging, SEO-aware page planning, responsive layout, and implementation-ready content rather than just surface design.",
      },
    ],
    faqs: [
      {
        question: "Can you build WordPress-based websites?",
        answer: "Yes. WordPress can be used where it suits the content and management model.",
      },
      {
        question: "Can the site be built for multiple markets?",
        answer: "Yes. Messaging and structure can support Fiji first while remaining relevant to the wider Micronesian market.",
      },
    ],
  },
  {
    slug: "custom-applications",
    title: "Custom Applications",
    shortTitle: "Custom Applications",
    category: "service",
    headline: "Applications built around your process, not the other way around.",
    summary:
      "Tech Aura develops business applications for organizations that need workflow fit, clearer control, and better reporting than off-the-shelf tools can provide.",
    tags: ["Workflow apps", "Dashboards", "Role-based portals"],
    cta: "Discuss Application Scope",
    image: "/graphics/service-custom-apps.svg",
    seoTitle: "Custom Application Development Fiji and Micronesia | Tech Aura",
    metaDescription:
      "Custom application development for Fiji and Micronesian organizations with workflow-driven design, dashboards, internal systems, and integration-ready logic.",
    sections: [
      {
        title: "What this covers",
        body:
          "Custom applications can support internal operations, approvals, management dashboards, service workflows, portals, and specialized business processes that need a closer fit.",
      },
      {
        title: "Best use cases",
        body: "Organizations often choose custom applications when they need:",
        bullets: [
          "More control than generic SaaS tools provide",
          "Role-based user access and custom logic",
          "A dashboard view of operational processes",
          "Integration with existing HR, ERP, or inventory environments",
        ],
      },
      {
        title: "How we approach it",
        body:
          "We start with the workflow, approvals, exceptions, reporting, and users involved before shaping the application structure and delivery plan.",
      },
    ],
    faqs: [
      {
        question: "Can custom apps integrate with existing systems?",
        answer: "Yes. Integration readiness is usually part of the planning process.",
      },
      {
        question: "Can this support internal-only systems?",
        answer: "Yes. Many custom applications are built for internal teams, departments, or management use.",
      },
    ],
  },
  {
    slug: "mobile-applications",
    title: "Mobile Applications",
    shortTitle: "Mobile Applications",
    category: "service",
    headline: "Mobile experiences for teams, field users, and business processes on the move.",
    summary:
      "Tech Aura designs mobile applications that extend operational workflows, approvals, service tasks, and user access beyond the desktop.",
    tags: ["Field mobility", "Approvals", "Connected workflows"],
    cta: "Plan Mobile Workflow",
    image: "/graphics/service-mobile-workflows.svg",
    seoTitle: "Mobile App Development Fiji and Micronesia | Tech Aura",
    metaDescription:
      "Mobile application development for Fiji and Micronesian organizations with field workflows, approvals, user access, and connected business logic.",
    sections: [
      {
        title: "Where mobile adds value",
        body:
          "Mobile apps are especially useful where operations involve field teams, branch networks, supervisors, mobile approvals, service delivery, or distributed users.",
      },
      {
        title: "Typical capabilities",
        body: "Mobile experiences can support:",
        bullets: [
          "Attendance and location-aware workflows",
          "Approvals and exception handling",
          "Service tickets, visits, and field tasks",
          "Management dashboards and alerts",
        ],
      },
      {
        title: "Design mindset",
        body:
          "We focus on practical user journeys, strong role logic, and connection back to business workflows so mobile access improves execution rather than fragmenting it.",
      },
    ],
    faqs: [
      {
        question: "Can mobile apps work with existing web systems?",
        answer: "Yes. Mobile workflows can be planned as part of a wider connected environment.",
      },
      {
        question: "Is this only for customer-facing apps?",
        answer: "No. Many of the strongest use cases are internal or workforce-focused.",
      },
    ],
  },
  {
    slug: "dynamix-pos",
    title: "Dynamix POS",
    shortTitle: "Dynamix POS",
    category: "service",
    headline: "Structured POS for Fiji retail and hospitality operations.",
    summary:
      "Tech Aura positions Dynamix POS for retailers, restaurants, and multi-branch businesses that need visibility into sales, inventory, control, and reporting.",
    tags: ["Retail POS", "Restaurant POS", "Inventory", "Multi-branch reporting"],
    cta: "Request POS Demo",
    image: "/graphics/service-dynamix-pos.svg",
    seoTitle: "POS System Fiji and Micronesia | Dynamix POS by Tech Aura",
    metaDescription:
      "Dynamix POS for Fiji and Micronesian businesses with inventory visibility, branch reporting, user control, and compliance-readiness support.",
    sections: [
      {
        title: "Business fit",
        body:
          "Dynamix POS is well suited for businesses that need better transaction control, stock visibility, branch oversight, and management reporting than basic billing tools can offer.",
      },
      {
        title: "Use cases",
        body: "The platform is positioned for:",
        bullets: [
          "Retail point of sale",
          "Restaurant and service billing",
          "Multi-branch operations",
          "Inventory-driven reporting and analysis",
        ],
      },
      {
        title: "Positioning note",
        body:
          "We position the solution as designed to support compliance readiness and better operational control, without making unsupported certification claims.",
      },
    ],
    faqs: [
      {
        question: "Can the platform support multi-branch operations?",
        answer: "Yes. Branch-level reporting and visibility are part of the intended use case.",
      },
      {
        question: "Is this suitable for restaurants as well as retail?",
        answer: "Yes. Both retail and restaurant-style operating models can be supported.",
      },
    ],
  },
  {
    slug: "fuzionhr-hrms",
    title: "FuzionHR HRMS",
    shortTitle: "FuzionHR HRMS",
    category: "service",
    headline: "A modern HRMS for structured, data-driven people operations.",
    summary:
      "Tech Aura positions FuzionHR as a connected HR platform for employee records, attendance, payroll-related workflows, self-service, approvals, and management visibility.",
    tags: ["Core HR", "Attendance", "Employee self-service", "Analytics"],
    cta: "Request HRMS Walkthrough",
    image: "/graphics/service-fuzionhr.svg",
    seoTitle: "HRMS Software Fiji and Micronesia | FuzionHR by Tech Aura",
    metaDescription:
      "FuzionHR HRMS for Fiji and Micronesian organizations with core HR, attendance, employee self-service, approvals, analytics, and payroll-related workflows.",
    sections: [
      {
        title: "What it supports",
        body:
          "FuzionHR can help organizations improve how they manage employee records, workforce visibility, approvals, attendance-linked processes, self-service, and reporting.",
      },
      {
        title: "Platform scope",
        body: "A modern HRMS environment may include:",
        bullets: [
          "Core HR data and records",
          "Attendance and payroll-related workflows",
          "Employee self-service and mobile access",
          "Approvals, performance, and analytics",
        ],
      },
      {
        title: "Why it matters",
        body:
          "A stronger HRMS environment creates cleaner data, better people visibility, faster approvals, and more informed workforce decision-making.",
      },
    ],
    faqs: [
      {
        question: "Can this connect with attendance systems?",
        answer: "Yes. Attendance-linked workflows are one of the most practical HRMS integration areas.",
      },
      {
        question: "Does this support employee self-service?",
        answer: "Yes. Self-service is an important part of the platform positioning.",
      },
    ],
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    shortTitle: "Cyber Security",
    category: "service",
    headline: "Cybersecurity designed to protect continuity, trust, and control.",
    summary:
      "Tech Aura helps organizations strengthen security posture with practical layered protection, review services, awareness support, and managed operational security thinking.",
    tags: ["Firewall", "Endpoint protection", "Backup", "Security review"],
    cta: "Request Security Review",
    image: "/graphics/service-cyber-security.svg",
    seoTitle: "Cyber Security Services Fiji and Micronesia | Tech Aura",
    metaDescription:
      "Cyber security services for Fiji and Micronesian organizations with firewall strategy, endpoint security, backup readiness, vulnerability review, and managed support.",
    sections: [
      {
        title: "Protection with business continuity in mind",
        body:
          "Security is not only about blocking threats. It is also about maintaining continuity, safeguarding access, protecting communication, and strengthening operational resilience.",
      },
      {
        title: "Service coverage",
        body: "Our cybersecurity support can include:",
        bullets: [
          "Firewall strategy and network protection",
          "Endpoint and email security layers",
          "Backup and disaster recovery readiness",
          "Vulnerability review and practical remediation guidance",
          "Security awareness and managed security support",
        ],
      },
      {
        title: "Why buyers engage Tech Aura",
        body:
          "We position cyber security as a management and operational control issue, not only a technical checklist. That makes the guidance more practical and decision-useful.",
      },
    ],
    faqs: [
      {
        question: "Can cyber security be combined with broader IT review?",
        answer: "Yes. Security assessment is often most useful when reviewed alongside infrastructure and backup posture.",
      },
      {
        question: "Do you offer managed support as well as one-off review?",
        answer: "Yes. Depending on need, we can support either review-led or ongoing security engagement models.",
      },
    ],
  },
] as const;

export function findSolution(slug: string) {
  return solutionPages.find((page) => page.slug === slug);
}

export function findService(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}
