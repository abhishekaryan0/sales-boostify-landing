export type ModalIntent =
  | "trial"
  | "demo"
  | "login"
  | "contact-sales"
  | null;

export interface NavSubItem {
  title: string;
  description: string;
  href: string;
  badge?: string;
  iconName: string;
  accent: "blue" | "purple" | "cyan" | "navy";
}

export interface MegaMenuColumn {
  heading: string;
  items: NavSubItem[];
}

export const PRODUCTS_MEGA_MENU: MegaMenuColumn[] = [
  {
    heading: "Core Revenue & Automation",
    items: [
      {
        title: "SalesBoostify CRM",
        description: "Lead capture, pipelines & customer profiles",
        href: "#products",
        iconName: "Users",
        accent: "blue",
      },
      {
        title: "SalesBoostify Inbox",
        description: "Unified omnichannel customer messaging",
        href: "#products",
        iconName: "Inbox",
        accent: "cyan",
      },
      {
        title: "SalesBoostify Bulk SMS",
        description: "High-throughput SMS & link tracking",
        href: "#products",
        iconName: "MessageSquareText",
        accent: "purple",
      },
      {
        title: "SalesBoostify Sales Automation",
        description: "Visual triggers, routing & follow-up flows",
        href: "#products",
        iconName: "Workflow",
        accent: "blue",
      },
    ],
  },
  {
    heading: "AI Voice & Call Center",
    items: [
      {
        title: "SalesBoostify Web Dialer",
        description: "One-click browser calling inside CRM",
        href: "#products",
        iconName: "PhoneCall",
        accent: "cyan",
      },
      {
        title: "SalesBoostify Mobile Dialer",
        description: "On-the-go outbound & inbound sales calling",
        href: "#products",
        iconName: "Smartphone",
        accent: "blue",
      },
      {
        title: "SalesBoostify AI Calling",
        description: "Autonomous voice agents for qualification",
        href: "#products",
        badge: "AI",
        iconName: "Bot",
        accent: "purple",
      },
      {
        title: "SalesBoostify Predictive Dialer",
        description: "Intelligent pacing for outbound call teams",
        href: "#products",
        iconName: "Headset",
        accent: "navy",
      },
    ],
  },
  {
    heading: "Intelligence & Operations",
    items: [
      {
        title: "SalesBoostify RCS",
        description: "Interactive branded rich business messaging",
        href: "#products",
        iconName: "Sparkles",
        accent: "cyan",
      },
      {
        title: "SalesBoostify AI QA",
        description: "Automated call & chat quality scoring",
        href: "#products",
        badge: "AI",
        iconName: "ShieldCheck",
        accent: "purple",
      },
      {
        title: "SalesBoostify Workforce",
        description: "Attendance, shifts, leave & payroll overview",
        href: "#workforce",
        iconName: "UserCheck",
        accent: "blue",
      },
      {
        title: "SalesBoostify Analytics",
        description: "Real-time revenue, agent & channel insights",
        href: "#analytics",
        iconName: "BarChart3",
        accent: "navy",
      },
    ],
  },
];

export const SOLUTIONS_MEGA_MENU: MegaMenuColumn[] = [
  {
    heading: "By Industry",
    items: [
      {
        title: "E-commerce & Retail",
        description: "Recover carts & automate order updates",
        href: "#solutions",
        iconName: "ShoppingBag",
        accent: "blue",
      },
      {
        title: "Real Estate",
        description: "Qualify buyer inquiries & book site visits",
        href: "#solutions",
        iconName: "Building2",
        accent: "purple",
      },
      {
        title: "Financial Services & Insurance",
        description: "Compliant outreach & policy renewals",
        href: "#solutions",
        iconName: "Landmark",
        accent: "navy",
      },
      {
        title: "BPO & Call Centers",
        description: "Predictive dialing, AI QA & shift tracking",
        href: "#solutions",
        iconName: "Headset",
        accent: "cyan",
      },
    ],
  },
  {
    heading: "By Team Function",
    items: [
      {
        title: "Sales & SDR Teams",
        description: "Faster lead response & pipeline velocity",
        href: "#crm-highlight",
        iconName: "TrendingUp",
        accent: "blue",
      },
      {
        title: "Customer Support",
        description: "Multilingual unified inbox & SLA routing",
        href: "#multilingual",
        iconName: "MessageCircle",
        accent: "cyan",
      },
      {
        title: "Operations & HR",
        description: "Attendance, breaks, leaves & performance",
        href: "#workforce",
        iconName: "Users",
        accent: "purple",
      },
      {
        title: "Marketing & Growth",
        description: "SMS attribution & click-to-lead automation",
        href: "#sms-highlight",
        iconName: "Megaphone",
        accent: "blue",
      },
    ],
  },
];

