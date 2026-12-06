import type { Service } from "./services";

/**
 * The seven HubSpot CRM services from the "Take Solutions Today Website
 * Content" document, word for word. Sections the document does not define
 * (prices, comparison tables, sample results) are left empty, so the service
 * template hides them.
 */

type Item = { title: string; text: string };
const bullets = (list: string[]): Item[] => list.map((title) => ({ title, text: "" }));

const docFaqs = {
  implementation: { q: "Do you provide complete HubSpot implementation?", a: "Yes. We help configure HubSpot based on your business requirements, including CRM structure, pipelines, properties, workflows, and relevant tools." },
  optimize: { q: "Can you optimize an existing HubSpot account?", a: "Yes. We can review your current setup, identify areas for improvement, and help optimize your CRM structure and processes." },
  migrate: { q: "Can you migrate data from another CRM?", a: "We can assist with supported CRM migrations, including data mapping, record imports, organization, and migration validation." },
  automate: { q: "Can you automate our sales processes?", a: "Yes. We can configure suitable workflows for lead assignment, notifications, follow-ups, task creation, and other repetitive sales activities." },
  ongoing: { q: "Do you provide ongoing HubSpot management?", a: "Yes. We offer ongoing support and management arrangements for businesses that need continued assistance with their HubSpot environment." },
  paid: { q: "Do I need a paid HubSpot subscription?", a: "Not necessarily. Some services can be delivered using free HubSpot tools, while advanced functionality may require specific paid subscriptions. We'll review your requirements before recommending a plan." },
  time: { q: "How long does implementation take?", a: "It depends on the size of your CRM, data requirements, integrations, automation complexity, and the HubSpot products involved. We'll provide an estimated timeline after understanding your project." },
  cost: { q: "How much do your services cost?", a: "Pricing depends on the scope of work, complexity, and ongoing support requirements. Contact us for a customized quotation." },
};

type Doc = {
  slug: string;
  name: string;
  navLabel: string;
  icon: string;
  blurb: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  hero: string[]; // intro paragraphs
  heroCta: string;
  problemsTitle: string;
  problemsText?: string;
  problems: Item[];
  problemsClosing?: string;
  typesTitle: string;
  typesText?: string;
  types: Item[];
  processTitle?: string;
  process?: string[];
  startingTitle?: string;
  starting?: string[];
  packagesTitle?: string;
  packages?: Item[];
  closingTitle: string;
  closingText: string;
  closingCta: string;
  faqs: { q: string; a: string }[];
};

function doc(d: Doc): Service {
  return {
    slug: d.slug,
    group: "hubspot",
    name: d.name,
    navLabel: d.navLabel,
    icon: d.icon,
    blurb: d.blurb,
    heroTitle: d.heroTitle,
    heroText: d.hero.join(" "),
    ctaLabel: d.heroCta,
    intro: { title: "", body: [] },
    problems: d.problems,
    starting: bullets(d.starting ?? []),
    results: [],
    types: d.types,
    comparison: { rows: [] },
    process: (d.process ?? []).map((title) => ({ title, text: "" })),
    // Engagement options without prices (pricing is quoted per project).
    packages: (d.packages ?? []).map((p) => ({ name: p.title, price: "", unit: "", timeline: "", items: [{ title: p.text, text: "" }] })),
    faqs: d.faqs,
    seo: { title: d.seoTitle, description: d.seoDescription },
    copy: {
      heroCta: d.heroCta,
      problemsTitle: d.problemsTitle,
      problemsText: d.problemsText,
      problemsClosing: d.problemsClosing,
      typesTitle: d.typesTitle,
      typesText: d.typesText,
      processTitle: d.processTitle,
      startingTitle: d.startingTitle,
      packagesTitle: d.packagesTitle,
      closingTitle: d.closingTitle,
      closingText: d.closingText,
      closingCta: d.closingCta,
    },
  };
}

