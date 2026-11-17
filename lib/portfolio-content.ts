export type WorkCategory = 'Client systems' | 'Marketing and content' | 'My own tools';
// `image` is optional: cards without an approved screenshot render their `flow` as a simple step diagram instead.
export interface PortfolioCard { title: string; sector: string; result: string; categories: WorkCategory[]; href: string; image?: string; imageAlt?: string; flow?: string[]; inside?: string[]; status?: string; }
export interface CaseStudy { name: string; title: string; tagline: string; body: string; result: string; components?: string[]; href?: string; image: string; imageAlt: string; }

export const caseStudies: CaseStudy[] = [
  { name: 'Vida AI', title: 'An AI front desk on every channel.', tagline: 'One AI agent answers business owners on WhatsApp, Instagram, Messenger and the website, and books free audit calls with no double bookings.', body: 'Business owners reach Vida AI on every channel, often outside working hours. Each one should get an accurate answer right away and book a free audit on the spot.', result: 'Every message gets an answer at any hour, and audit calls land in the calendar with a Meet link without anyone touching them.', components: ['One agent for every channel', 'Answers from the knowledge base', 'Calendar booking', 'Meetings log'], href: 'https://getvidaai.com', image: '/media/vida-ai-agent/home-desktop.webp', imageAlt: 'getvidaai.com home page' },
  { name: 'Serenoil', title: 'One brand, run from order to doorstep.', tagline: 'My own skincare brand, where the storefront, customer questions, payments and shipping run automatically.', body: 'One founder, a full-time job, and a brand to run. Every order, question and shipment had to happen without him touching it.', result: 'Orders, questions and shipments run without the founder touching them, and every sale ends up in one ledger.', components: ['Storefront', 'AI sales assistant', 'Order-to-shipping automation', 'Owner dashboard & customer records'], href: 'https://serenoil.com', image: '/media/serenoil/home-desktop.webp', imageAlt: 'Serenoil storefront home page' },
  { name: 'Dream Tours', title: 'Quotes and bookings that handle themselves.', tagline: 'A booking website, hotel price automation and an AI booking agent for a new travel company on the Red Sea.', body: 'A founder starting a Red Sea travel company on his own had no time to answer every question or track every booking, and hotel prices changed every day.', result: 'Travellers get answers and prices at any hour, so the founder can focus on running the trips.', components: ['Booking website', 'Hotel price automation', 'AI booking agent'], image: '/media/travel-agency-website/home-desktop.webp', imageAlt: 'Travel company home page with the quote request form' },
];

