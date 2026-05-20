export const navigationItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Platforms", href: "/#platforms" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/#industries" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Contact", href: "/#contact" },
] as const;

export const heroProofCards = [
  "Matrix-led workforce security ecosystem",
  "ERP-aware workflows, approvals, and reporting",
  "Fiji-first rollout, integration, and support",
] as const;

export const trustBadges = [
  "ICT Company in Fiji",
  "Matrix-Ready Solutions",
  "Process Automation and Custom Apps",
  "Cyber Security and Managed ICT",
  "Enterprise and Government Ready",
] as const;

export const coreValues = ["Innovation", "Integrity", "Reliability", "Customer Success"] as const;

export const businessChallenges = [
  "Manual attendance, approvals, and reporting create avoidable delays.",
  "Disconnected systems make it harder to control sites, teams, and data.",
  "Legacy communication and surveillance setups limit visibility and response.",
  "Growing businesses need stronger digital channels, applications, and automation.",
] as const;

export const solutionPillars = [
  {
    title: "Time and Attendance",
    summary:
      "Biometric, face-based, mobile, and shift-aware attendance environments with stronger payroll readiness and multi-site visibility.",
    bullets: [
      "Biometric and face recognition capture",
      "Mobile attendance and field visibility",
      "Leave, overtime, and shift rules",
      "HRMS and payroll-ready reporting",
    ],
  },
  {
    title: "Access Control",
    summary:
      "Role-based access environments for doors, restricted spaces, visitors, and multi-site facilities with stronger auditability.",
    bullets: [
      "Door and zone access governance",
      "Visitor and contractor movement control",
      "Elevator and restricted area logic",
      "Centralized monitoring and audit trail",
    ],
  },
  {
    title: "Video Surveillance",
    summary:
      "Smarter surveillance environments designed for centralized monitoring, proactive alerting, perimeter control, and event review.",
    bullets: [
      "Camera, NVR, and VMS architecture",
      "Remote visibility and command center readiness",
      "Access-control-linked event review",
      "Analytics-driven monitoring use cases",
    ],
  },
  {
    title: "PBX and Unified Communication",
    summary:
      "Modern business communication for offices, hotels, service teams, and multi-branch operations that need better routing and call visibility.",
    bullets: [
      "On-premise and hybrid PBX",
      "IVR, routing, and call recording",
      "Mobile extensions and branch connectivity",
      "Call analytics and service oversight",
    ],
  },
  {
    title: "Process Automation",
    summary:
      "Structured digital workflows for approvals, procurement, HR, inventory, and internal requests that reduce manual follow-up.",
    bullets: [
      "Approval matrices and digital routing",
      "Paperless HR and procurement flows",
      "Dashboarding and status visibility",
      "Integration-ready workflow design",
    ],
  },
] as const;

export const matrixSolutions = [
  {
    title: "Workforce Control",
    description:
      "Attendance, shift logic, employee self-service, mobile capture, and site-level visibility designed for real operating environments.",
  },
  {
    title: "Entry and Movement Security",
    description:
      "Door controllers, readers, visitor movement control, and restricted-zone governance for secure daily operations.",
  },
  {
    title: "Centralized Surveillance",
    description:
      "Video monitoring layers that connect cameras, storage, alerts, and incident review into one clearer operating picture.",
  },
  {
    title: "Connected Communication",
    description:
      "PBX and communication environments that improve routing, responsiveness, and branch coordination.",
  },
] as const;

export const matrixOutcomes = [
  "Accurate attendance and stronger payroll readiness",
  "Clearer access governance across departments and sites",
  "Better monitoring, alerting, and event review",
  "Improved communication for service-heavy teams",
  "Scalable deployment options for growing organizations",
  "Structured reporting for management and operations",
] as const;

export const matrixArchitecture = [
  {
    title: "Capture Layer",
    detail: "Biometric readers, face terminals, mobile attendance, and entry credentials",
  },
  {
    title: "Control Layer",
    detail: "Door logic, shift policies, access rules, IVR routing, and workflow approvals",
  },
  {
    title: "Monitoring Layer",
    detail: "Dashboards, alerts, centralized views, command-center-style oversight",
  },
  {
    title: "Integration Layer",
    detail: "HRMS, payroll, reports, ERP-connected workflows, and management analytics",
  },
] as const;

