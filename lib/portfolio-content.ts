export type WorkCategory = 'Build & enablement' | 'Ops & fulfilment' | 'Customer-facing agents' | 'Insight & analysis' | 'Growth & marketing';
export interface PortfolioCard { title: string; sector: string; metric: string; metricLabel: string; categories: WorkCategory[]; href: string; image: string; imageAlt: string; inside?: string[]; projectCount?: number; }
export interface CaseStudy { name: string; title: string; body: string; metrics: { value: string; label: string }[]; components?: string[]; image: string; imageAlt: string; }
export interface AutomationCard { title: string; trigger: string; metric: string; tools: string[]; slug?: string; image?: string | null; placeholder?: boolean; }

export const caseStudies: CaseStudy[] = [
  { name: 'Vida AI', title: 'Our own front desk, run by AI.', body: 'Business owners reach us on WhatsApp, Instagram, Messenger and the website, often outside working hours. Every one of them should be able to get answers and book a free audit at once, with no double-booked calls.', metrics: [{ value: '< 1 min', label: 'First response time (est.)' }, { value: '3 hrs', label: 'Booking admin saved per week (est.)' }], image: '/media/vida-ai-agent/home-desktop.webp', imageAlt: 'getvidaai.com home page' },
  { name: 'Serenoil', title: 'One brand, run from order to doorstep.', body: 'One founder, a full-time job, and a brand to run. Every order, question and shipment had to happen without him touching it.', metrics: [{ value: '72%', label: 'Faster delivery processing' }, { value: '8 hrs', label: 'Admin time saved per week (est.)' }], components: ['Storefront', 'AI sales assistant', 'Order-to-shipping automation', 'Owner dashboard & customer records'], image: '/media/serenoil/home-desktop.webp', imageAlt: 'Serenoil storefront home page' },
  { name: 'Dream Tours', title: 'A travel desk that books itself.', body: 'A founder starting a Red Sea travel company on his own had no time to answer every question or keep track of every booking, and hotel prices changed daily.', metrics: [{ value: '60%', label: 'Quote-preparation time reduced (est.)' }, { value: '30%', label: 'After-hours enquiries captured (est.)' }], components: ['Hotel price automation', 'AI booking agent'], image: '/media/travel-agency-website/home-desktop.webp', imageAlt: 'Tour operator home page with the quote request form' },
];

export const automationFallback: AutomationCard[] = [
  { title: 'Order-to-courier handoff', trigger: 'Paid order → shipping', metric: '12 manual steps removed', tools: ['n8n', 'WhatsApp', 'Google Sheets'], placeholder: true },
  { title: 'AI lead qualification', trigger: 'New enquiry → booked call', metric: '< 1 min first response', tools: ['n8n', 'Gemini', 'WhatsApp'], placeholder: true },
  { title: 'Content operations pipeline', trigger: 'Idea → published assets', metric: 'One connected workflow', tools: ['n8n', 'Gemini', 'Google Drive'], placeholder: true },
];