export const crmServices: Service[] = [
  doc({
    slug: "hubspot-crm-implementation",
    name: "HubSpot CRM Implementation",
    navLabel: "HubSpot CRM Implementation",
    icon: "Rocket",
    blurb: "Start with a properly structured CRM built around your business.",
    seoTitle: "HubSpot CRM Implementation Services",
    seoDescription: "Get HubSpot CRM configured around your business. We help organize customer data, build pipelines, configure properties, and implement smarter sales processes.",
    heroTitle: "Build a CRM That Works the Way Your Business Does.",
    hero: [
      "A CRM should give your team a clear view of every customer relationship and sales opportunity.",
      "We help businesses implement HubSpot with the right structure, processes, and configurations to manage customer information and sales activities more effectively.",
    ],
    heroCta: "Book a CRM Consultation",
    problemsTitle: "A CRM Is Only as Good as Its Setup.",
    problemsText: "Starting with an unstructured CRM can create problems that become harder to fix as your business grows.",
    problems: bullets([
      "Customer information is scattered.",
      "Sales pipelines lack clear stages.",
      "Teams follow inconsistent processes.",
      "Important activities are difficult to track.",
      "Reporting doesn't reflect actual business performance.",
    ]),
    problemsClosing: "We help you establish a solid CRM foundation from the beginning.",
    typesTitle: "What's Included?",
    types: [
      { title: "CRM Account Configuration", text: "Configure your HubSpot environment based on your operational requirements." },
      { title: "Contact & Company Management", text: "Organize customer records and establish relevant properties." },
      { title: "Deal Pipeline Setup", text: "Build structured sales pipelines and deal stages." },
      { title: "Custom Properties", text: "Create the fields needed to capture relevant business information." },
      { title: "User & Team Configuration", text: "Organize users, teams, access, and ownership where supported." },
      { title: "Workflow Setup", text: "Automate suitable repetitive tasks and business processes." },
      { title: "Dashboard & Reporting Setup", text: "Build dashboards that provide useful visibility into your CRM activities." },
      { title: "CRM Training & Handover", text: "Help your team understand and use the new system." },
    ],
    processTitle: "Our Implementation Process",
    process: [
      "Understand your business and existing processes.",
      "Map out your CRM requirements.",
      "Configure your HubSpot account.",
      "Build the required pipelines and workflows.",
      "Test the system and validate the data.",
      "Deliver documentation and handover.",
    ],
    startingTitle: "Is This Service Right for You?",
    starting: [
      "Businesses implementing CRM for the first time.",
      "Businesses moving from spreadsheets to HubSpot.",
      "Startups establishing their sales processes.",
      "Businesses replacing an outdated CRM.",
      "Teams that need a more organized customer management system.",
    ],
    closingTitle: "Build the Right Foundation.",
    closingText: "Let's discuss your requirements and create a HubSpot CRM environment designed for your business.",
    closingCta: "Get Started With HubSpot",
    faqs: [docFaqs.implementation, docFaqs.paid, docFaqs.time, docFaqs.cost],
  }),
  doc({
    slug: "hubspot-crm-optimization",
    name: "HubSpot CRM Optimization",
    navLabel: "HubSpot CRM Optimization",
    icon: "Gauge",
    blurb: "Already using HubSpot? Make it work better.",
    seoTitle: "HubSpot CRM Optimization Services",
    seoDescription: "Improve your existing HubSpot CRM with better data organization, pipeline optimization, workflow improvements, and meaningful reporting.",
    heroTitle: "Already Using HubSpot? Let's Make It Work Better.",
    hero: [
      "Having a CRM doesn't automatically mean your business is using it effectively.",
      "If your HubSpot account is difficult to manage, full of unnecessary properties, or missing important processes, it's time to improve the way it works.",
      "We help identify inefficiencies and turn your existing HubSpot environment into a more organized and effective system.",
    ],
    heroCta: "Request a CRM Review",
    problemsTitle: "Is Your CRM Creating More Work Than It Should?",
    problems: bullets([
      "Your database contains duplicate or outdated records.",
      "Sales pipelines have unnecessary or confusing stages.",
      "Workflows aren't functioning as expected.",
      "Reports don't provide useful business insights.",
      "Your team isn't following consistent CRM processes.",
      "Your HubSpot account has become difficult to manage.",
    ]),
    typesTitle: "How We Improve Your CRM",
    types: [
      { title: "CRM Structure Review", text: "Review contacts, companies, deals, properties, and existing configurations." },
      { title: "Data Cleanup & Organization", text: "Identify duplicate, incomplete, or inconsistent records and implement appropriate cleanup processes." },
      { title: "Pipeline Optimization", text: "Improve deal stages, properties, ownership, and pipeline structures." },
      { title: "Workflow Optimization", text: "Review existing automation and improve processes where appropriate." },
      { title: "Reporting Improvements", text: "Build more useful dashboards and reports." },
      { title: "CRM Usability Improvements", text: "Make everyday CRM activities easier for your team." },
    ],
    processTitle: "Our Optimization Process",
    process: [
      "Review your existing HubSpot environment.",
      "Identify operational and technical issues.",
      "Prioritize improvements.",
      "Implement agreed changes.",
      "Test and validate the improvements.",
      "Provide recommendations for continued optimization.",
    ],
    closingTitle: "Make Better Use of the CRM You Already Have.",
    closingText: "Let's identify what's slowing your team down and build a practical improvement plan.",
    closingCta: "Request Your CRM Review",
    faqs: [docFaqs.optimize, docFaqs.ongoing, docFaqs.cost],
  }),
  doc({
    slug: "hubspot-sales-hub-implementation",
    name: "HubSpot Sales Hub",
    navLabel: "HubSpot Sales Hub",
    icon: "TrendingUp",
    blurb: "Create a more organized and efficient sales operation.",
    seoTitle: "HubSpot Sales Hub Setup & Consulting",
    seoDescription: "Improve sales operations with HubSpot Sales Hub. Configure pipelines, automate sales activities, organize deals, and improve sales reporting.",
    heroTitle: "Give Your Sales Team a Clearer Way to Close Deals.",
    hero: [
      "A successful sales process requires more than collecting leads. Your team needs visibility, consistency, and a reliable way to manage every opportunity.",
      "We help configure HubSpot Sales Hub to support your sales process from initial contact to closed deal.",
    ],
    heroCta: "Improve Your Sales Process",
    problemsTitle: "Build a More Organized Sales Operation.",
    problemsText: "When sales processes are not properly structured, opportunities become difficult to track and teams lose valuable time. We help you establish a system where sales activities, customer interactions, and deal progress are easier to manage.",
    problems: [],
    typesTitle: "What We Can Configure",
    types: [
      { title: "Sales Pipeline Management", text: "Build pipelines that reflect your actual sales process." },
      { title: "Deal Management", text: "Organize deals, ownership, stages, and relevant information." },
      { title: "Sales Activity Tracking", text: "Configure suitable tools to track calls, meetings, tasks, and customer interactions." },
      { title: "Sales Automation", text: "Automate relevant sales activities and internal notifications." },
      { title: "Sales Sequences", text: "Set up supported sales sequences for structured prospect follow-up." },
      { title: "Meeting & Task Management", text: "Improve how your team schedules meetings and manages daily sales activities." },
      { title: "Sales Reporting", text: "Create dashboards to monitor pipeline performance and sales activities." },
    ],
    startingTitle: "Who Can Benefit?",
    starting: ["B2B sales teams.", "SaaS companies.", "Consulting businesses.", "Marketing agencies.", "Growing startups.", "Businesses with multiple sales representatives."],
    closingTitle: "Turn Your Sales Process Into a Structured System.",
    closingText: "Let's build a sales environment that gives your team better visibility and control.",
    closingCta: "Book a Sales Hub Consultation",
    faqs: [docFaqs.automate, docFaqs.paid, docFaqs.cost],
  }),
  doc({
    slug: "hubspot-marketing-hub-implementation",
    name: "HubSpot Marketing Hub",
    navLabel: "HubSpot Marketing Hub",
    icon: "Megaphone",
    blurb: "Build more connected marketing processes and customer journeys.",
    seoTitle: "HubSpot Marketing Hub Setup & Automation",
    seoDescription: "Configure HubSpot Marketing Hub for better lead management, email marketing, contact segmentation, and marketing automation.",
    heroTitle: "Connect Your Marketing Activities With Your Customer Journey.",
    hero: [
      "Marketing becomes more effective when customer information, campaign activities, and lead management work together.",
      "We help configure HubSpot Marketing Hub to organize marketing processes and create more connected customer journeys.",
    ],
    heroCta: "Discuss Your Marketing Setup",
    problemsTitle: "Marketing Should Be More Connected.",
    problemsText: "Without a structured marketing system, businesses can struggle to understand how leads are generated, nurtured, and passed to sales. We help establish the right tools and processes to improve marketing operations.",
    problems: [],
    typesTitle: "What We Can Help You Set Up",
    types: [
      { title: "Contact Segmentation", text: "Organize contacts into meaningful groups using suitable properties and lists." },
      { title: "Email Marketing Configuration", text: "Configure email marketing tools and relevant campaign processes." },
      { title: "Lead Nurturing Automation", text: "Build suitable automated journeys to engage prospects." },
      { title: "Marketing Workflows", text: "Automate supported marketing activities and internal processes." },
      { title: "Campaign Management", text: "Organize campaign-related information and reporting." },
      { title: "Lead Management", text: "Create better processes for capturing and managing marketing leads." },
      { title: "Marketing Reporting", text: "Improve visibility into campaign and lead performance." },
    ],
    processTitle: "Our Approach",
    process: ["We first understand your marketing goals and customer journey. Then we configure the appropriate tools and processes based on your HubSpot subscription and business requirements."],
    closingTitle: "Make Your Marketing Operations More Organized.",
    closingText: "Let's build a more connected marketing system with HubSpot.",
    closingCta: "Talk to a Marketing Hub Specialist",
    faqs: [docFaqs.paid, docFaqs.time, docFaqs.cost],
  }),
  doc({
    slug: "hubspot-workflow-automation",
    name: "HubSpot Workflow Automation",
    navLabel: "HubSpot Workflow Automation",
    icon: "Workflow",
    blurb: "Spend less time on repetitive work and more time growing your business.",
    seoTitle: "HubSpot Workflow Automation Services",
    seoDescription: "Automate repetitive business processes with HubSpot workflows. Improve lead assignment, notifications, follow-ups, and operational efficiency.",
    heroTitle: "Stop Repeating Tasks That Your CRM Can Handle.",
    hero: [
      "Your team shouldn't have to manually manage every notification, assignment, follow-up, and repetitive administrative task.",
      "We help businesses design and implement HubSpot workflows that simplify operations and improve process consistency.",
    ],
    heroCta: "Automate Your Business Processes",
    problemsTitle: "Where Does Your Team Spend Too Much Time?",
    problems: bullets([
      "Manually assigning new leads.",
      "Updating records repeatedly.",
      "Sending internal notifications.",
      "Creating follow-up tasks.",
      "Managing repetitive sales activities.",
      "Moving information between processes.",
    ]),
    problemsClosing: "These activities can often be streamlined through the right automation.",
    typesTitle: "What Can We Automate?",
    types: [
      { title: "Lead Assignment", text: "Automatically assign eligible leads based on your business rules." },
      { title: "Internal Notifications", text: "Notify the relevant team members when important events occur." },
      { title: "Follow-Up Tasks", text: "Create tasks based on deal stages, customer activity, or other defined triggers." },
      { title: "Record Management", text: "Automate supported property updates and record-related processes." },
      { title: "Sales Process Automation", text: "Create structured processes that reduce repetitive administrative work." },
      { title: "Marketing Automation", text: "Build appropriate lead nurturing and engagement workflows." },
      { title: "Reporting & Process Monitoring", text: "Improve visibility into workflow performance and process activity." },
    ],
    processTitle: "Our Automation Process",
    process: [
      "Identify repetitive tasks.",
      "Understand the existing workflow.",
      "Define triggers and conditions.",
      "Design the automation logic.",
      "Configure and test the workflow.",
      "Monitor and refine the process.",
    ],
    closingTitle: "Less Manual Work. More Time for What Matters.",
    closingText: "Let's identify the right opportunities to automate your business.",
    closingCta: "Book an Automation Consultation",
    faqs: [docFaqs.automate, docFaqs.paid, docFaqs.cost],
  }),
  doc({
    slug: "hubspot-integration",
    name: "HubSpot Integration & Migration",
    navLabel: "HubSpot Integration & Migration",
    icon: "Plug",
    blurb: "Connect your business tools and bring your data together.",
    seoTitle: "HubSpot CRM Integration & Migration Services",
    seoDescription: "Migrate to HubSpot and connect your business tools. Get help with CRM data migration, application integrations, data mapping, and validation.",
    heroTitle: "Bring Your Business Data and Tools Together.",
    hero: [
      "Your business relies on different systems to manage customers, sales, marketing, and operations.",
      "When these systems don't communicate properly, information becomes fragmented and teams waste time switching between platforms.",
      "We help connect supported applications and migrate your business data into a more organized HubSpot environment.",
    ],
    heroCta: "Discuss Your Integration Project",
    problemsTitle: "Disconnected Systems Create Unnecessary Complexity.",
    problems: bullets([
      "Customer information exists in multiple platforms.",
      "Teams manually transfer data between tools.",
      "Duplicate records affect data quality.",
      "Important information is difficult to access.",
      "Moving to a new CRM feels complicated.",
    ]),
    problemsClosing: "We help create a more connected environment.",
    typesTitle: "Our Integration & Migration Services",
    types: [
      { title: "CRM Data Migration", text: "Move supported customer, company, deal, and other CRM records into HubSpot." },
      { title: "Data Mapping", text: "Map existing data fields to the appropriate HubSpot properties." },
      { title: "Data Cleanup", text: "Identify duplicates, incomplete information, and inconsistencies before migration." },
      { title: "Application Integration", text: "Connect supported third-party applications with HubSpot." },
      { title: "Workflow Integration", text: "Create connected processes using suitable native integrations or supported integration tools." },
      { title: "Migration Testing", text: "Validate migrated records and review data integrity." },
      { title: "Post-Migration Support", text: "Help resolve migration-related issues and improve the new environment." },
    ],
    processTitle: "Our Process",
    process: [
      "Review your existing platforms.",
      "Understand your data and integration requirements.",
      "Create a migration or integration plan.",
      "Map and prepare the data.",
      "Execute the agreed migration or integration.",
      "Validate and test the results.",
    ],
    closingTitle: "Make Your Business Systems Work Together.",
    closingText: "Tell us about your current tools and what you want to connect or migrate.",
    closingCta: "Discuss Your Project",
    faqs: [docFaqs.migrate, docFaqs.time, docFaqs.cost],
  }),
  doc({
    slug: "hubspot-admin-and-technical-support",
    name: "Ongoing HubSpot Management",
    navLabel: "Ongoing HubSpot Management",
    icon: "LifeBuoy",
    blurb: "Keep your CRM organized and aligned with your business as it changes.",
    seoTitle: "HubSpot CRM Management & Support Services",
    seoDescription: "Get ongoing HubSpot CRM administration, workflow maintenance, reporting improvements, and technical support for your business.",
    heroTitle: "Your CRM Needs More Than a One-Time Setup.",
    hero: [
      "As your business changes, your CRM should change with it.",
      "New team members, new sales processes, additional data, and evolving business requirements all create opportunities for improvement.",
      "We provide ongoing HubSpot management and support to help keep your CRM organized and aligned with your business.",
    ],
    heroCta: "Explore Ongoing Support",
    problemsTitle: "",
    problems: [],
    typesTitle: "Ongoing Support for Your Everyday CRM Needs.",
    types: [
      { title: "CRM Administration", text: "Manage agreed CRM configurations, properties, users, and everyday administrative requirements." },
      { title: "Workflow Maintenance", text: "Review existing automation and address workflow issues." },
      { title: "Data Management", text: "Help maintain organized and consistent CRM records." },
      { title: "Pipeline Updates", text: "Adjust pipelines and deal processes as your business evolves." },
      { title: "Reporting Improvements", text: "Maintain and improve dashboards and reports." },
      { title: "Technical Assistance", text: "Provide support for agreed HubSpot-related issues and requests." },
      { title: "Continuous Optimization", text: "Identify opportunities to improve your CRM processes over time." },
    ],
    packagesTitle: "Flexible Engagement Options",
    packages: [
      { title: "Monthly CRM Support", text: "Ongoing assistance for businesses that need regular CRM management." },
      { title: "Dedicated Improvement Projects", text: "Focused projects for specific CRM enhancements or automation requirements." },
      { title: "On-Demand Support", text: "Assistance for individual tasks and technical requirements, subject to availability." },
    ],
    closingTitle: "Keep Your CRM Moving Forward.",
    closingText: "Let's discuss the level of support your business needs.",
    closingCta: "Discuss a Support Plan",
    faqs: [docFaqs.ongoing, docFaqs.paid, docFaqs.cost],
  }),
];