export const operationsModules = [
  {
    title: "Mobile Attendance and Field Visibility",
    text: "Support mobile teams, supervisors, and remote locations with stronger daily attendance capture and exception tracking.",
  },
  {
    title: "Employee Self-Service and Approvals",
    text: "Digitize leave requests, attendance review, approvals, and employee-side visibility without relying on manual follow-up.",
  },
  {
    title: "Visitor, Gate Pass, and Site Movement Workflows",
    text: "Replace paper-based visitor and movement controls with cleaner digital routing and traceability.",
  },
  {
    title: "Approval Matrix and Workflow Automation",
    text: "Map approval hierarchies into structured digital workflows for HR, procurement, service requests, and internal governance.",
  },
  {
    title: "Dashboards and Operational Reporting",
    text: "Provide managers with faster access to current status, patterns, approvals, exceptions, and multi-site insights.",
  },
  {
    title: "Integration-Ready Custom Applications",
    text: "Develop business apps and portals that align with your existing HR, ERP, finance, and operational environments.",
  },
] as const;

export const platformCards = [
  {
    title: "Dynamix POS",
    summary:
      "A structured POS environment for Fiji retailers, restaurants, and multi-branch businesses that need stronger transaction control, inventory visibility, and reporting.",
    bullets: [
      "Retail and restaurant workflows",
      "Multi-branch inventory and reporting",
      "Role-based user access and oversight",
      "Designed to support compliance readiness",
    ],
    eyebrow: "Retail Platform",
  },
  {
    title: "FuzionHR HRMS",
    summary:
      "A modern HRMS experience for core HR, payroll-related workflows, attendance, approvals, employee self-service, and analytics dashboards.",
    bullets: [
      "Core HR and employee records",
      "Attendance, payroll, and approvals",
      "Employee self-service and mobile access",
      "Performance, compliance support, and analytics",
    ],
    eyebrow: "People Platform",
  },
] as const;

export const services = [
  {
    title: "Website Development",
    description:
      "Corporate websites and lead-generation experiences built for credibility, responsive performance, and search visibility.",
    features: [
      "Corporate website strategy",
      "Responsive page design",
      "SEO-aware structure",
      "Content-led conversion flows",
      "WordPress and custom builds",
    ],
    cta: "Plan Website Build",
    icon: "globe",
  },
  {
    title: "Custom Applications",
    description:
      "Business applications, dashboards, and operational portals designed around your process rather than generic software limitations.",
    features: [
      "Workflow-driven development",
      "Role-based portals",
      "Reporting and dashboards",
      "ERP and API integration support",
      "Internal process digitization",
    ],
    cta: "Discuss Application Scope",
    icon: "code",
  },
  {
    title: "Mobile Applications",
    description:
      "Mobile-first business apps for field teams, employee workflows, service tasks, customer engagement, and management visibility.",
    features: [
      "Field mobility and approvals",
      "Employee and supervisor access",
      "Device-friendly workflow execution",
      "Real-time updates and notifications",
      "Connected business logic",
    ],
    cta: "Design Mobile Workflow",
    icon: "code",
  },
  {
    title: "SEO and Digital Marketing",
    description:
      "Search visibility, landing pages, campaign support, and digital positioning designed to turn web presence into enquiry flow.",
    features: [
      "SEO foundations and content",
      "Landing page optimization",
      "Brand-aligned campaign assets",
      "Conversion-focused messaging",
      "Performance and visibility tracking",
    ],
    cta: "Grow Digital Visibility",
    icon: "megaphone",
  },
  {
    title: "IT Audit and Cyber Security",
    description:
      "Practical assessment and protection services across infrastructure, access, backup, endpoint, firewall, and operational risk layers.",
    features: [
      "Infrastructure and posture review",
      "Firewall and endpoint protection",
      "Backup and recovery readiness",
      "Risk-rated findings and action plan",
      "Awareness and managed security support",
    ],
    cta: "Review Security Posture",
    icon: "shield",
  },
  {
    title: "Managed ICT and Support",
    description:
      "Reliable operational support for networks, cloud, email, user systems, communications, and ongoing service continuity.",
    features: [
      "Network and user support",
      "Cloud and email administration",
      "Ongoing monitoring and maintenance",
      "Infrastructure coordination",
      "Long-term support partnership",
    ],
    cta: "Plan Support Model",
    icon: "network",
  },
] as const;