export const selectedWork: PortfolioCard[] = [
  // Case studies
  { title:'Vida AI', sector:'AI automation agency · Egypt', result:'An AI front desk that answers every channel and books audit calls on its own.', categories:['Client systems'], href:'#case-studies', image:'/media/vida-ai-agent/home-desktop.webp', imageAlt:'getvidaai.com home page', inside:['AI front desk','Knowledge base','Calendar booking'] },
  { title:'Serenoil', sector:'Natural skincare e-commerce · Egypt', result:'Orders, questions and shipments run without the founder touching them.', categories:['Client systems','Marketing and content'], href:'#case-studies', image:'/media/serenoil/home-desktop.webp', imageAlt:'Serenoil storefront home page', inside:['Storefront','AI sales assistant','Order-to-shipping automation','Owner dashboard'] },
  { title:'Dream Tours', sector:'Tourism & hotel bookings · Egypt', result:'Travellers get answers and prices at any hour, without waiting on the founder.', categories:['Client systems'], href:'#case-studies', image:'/media/travel-agency-website/home-desktop.webp', imageAlt:'Travel company home page with the quote request form', inside:['Booking website','Hotel price automation','AI booking agent'] },
  // Client systems
  { title:'Customer support system, clothing brand, UK', sector:'Fashion e-commerce · UK', result:'AI customer service agents handle the brand’s support, with a human for refunds.', categories:['Client systems'], href:'/n8n/clothing-brand-cs-agent', image:'/n8n/cs-agent.svg', imageAlt:'n8n canvas of the customer service AI agents' },
  { title:'Ad intelligence system, clothing brand, UK', sector:'Fashion e-commerce · UK', result:'Every ad creative is analysed with AI vision and turned into strategy reports.', categories:['Client systems','Marketing and content'], href:'#contact', flow:['Meta ads data','AI vision on every creative','Strategy reports'] },
  { title:'Enquiry agent, maintenance and contracting company, UAE', sector:'Maintenance & contracting · UAE', result:'An AI agent answers every enquiry and logs it in the CRM.', categories:['Client systems'], href:'#contact', image:'/media/contracting-uae/enquiry-flow.webp', imageAlt:'Illustration: every enquiry answered by the AI agent, then logged in the CRM' },
  { title:'Real estate lead qualifier', sector:'Real estate · Egypt', result:'Property leads are qualified before a salesperson calls.', categories:['Client systems'], href:'/n8n/real-estate-lead-qualifier', image:'/n8n/real-estate-lead-qualifier.svg', imageAlt:'n8n canvas of the real estate lead qualifier' },
  { title:'QR attendance system, private college, Egypt', sector:'Education · Egypt', result:'Teachers open an attendance session in one click from their dashboard.', categories:['Client systems'], href:'#contact', image:'/media/gcc-attendance-qr/subject-desktop.webp', imageAlt:'Teacher dashboard: one subject, its students and a one-click attendance session' },
  { title:'Automated gold (XAUUSD) trading system, private trader, UAE', sector:'Trading · UAE', result:'Trades run with profit target, daily loss limit and capital controls built in.', categories:['Client systems'], href:'#contact', image:'/media/gold-trading-bot/risk-control-panel.webp', imageAlt:'Illustration: risk-control panel (demo data)' },
  { title:'Governance tool, sports club, Saudi Arabia', sector:'Sports clubs · Saudi Arabia', result:'Governance evidence is mapped against the scoring rubric in one place.', categories:['Client systems'], href:'#contact', image:'/media/sports-club-ksa/governance-workspace.webp', imageAlt:'Illustration: governance evidence mapped against the scoring rubric (demo data)' },
  { title:'AI studio for an events and exhibitions agency, UAE', sector:'Events & exhibitions · UAE', result:'One project brief feeds five workspaces, in Arabic and English.', categories:['Client systems'], href:'#contact', status:'Currently building', flow:['Project brief','Social content','Client proposal','Event plan','Stand concepts','Costing sheet'] },
  // Marketing and content
  { title:'Marketing for a software company, Kuwait', sector:'Software (POS & ERP) · Kuwait', result:'Content strategy and reels production now, with Meta ads management starting November 2026.', categories:['Marketing and content'], href:'#contact', flow:['Content strategy','Scripted reels','Meta ads (starting)'] },
  { title:'Motion-graphics reels for client brands', sector:'Content production', result:'Reels produced with code: voice-over, screen recordings and animated graphics.', categories:['Marketing and content'], href:'#contact', image:'/project-visuals/remotion-animated-video-generator.webp', imageAlt:'Diagram: written brief, Remotion scenes, rendered video' },
  { title:'Comment-to-DM automation', sector:'Instagram & Facebook · My own system', result:'Comment a keyword on a reel and the resource arrives in your DMs.', categories:['Marketing and content','My own tools'], href:'/n8n/ig-comment-responder', image:'/n8n/ig-comment-responder.svg', imageAlt:'n8n canvas of the Instagram comment-to-DM responder' },
  { title:'LinkedIn post pipeline', sector:'LinkedIn · My own system', result:'Post ideas, posts and images for LinkedIn, generated automatically.', categories:['Marketing and content','My own tools'], href:'/n8n/linkedin-post-idea-gen', image:'/n8n/linkedin-post-idea-gen.svg', imageAlt:'n8n canvas of the LinkedIn idea and post generator' },
  // My own tools
  { title:'Viral Script Studio', sector:'Desktop app for Arabic creators', result:'Finds a creator’s standout videos, explains why they worked and writes a new script in Egyptian Arabic.', categories:['My own tools'], href:'#contact', flow:['Rank videos against usual views','Analyse why they worked','New script in Egyptian Arabic'] },
  { title:'AI Radar', sector:'Personal AI news radar', result:'AI news from many sources, turned into Arabic briefings by Claude.', categories:['My own tools'], href:'#contact', flow:['RSS · GitHub Trending · Hacker News','Claude','Arabic briefings'] },
  { title:'LinkedIn MCP server', sector:'Claude · MCP', result:'A self-built server that lets Claude act on my LinkedIn account.', categories:['My own tools'], href:'#contact', flow:['Claude','LinkedIn MCP server','LinkedIn account'] },
  { title:'Claude reel editor', sector:'Claude Code · Video', result:'Raw clips become finished reels with Egyptian-Arabic captions, zooms, colour grade and motion graphics.', categories:['My own tools','Marketing and content'], href:'#contact', flow:['Raw clips','Claude Code edit','Finished reel'] },
  { title:'LinkedIn job bot', sector:'Job search automation', result:'Remote jobs are scored against your skills daily and the best ones sent to Telegram.', categories:['My own tools'], href:'#contact', flow:['Daily LinkedIn search','Score against your skills','Best jobs to Telegram'] },
  { title:'MCQ Lab', sector:'Study tool', result:'Lecture PDFs become multiple-choice questions, with every wrong answer explained from the source page.', categories:['My own tools'], href:'#contact', flow:['Lecture PDF','Multiple-choice questions','Answers explained with the source page'] },
];