export const CHANNELS_MEGA_MENU: MegaMenuColumn[] = [
  {
    heading: "Messaging Channels",
    items: [
      {
        title: "WhatsApp Business",
        description: "Verified templates, media & two-way chat",
        href: "#omnichannel",
        iconName: "MessageCircle",
        accent: "cyan",
      },
      {
        title: "Bulk SMS & Shortlinks",
        description: "Campaigns with click-to-CRM attribution",
        href: "#sms-highlight",
        iconName: "MessageSquareText",
        accent: "blue",
      },
      {
        title: "RCS Business Messaging",
        description: "Rich carousels, buttons & verified sender",
        href: "#products",
        iconName: "Sparkles",
        accent: "purple",
      },
      {
        title: "Website Live Chat",
        description: "Capture high-intent visitors in real time",
        href: "#omnichannel",
        iconName: "Globe",
        accent: "navy",
      },
    ],
  },
  {
    heading: "Social, Email & Voice",
    items: [
      {
        title: "Instagram & Messenger",
        description: "DM automation & comment-to-inbox capture",
        href: "#omnichannel",
        iconName: "Share2",
        accent: "purple",
      },
      {
        title: "Telegram & Email",
        description: "Threaded customer support in one workspace",
        href: "#omnichannel",
        iconName: "Mail",
        accent: "blue",
      },
      {
        title: "Web & Mobile Dialer",
        description: "VoIP & SIM-synced calling with recordings",
        href: "#calling-highlight",
        iconName: "PhoneCall",
        accent: "cyan",
      },
      {
        title: "AI Voice Agents",
        description: "24/7 outbound & inbound voice qualification",
        href: "#calling-highlight",
        iconName: "Bot",
        accent: "purple",
      },
    ],
  },
];

export interface ProductItem {
  id: string;
  name: string;
  shortName: string;
  description: string;
  iconName: string;
  accent: "blue" | "purple" | "cyan" | "navy";
  targetSection: string;
  previewType:
    | "crm"
    | "inbox"
    | "sms"
    | "automation"
    | "web-dialer"
    | "mobile-dialer"
    | "ai-calling"
    | "predictive"
    | "rcs"
    | "ai-qa"
    | "workforce"
    | "analytics";
}