export const selectedWork: PortfolioCard[] = [
  { title:'Vida AI', sector:'AI automation agency · Egypt', metric:'< 1 min', metricLabel:'First response time (est.)', categories:['Build & enablement','Customer-facing agents','Ops & fulfilment'], href:'#case-studies', image:'/media/vida-ai-agent/home-desktop.webp', imageAlt:'getvidaai.com home page' },
  { title:'Serenoil', sector:'Natural skincare e-commerce · Egypt', metric:'72%', metricLabel:'Faster delivery processing', categories:['Build & enablement','Ops & fulfilment','Customer-facing agents','Insight & analysis','Growth & marketing'], href:'#case-studies', image:'/media/serenoil/home-desktop.webp', imageAlt:'Serenoil storefront home page', projectCount:6, inside:['Natural oils brand','Storefront','AI sales assistant','+3 more'] },
  { title:'QR attendance system — private college, Egypt', sector:'Education · Egypt', metric:'95%', metricLabel:'Attendance processing reduced (est.)', categories:['Build & enablement','Ops & fulfilment'], href:'#contact', image:'/media/gcc-attendance-qr/subject-desktop.webp', imageAlt:'Teacher dashboard: one subject, its students and a one-click 15-minute session' },
  { title:'Dream Tours', sector:'Tourism & hotel bookings · Egypt', metric:'60%', metricLabel:'Quote-preparation time reduced (est.)', categories:['Build & enablement','Customer-facing agents','Ops & fulfilment','Insight & analysis'], href:'#case-studies', image:'/media/travel-agency-website/home-desktop.webp', imageAlt:'Home page with the quote request form', projectCount:3, inside:['Red Sea hotel booking','Hotel price automation','AI booking agent'] },
  { title:'Meta ads — e-commerce growth in Egypt & Saudi Arabia', sector:'E-commerce & home services · Egypt & Saudi Arabia', metric:'EGP 760K', metricLabel:'Tracked Egypt e-commerce revenue', categories:['Growth & marketing'], href:'#contact', image:'/media/paid-social-growth/four-clients-v2.webp', imageAlt:'Four anonymized client accounts summarized from campaign and business-result figures', projectCount:4, inside:['E-commerce sales','Home services leads','Skincare e-commerce growth','+1 more'] },
  { title:'Gym OS', sector:'Fitness clubs · Egypt', metric:'70%', metricLabel:'Front-desk check-in time saved (est.)', categories:['Build & enablement','Ops & fulfilment','Insight & analysis'], href:'#contact', image:'/media/gym-website/home-desktop.webp', imageAlt:'Home page for both Cairo clubs', projectCount:2, inside:['Gym website & membership system','Admin'] },
  { title:'Civara', sector:'Fashion (clothing) · Egypt', metric:'90%', metricLabel:'Overselling risk reduced (est.)', categories:['Build & enablement','Ops & fulfilment','Customer-facing agents','Insight & analysis'], href:'#contact', image:'/media/fashion-brand/home-desktop.webp', imageAlt:'Civara storefront home page', projectCount:3, inside:['Clothing brand','AI shopping assistant & size finder','Owner dashboard'] },
  { title:'AI secretary for a hotel general manager — Marsa Alam', sector:'Hospitality · Egypt', metric:'75%', metricLabel:'Brief-preparation time reduced (est.)', categories:['Customer-facing agents','Ops & fulfilment'], href:'#contact', image:'/media/hotel-ai-secretary/voice-to-brief.webp', imageAlt:'Illustration: a GM voice note becomes a department brief (demo data)' },
  { title:'Dental clinic website — Red Sea', sector:'Healthcare (dental) · Egypt', metric:'40%', metricLabel:'Booking calls reduced (est.)', categories:['Build & enablement','Customer-facing agents'], href:'#contact', image:'/media/dental-clinic-website/home-desktop.webp', imageAlt:'Dental clinic home page' },
  { title:'Automated gold (XAUUSD) trading system — private trader', sector:'Trading · UAE', metric:'100%', metricLabel:'Rule enforcement coverage (est.)', categories:['Build & enablement'], href:'#contact', image:'/media/gold-trading-bot/risk-control-panel.webp', imageAlt:'Illustration: risk-control panel (demo data)' },
  { title:'Governance compliance tool — sports club, KSA', sector:'Sports clubs · KSA', metric:'70%', metricLabel:'Governance review time reduced (est.)', categories:['Insight & analysis','Build & enablement'], href:'#contact', image:'/media/sports-club-ksa/governance-workspace.webp', imageAlt:'Illustration: governance evidence mapped against the scoring rubric (demo data)' },
  { title:'Fitness & longevity personal brand — Saudi Arabia', sector:'Fitness & longevity · Saudi Arabia', metric:'8 hrs', metricLabel:'Owner content admin saved per week (est.)', categories:['Growth & marketing','Build & enablement'], href:'#contact', image:'/media/fitness-brand/home-desktop.webp', imageAlt:'Coach website built to book free calls (details changed for privacy)' },
  { title:'Maintenance & contracting company — Abu Dhabi', sector:'Maintenance & contracting · UAE', metric:'60%', metricLabel:'Enquiry response time reduced (est.)', categories:['Build & enablement','Customer-facing agents','Growth & marketing'], href:'#contact', image:'/media/contracting-uae/enquiry-flow.webp', imageAlt:'Illustration: every enquiry answered by the AI agent, then logged in the CRM' },
  { title:'AI lead-generation plan — architecture & interior design studio, Dubai', sector:'Architecture & interior design · UAE', metric:'55', metricLabel:'Instagram posts analysed', categories:['Growth & marketing','Insight & analysis'], href:'#contact', image:'/media/design-studio-dubai/ai-lead-week.webp', imageAlt:'Illustration: one developer becomes a booked call in a week' },
];

export const socialPages = [
  { name:'Serenoil', description:'Natural oils brand, Egypt', status:'Managing now', links:[['Instagram','https://www.instagram.com/serenoil/']] },
  { name:'Steven Tawfik', description:'Founder brand: content, ads and AI video', status:'Managing now', links:[['Instagram','https://www.instagram.com/steventawfik/'],['Facebook','https://www.facebook.com/steven.tawfik']] },
  { name:'Fitness coach, Saudi Arabia', description:'Personal brand for people aged 30 to 50', status:'Managing now', links:[] },
  { name:'Dream Tours', description:'Red Sea travel company', status:'Starting November 2026', links:[['Instagram','https://www.instagram.com/dream_toursholiday'],['Facebook','https://www.facebook.com/profile.php?id=61594069437259']] },
  { name:'Civara', description:'Clothing brand, Egypt', status:'Starting December 2026', links:[['Instagram','https://www.instagram.com/civara.eg/']] },
] as const;