export const socialPages = [
  { name:'Serenoil', description:'Natural oils brand, Egypt', status:'Managing now', links:[['Instagram','https://www.instagram.com/serenoil/']] },
  { name:'Steven Tawfik', description:'Founder brand: content, ads and AI video', status:'Managing now', links:[['Instagram','https://www.instagram.com/steventawfik'],['Facebook','https://www.facebook.com/profile.php?id=61592631208307']] },
  { name:'Dream Tours', description:'Red Sea travel company', status:'Starting November 2026', links:[['Instagram','https://www.instagram.com/dream_toursholiday'],['Facebook','https://www.facebook.com/profile.php?id=61594069437259']] },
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

// Links from the platform source of truth (PLATFORM-CLAUDE.md "Links").
export const links = {
  instagram: 'https://www.instagram.com/steventawfik',
  facebook: 'https://www.facebook.com/profile.php?id=61592631208307',
  youtube: 'https://www.youtube.com/@stevenayman9818',
  linkedin: 'https://www.linkedin.com/in/steven-ayman-tawfik-484119224',
  github: 'https://github.com/stevenayman70',
  vida: 'https://getvidaai.com',
  serenoil: 'https://serenoil.com',
  whatsapp: 'https://wa.me/201200717135',
};

export const socialLinks: [string, string][] = [
  ['Instagram', links.instagram],
  ['Facebook', links.facebook],
  ['YouTube', links.youtube],
  ['LinkedIn', links.linkedin],
  ['GitHub', links.github],
];

export const aboutFacts: [string, string][] = [
  ['Based in', 'Egypt'],
  ['Focus', 'AI agents, RAG & workflow automation'],
  ['Currently', 'Founder of Vida AI'],
];

export const credentials: [string, string][] = [
  ['Trained', 'Students from 4 countries'],
  ['Languages', 'Arabic · English'],
];

// One short credibility line; kept low on the page, never the headline.
export const background = 'Mechatronics Engineer · Teaching Assistant at E-JUST · Master’s in progress · IEEE CoDIT 2026 paper';

// Anthropic certificates with their public verification links.
export const certificates = [
  { name: 'Claude 101', url: 'https://verify.skilljar.com/c/i93rizafhiqi' },
  { name: 'Introduction to Claude Cowork', url: 'https://verify.skilljar.com/c/bktg4n77i8a5' },
  { name: 'AI Fluency: Framework & Foundations', url: 'https://verify.skilljar.com/c/ybj2wivncbw7' },
  { name: 'AI Fluency for Educators', url: 'https://verify.skilljar.com/c/w3cj7n3xvy7s' },
  { name: 'AI Fluency for Small Businesses', url: 'https://verify.skilljar.com/c/jddwpjb6szws' },
];

export const roles = [
  { period: 'Aug 2026 — Present', title: 'Founder', company: 'Vida AI', meta: 'AI automation agency · Egypt · getvidaai.com', copy: 'Building AI agents and automation systems that turn complex, repetitive work into dependable workflows for businesses.', current: true },
  { period: 'Sep 2026 — Present', title: 'AI Automation Specialist', company: 'UK clothing brand', meta: 'Remote · Project-based', copy: 'Designing, building and maintaining the AI customer-support agents and automation systems behind the brand’s day-to-day operations.', current: true },
  { period: '2025 — Present', title: 'Founder', company: 'Serenoil', meta: 'Cold-pressed jojoba oil e-commerce brand · serenoil.com', copy: 'Founded the brand, built its website and the full automation stack behind it. Serenoil doubles as my live automation case study.', current: true },
  { period: 'Ongoing', title: 'Claude & AI Trainer', company: 'GCC & Egypt', meta: '1:1 sessions and live courses', copy: 'Teaching professionals across the GCC and Egypt to use Claude in their own work, with students from 4 countries.', current: true },
  { period: 'Ongoing', title: 'Marketing & Growth Partner', company: 'Software company, Kuwait', meta: 'Meta ads · Content strategy · Reels', copy: 'Content strategy and reels production for a software company in Kuwait, with Meta ads management starting November 2026.', current: true },
  { period: '2020 — Present', title: 'AI Content Creator', company: 'Steven Tawfik', meta: 'YouTube · Instagram · Facebook', copy: 'Creating videos and tutorials on AI tools, Claude and practical AI workflows for an Arabic and English audience.', current: true },
];

// First three tools per layer are shown on the compact card; the rest appear on hover.
export const toolkit: [string, string[]][] = [
  ['AI & reasoning', ['Claude API', 'Claude Code', 'OpenAI', 'MCP servers', 'Codex', 'OpenRouter · DeepSeek', 'LangChain agents', 'Multi-agent systems', 'RAG', 'Claude Vision']],
  ['Automation & orchestration', ['n8n', 'Make', 'Webhooks', 'Scheduled jobs', 'Playwright', 'Web scraping', 'Composio', 'Apify']],
  ['Meta & social', ['Meta Graph API', 'Meta Ads Manager', 'Comment-to-DM flows', 'Instagram API', 'Instagram webhooks', 'Facebook webhooks']],
  ['Messaging channels', ['WhatsApp Business API', 'Telegram Bot API', 'Gmail API', 'Evolution API', 'EmailJS']],
  ['Data & knowledge', ['Supabase', 'Pinecone', 'Google Sheets', 'Postgres', 'pgvector', 'OpenAI Embeddings', 'Google Drive', 'Google Calendar', 'Notion API & MCP']],
  ['Growth, commerce & product', ['Next.js', 'Paymob', 'Cloudflare', 'Bosta API', 'HubSpot', 'LinkedIn Sales Navigator', 'Instantly', 'AnyMailFinder', 'React', 'TypeScript', 'Python', 'Node.js', 'MetaTrader 5 (MQL5)', 'Remotion', 'FFmpeg']],
];