export const PRODUCTS_LIST: ProductItem[] = [
  {
    id: "crm",
    name: "SalesBoostify CRM",
    shortName: "CRM",
    description:
      "Capture, score, and organize every lead across custom pipelines with full customer timelines.",
    iconName: "Users",
    accent: "blue",
    targetSection: "#crm-highlight",
    previewType: "crm",
  },
  {
    id: "inbox",
    name: "SalesBoostify Inbox",
    shortName: "Inbox",
    description:
      "Unify WhatsApp, SMS, RCS, social DMs, email, and live chat into one collaborative workspace.",
    iconName: "Inbox",
    accent: "cyan",
    targetSection: "#omnichannel",
    previewType: "inbox",
  },
  {
    id: "bulk-sms",
    name: "SalesBoostify Bulk SMS",
    shortName: "Bulk SMS",
    description:
      "Launch targeted SMS campaigns with smart tracking links that turn clicks into CRM leads.",
    iconName: "MessageSquareText",
    accent: "purple",
    targetSection: "#sms-highlight",
    previewType: "sms",
  },
  {
    id: "automation",
    name: "SalesBoostify Sales Automation",
    shortName: "Automation",
    description:
      "Automate lead routing, follow-up sequences, task creation, and stage transitions without code.",
    iconName: "Workflow",
    accent: "blue",
    targetSection: "#workflow",
    previewType: "automation",
  },
  {
    id: "web-dialer",
    name: "SalesBoostify Web Dialer",
    shortName: "Web Dialer",
    description:
      "Place and receive crystal-clear calls directly from your browser with automatic CRM logging.",
    iconName: "PhoneCall",
    accent: "cyan",
    targetSection: "#calling-highlight",
    previewType: "web-dialer",
  },
  {
    id: "mobile-dialer",
    name: "SalesBoostify Mobile Dialer",
    shortName: "Mobile Dialer",
    description:
      "Empower field and remote reps to call leads on mobile with synced notes and call recordings.",
    iconName: "Smartphone",
    accent: "blue",
    targetSection: "#calling-highlight",
    previewType: "mobile-dialer",
  },
  {
    id: "ai-calling",
    name: "SalesBoostify AI Calling",
    shortName: "AI Calling",
    description:
      "Deploy natural-sounding AI voice agents to qualify leads, confirm appointments, and follow up.",
    iconName: "Bot",
    accent: "purple",
    targetSection: "#calling-highlight",
    previewType: "ai-calling",
  },
  {
    id: "predictive-dialer",
    name: "SalesBoostify Predictive Dialer",
    shortName: "Predictive Dialer",
    description:
      "Maximize agent talk time by automatically dialing lists and connecting live answered calls.",
    iconName: "Headset",
    accent: "navy",
    targetSection: "#calling-highlight",
    previewType: "predictive",
  },
  {
    id: "rcs",
    name: "SalesBoostify RCS",
    shortName: "RCS",
    description:
      "Deliver branded rich messaging with interactive cards, carousels, and verified business badges.",
    iconName: "Sparkles",
    accent: "cyan",
    targetSection: "#omnichannel",
    previewType: "rcs",
  },
  {
    id: "ai-qa",
    name: "SalesBoostify AI QA",
    shortName: "AI QA",
    description:
      "Automatically audit 100% of calls and chats for quality scores, compliance, and coaching tips.",
    iconName: "ShieldCheck",
    accent: "purple",
    targetSection: "#ai-qa",
    previewType: "ai-qa",
  },
  {
    id: "workforce",
    name: "SalesBoostify Workforce",
    shortName: "Workforce",
    description:
      "Manage attendance, check-in/out, breaks, leave requests, salary overviews, and team bonuses.",
    iconName: "UserCheck",
    accent: "blue",
    targetSection: "#workforce",
    previewType: "workforce",
  },
  {
    id: "analytics",
    name: "SalesBoostify Analytics",
    shortName: "Analytics",
    description:
      "Track campaign ROI, pipeline conversion, agent productivity, and workforce metrics in real time.",
    iconName: "BarChart3",
    accent: "navy",
    targetSection: "#analytics",
    previewType: "analytics",
  },
];

export interface WorkflowStep {
  id: number;
  title: string;
  subtitle: string;
  module: string;
  iconName: string;
  metricPreview: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 1,
    title: "Marketing Campaign",
    subtitle: "Audience segmented",
    module: "Campaign Studio",
    iconName: "Megaphone",
    metricPreview: "Segment: Q4 High-Intent",
  },
  {
    id: 2,
    title: "Bulk SMS",
    subtitle: "Personalized dispatch",
    module: "Bulk SMS",
    iconName: "MessageSquareText",
    metricPreview: "Batch: 12,500 sent",
  },
  {
    id: 3,
    title: "Tracking Link",
    subtitle: "Unique attribution URL",
    module: "Link Tracker",
    iconName: "Link2",
    metricPreview: "sb.fy/offer-92x",
  },
  {
    id: 4,
    title: "Customer Click",
    subtitle: "Intent signal captured",
    module: "Event Stream",
    iconName: "MousePointerClick",
    metricPreview: "CTR: 18.4% live",
  },
  {
    id: 5,
    title: "Automatic CRM Lead",
    subtitle: "Profile auto-created",
    module: "SalesBoostify CRM",
    iconName: "UserPlus",
    metricPreview: "Lead #SB-4092 added",
  },
  {
    id: 6,
    title: "Lead Group",
    subtitle: "Auto-tagged & scored",
    module: "Lead Routing",
    iconName: "Layers",
    metricPreview: "Group: Priority Inbound",
  },
  {
    id: 7,
    title: "Call Center Assignment",
    subtitle: "Routed to available rep",
    module: "Queue Engine",
    iconName: "Headset",
    metricPreview: "Assigned: Priya S.",
  },
  {
    id: 8,
    title: "Web / Mobile Dialer",
    subtitle: "Instant outbound call",
    module: "Dialer Suite",
    iconName: "PhoneCall",
    metricPreview: "Connected in 14s",
  },
  {
    id: 9,
    title: "Customer Conversion",
    subtitle: "Deal closed & logged",
    module: "Pipeline",
    iconName: "CheckCircle2",
    metricPreview: "Stage: Closed Won",
  },
  {
    id: 10,
    title: "Sales Analytics",
    subtitle: "ROI & attribution updated",
    module: "Analytics",
    iconName: "BarChart3",
    metricPreview: "Campaign ROI: 4.6x",
  },
];