export const foundersLab = [
  'A YouTube channel on AI tools, in Arabic and English, for the Arab world',
  'Instagram content with comment-to-DM follow-up: comment a word, get the resource in your DMs automatically',
  'LinkedIn posts produced by an automated content pipeline',
  'Meta ad campaigns for Serenoil',
  'AI-generated video, including a channel producing music with AI vocals',
];

export const contact = {
  email: 'stevenayman1111@gmail.com',
  phone: '+20 120 071 7135',
  phoneHref: 'tel:+201200717135',
  whatsapp: 'https://wa.me/201200717135',
};

export const aboutFacts: [string, string][] = [
  ['Based in', 'Hurghada, Egypt'],
  ['Focus', 'Agentic AI & workflow automation'],
  ['Currently', 'CEO of Vida AI agency'],
];

export const credentials: [string, string][] = [
  ['Education', 'E-JUST · Faculty of Engineering'],
  ['Master’s degree', 'Master of Engineering · Graduating 2027'],
  ['Performance', 'A+ · CGPA 3.83 / 4.00'],
  ['Languages', 'Arabic · English'],
];

export const roles = [
  { period: 'Aug 2026 — Present', title: 'Founder & AI Automation Specialist', company: 'Vida AI', meta: 'Self-employed · Hurghada, Egypt · Remote', copy: 'Building intelligent automation products and AI systems that turn complex, repetitive work into dependable workflows.', current: true },
  { period: 'Sep 2026 — Present', title: 'Automation Specialist', company: 'Daxuen Ltd', meta: 'Automation', copy: 'Designing, building and maintaining the automation workflows and AI systems that run Daxuen’s day-to-day operations.', current: true },
  { period: 'Jun 2026 — Present', title: 'AI Marketing Intern', company: 'FlyRank AI', meta: 'Internship · Cairo, Egypt · Remote', copy: 'Working at the intersection of artificial intelligence and marketing, building practical experience with AI-powered growth systems.', current: true },
  { period: 'Oct 2025 — Present', title: 'AI Systems Engineer', company: 'Serenoil', meta: 'Freelance · Cairo, Egypt · Hybrid', copy: 'Designing and maintaining the AI systems that support Serenoil’s customer operations, commerce workflows and internal processes.', current: true },
  { period: '2025 — Present', title: 'Founder', company: 'Serenoil', meta: 'Egyptian organic skincare brand', copy: 'Founded a premium Egyptian brand specializing in cold-pressed jojoba oil, and designed its identity, product experience and complete commerce website.', current: true },
  { period: '2025 — Aug 2026', title: 'Automation Developer', company: 'Serenoil', meta: 'AI commerce operations', copy: 'Built a complete AI automation stack from scratch, reducing manual operations and allowing routine business tasks to run autonomously.', current: false },
  { period: '2020 — Present', title: 'AI & Technology Content Creator', company: 'Steven Tawfik · YouTube', meta: 'Independent creator', copy: 'Create technical videos and tutorials about AI tools, Claude AI, Claude Code and practical technology workflows.', current: true },
];

// First three tools per layer are shown on the compact card; the rest appear on hover.
export const toolkit: [string, string[]][] = [
  ['AI & reasoning', ['Claude API', 'Claude Code', 'OpenAI', 'Codex', 'OpenRouter · DeepSeek', 'LangChain agents', 'Multi-agent systems', 'RAG', 'Claude Vision']],
  ['Automation & orchestration', ['n8n', 'Make', 'Webhooks', 'Scheduled jobs', 'Playwright', 'Web scraping', 'Netlify Functions']],
  ['Meta & social', ['Meta Graph API', 'Meta Ads Manager', 'Comment-to-DM flows', 'Instagram API', 'Instagram webhooks', 'Facebook webhooks']],
  ['Messaging channels', ['WhatsApp Business API', 'Telegram Bot API', 'Gmail API', 'Evolution API', 'EmailJS']],
  ['Data & knowledge', ['Supabase', 'Pinecone', 'Google Sheets', 'Postgres', 'pgvector', 'OpenAI Embeddings', 'Google Drive', 'Google Calendar', 'Notion API & MCP']],
  ['Growth, commerce & product', ['Next.js', 'Paymob', 'LinkedIn Sales Navigator', 'Instantly', 'AnyMailFinder', 'Bosta API', 'React', 'TypeScript', 'Python', 'Node.js', 'Remotion', 'FFmpeg']],
];