export const techCategories = [
  {
    title: "Applications",
    items: ["Custom software", "Web portals", "Workflow apps"],
  },
  {
    title: "Digital Platforms",
    items: ["WordPress", "HRMS", "POS", "Mobile experiences"],
  },
  {
    title: "Infrastructure",
    items: ["Networks", "PBX", "Surveillance", "Access control"],
  },
  {
    title: "Security",
    items: ["Firewall", "Endpoint", "Backup", "Email security"],
  },
  {
    title: "Integration",
    items: ["API workflows", "ERP connectivity", "Reporting dashboards"],
  },
  {
    title: "Support",
    items: ["Managed ICT", "Monitoring", "Rollout support", "Training"],
  },
] as const;

export const whyChooseUs = [
  "Tech Aura starts with business understanding, not just product selection.",
  "Matrix-led solutions are positioned around implementation and support, not box-moving.",
  "Our delivery model combines security systems, software, automation, and managed ICT under one partner.",
  "We design with Fiji operating realities, branch structures, and user adoption in mind.",
  "We focus on visibility, control, and measurable operational improvement.",
  "We build for long-term maintainability and future integration, not one-off deployment only.",
] as const;

export const industries = [
  "Government",
  "Banking and BFSI",
  "Education",
  "Hotels and Resorts",
  "Retail",
  "Manufacturing",
  "Warehousing and Logistics",
  "Professional Services and SMEs",
] as const;

export const processSteps = [
  {
    title: "Discover and Prioritize",
    description:
      "We assess the current environment, operating pain points, site structure, reporting needs, and business outcomes that matter most.",
  },
  {
    title: "Architect the Right Fit",
    description:
      "We shape the solution environment, modules, workflows, devices, and integration approach around your requirements and growth path.",
  },
  {
    title: "Roll Out with Control",
    description:
      "Deployment is coordinated with policies, stakeholder alignment, testing, training, and site realities in mind.",
  },
  {
    title: "Connect Data and Workflows",
    description:
      "Where needed, we align reporting, approvals, HRMS, payroll, communication, and operational systems to reduce fragmentation.",
  },
  {
    title: "Support and Improve",
    description:
      "After go-live, we help stabilize usage, improve visibility, and plan future enhancements with a long-term support mindset.",
  },
] as const;

export const leaders = [
  {
    name: "Anal Prasad",
    role: "Co-Founder and CTO",
    bio: "Anal Prasad leads the technical direction of Tech Aura across networking, cybersecurity, IT infrastructure, and solution architecture. He helps clients design secure, resilient environments that connect security systems, ICT foundations, and long-term operational reliability.",
  },
  {
    name: "Jatin Shah",
    role: "Co-Founder and CEO",
    bio: "Jatin Shah brings 15+ years of leadership across HR, business operations, ICT, ERP and HRMS implementation, payroll automation, access control, workforce systems, and digital transformation. His experience across India and Fiji helps Tech Aura align technology decisions with management priorities, compliance needs, and day-to-day business realities.",
  },
] as const;

export const footerServices = [
  "Time and Attendance",
  "Access Control",
  "Video Surveillance",
  "PBX Solutions",
  "Process Automation",
  "Custom Applications",
  "Dynamix POS",
  "FuzionHR HRMS",
] as const;

export const contactDetails = {
  phone: "+679 7017033",
  email: "info@techaura.io",
  website: "www.techaura.io",
  location: "Fiji and the Pacific",
} as const;

export const serviceOptions = [
  "Time and Attendance",
  "Access Control",
  "Video Surveillance",
  "PBX Solutions",
  "Process Automation",
  "Dynamix POS",
  "FuzionHR HRMS",
  "Website Development",
  "Custom Applications",
  "Mobile Applications",
  "Cyber Security",
  "Managed ICT",
  "Other",
] as const;