export interface IndustryItem {
  name: string;
  value: string;
  iconName: string;
  highlight: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    name: "E-commerce",
    value:
      "Recover abandoned carts with automated WhatsApp/SMS nudges and track order support in one inbox.",
    iconName: "ShoppingBag",
    highlight: "Cart recovery & order care",
  },
  {
    name: "Real Estate",
    value:
      "Capture portal inquiries automatically, qualify buyers with AI calling, and assign site visits to agents.",
    iconName: "Building2",
    highlight: "Instant lead qualification",
  },
  {
    name: "Financial Services",
    value:
      "Run compliant outbound campaigns, log every customer call with AI QA, and manage advisor pipelines.",
    iconName: "Landmark",
    highlight: "Audited conversations",
  },
  {
    name: "Education",
    value:
      "Convert student inquiries faster with bulk SMS alerts, counselor dialers, and automated follow-up tasks.",
    iconName: "GraduationCap",
    highlight: "Admissions velocity",
  },
  {
    name: "Healthcare",
    value:
      "Automate appointment reminders via RCS and SMS while routing patient questions in their preferred language.",
    iconName: "HeartPulse",
    highlight: "Patient engagement",
  },
  {
    name: "Travel & Hospitality",
    value:
      "Manage booking inquiries across WhatsApp and web chat, and send real-time itinerary updates.",
    iconName: "Plane",
    highlight: "24/7 booking concierge",
  },
  {
    name: "Marketing Agencies",
    value:
      "Prove campaign ROI with link-click attribution that flows directly into client CRM pipelines.",
    iconName: "Megaphone",
    highlight: "Closed-loop attribution",
  },
  {
    name: "BPO & Call Centers",
    value:
      "Combine predictive dialing, AI quality assurance, and shift attendance tracking in one unified hub.",
    iconName: "Headset",
    highlight: "High-output operations",
  },
  {
    name: "Insurance",
    value:
      "Automate policy renewal reminders, qualify prospects via AI voice, and monitor compliance on every call.",
    iconName: "Shield",
    highlight: "Renewal automation",
  },
  {
    name: "Retail",
    value:
      "Drive footfall and repeat purchases with targeted SMS offers, RCS product cards, and local store routing.",
    iconName: "Store",
    highlight: "Omnichannel loyalty",
  },
];

export const WHY_ITEMS = [
  "Centralized customer data",
  "Faster lead conversion",
  "Automated follow-ups",
  "Better customer engagement",
  "Intelligent calling",
  "Improved employee productivity",
  "AI-powered quality monitoring",
  "Complete business visibility",
];

export interface PricingTier {
  name: string;
  badge?: string;
  price: string;
  period: string;
  description: string;
  ctaLabel: string;
  ctaIntent: ModalIntent;
  highlighted?: boolean;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Starter",
    price: "$49",
    period: "/month (placeholder)",
    description:
      "For small sales teams getting started with unified CRM and omnichannel messaging.",
    ctaLabel: "Start Free Trial",
    ctaIntent: "trial",
    features: [
      "Up to 5 team seats",
      "SalesBoostify CRM & Pipeline",
      "Unified Inbox (WhatsApp, SMS, Web Chat)",
      "Basic Sales Automation workflows",
      "Web Dialer & call logging",
    ],
  },
  {
    name: "Growth",
    badge: "Most Popular",
    price: "$129",
    period: "/month (placeholder)",
    description:
      "For growing revenue teams scaling outbound SMS, calling, and multilingual support.",
    ctaLabel: "Start Free Trial",
    ctaIntent: "trial",
    highlighted: true,
    features: [
      "Up to 20 team seats",
      "Everything in Starter, plus Bulk SMS",
      "Link-click to CRM lead attribution",
      "Mobile Dialer & call recording",
      "Multilingual AI Inbox translation",
      "Workforce attendance & leave tracking",
    ],
  },
  {
    name: "Business",
    price: "$299",
    period: "/month (placeholder)",
    description:
      "For high-velocity sales floors and call centers needing AI calling and AI QA.",
    ctaLabel: "Book a Demo",
    ctaIntent: "demo",
    features: [
      "Up to 50 team seats",
      "AI Calling Voice Agents",
      "Predictive Dialer & queue routing",
      "AI Quality Assurance & coaching",
      "RCS Business Messaging",
      "Advanced Analytics & payroll overview",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "tailored volume",
    description:
      "For large organizations with custom seat counts, dedicated onboarding, and SLA needs.",
    ctaLabel: "Contact Sales",
    ctaIntent: "contact-sales",
    features: [
      "Custom seat & channel capacity",
      "Dedicated solution architect",
      "Custom API & CRM integrations",
      "Role-based access & audit logs",
      "Priority onboarding & team training",
    ],
  },
];

export const PLACEHOLDER_TESTIMONIALS = [
  {
    quote:
      "Replacing four separate tools with SalesBoostify cut our lead response time dramatically. Every SMS click now lands straight in our call queue.",
    author: "Aarav Mehta",
    role: "Head of Inside Sales (Placeholder)",
    company: "Sample Retail Group",
  },
  {
    quote:
      "Our support agents handle Hindi and English customers seamlessly in one inbox, while team leads review AI QA scores without manual spot-checks.",
    author: "Elena Rostova",
    role: "Operations Director (Placeholder)",
    company: "Sample FinServe Co.",
  },
  {
    quote:
      "Having attendance, breaks, and outbound dialer metrics in the same workspace as our CRM gives managers clarity they never had before.",
    author: "Marcus Vance",
    role: "Call Center Manager (Placeholder)",
    company: "Sample BPO Partners",
  },
];

export const TRUST_PILLARS = [
  {
    title: "Role-Based Access",
    description:
      "Granular permissions separate agent, team lead, HR, and executive views across pipelines and payroll.",
    iconName: "KeyRound",
  },
  {
    title: "Secure Authentication",
    description:
      "Session controls, multi-factor readiness, and workspace-level access policies protect team accounts.",
    iconName: "Lock",
  },
  {
    title: "Data Protection",
    description:
      "Customer records, call recordings, and message histories are isolated per workspace with encryption in transit.",
    iconName: "ShieldCheck",
  },
  {
    title: "Activity Logs",
    description:
      "Track lead edits, exports, call disposals, and permission changes with timestamped audit trails.",
    iconName: "FileText",
  },
  {
    title: "Privacy Controls",
    description:
      "Manage opt-out preferences, number masking options, and retention settings from one admin panel.",
    iconName: "EyeOff",
  },
];

export const FAQ_ITEMS = [
  {
    q: "What is SalesBoostify?",
    a: "SalesBoostify is an all-in-one SaaS business growth platform that unifies CRM, omnichannel customer messaging, bulk SMS lead generation, sales automation, AI calling, web/mobile/predictive dialers, AI quality assurance, workforce management, and analytics in a single workspace.",
  },
  {
    q: "Which products are included?",
    a: "The ecosystem includes 12 integrated modules: SalesBoostify CRM, Inbox, Bulk SMS, Sales Automation, Web Dialer, Mobile Dialer, AI Calling, Predictive Dialer, RCS, AI QA, Workforce, and Analytics.",
  },
  {
    q: "How does CRM lead management work?",
    a: "Leads from SMS clicks, web forms, WhatsApp, social DMs, or voice calls are automatically captured into SalesBoostify CRM, grouped by source or intent, scored, and assigned to the right rep or call center queue.",
  },
  {
    q: "How does SMS tracking generate leads?",
    a: "When you send a Bulk SMS campaign with a SalesBoostify tracking link, every customer click is recorded in real time. Clicking the link can automatically create or update a CRM lead, tag the lead group, and trigger an immediate dialer assignment.",
  },
  {
    q: "Does it support WhatsApp and other channels?",
    a: "Yes. SalesBoostify Inbox brings WhatsApp, SMS, RCS, Instagram, Facebook Messenger, Telegram, Email, and Website Live Chat into one unified agent view.",
  },
  {
    q: "Does it support AI calling?",
    a: "Yes. SalesBoostify AI Calling provides AI-powered voice agents for outbound qualification, appointment confirmations, and initial customer outreach, with seamless handoff to human agents when needed.",
  },
  {
    q: "What is predictive dialing?",
    a: "The SalesBoostify Predictive Dialer intelligently paces outbound calls across your campaign list and connects only live answered calls to available call center agents, reducing idle wait time.",
  },
  {
    q: "How does AI quality monitoring work?",
    a: "SalesBoostify AI QA automatically analyzes call transcripts and chat conversations, assigns quality scores, flags potential policy violations, and generates coaching recommendations for team leaders.",
  },
  {
    q: "Can employees manage attendance and leave?",
    a: "Yes. SalesBoostify Workforce includes daily check-in/check-out, break tracking, leave requests and approvals, performance indicators, and salary/bonus overviews.",
  },
  {
    q: "Does SalesBoostify support integrations?",
    a: "Yes. SalesBoostify is designed to connect with your existing web forms, webhooks, payment links, and external business tools so customer data stays synchronized.",
  },
];
