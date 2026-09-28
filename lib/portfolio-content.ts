export type WorkCategory = 'Build & enablement' | 'Ops & fulfilment' | 'Customer-facing agents' | 'Insight & analysis' | 'Growth & marketing';
export interface PortfolioCard { title: string; sector: string; metric: string; metricLabel: string; categories: WorkCategory[]; href: string; inside?: string[]; projectCount?: number; }
export interface CaseStudy { name: string; title: string; body: string; metrics: { value: string; label: string }[]; components?: string[]; }
export interface AutomationCard { title: string; trigger: string; metric: string; tools: string[]; slug?: string; placeholder?: boolean; }

export const caseStudies: CaseStudy[] = [
  { name: 'Vida AI', title: 'Our own front desk, run by AI.', body: 'Business owners reach us on WhatsApp, Instagram, Messenger and the website, often outside working hours. Every one of them should be able to get answers and book a free audit at once, with no double-booked calls.', metrics: [{ value: '< 1 min', label: 'First response time (est.)' }, { value: '3 hrs', label: 'Booking admin saved per week (est.)' }] },
  { name: 'Serenoil', title: 'One brand, run from order to doorstep.', body: 'One founder, a full-time job, and a brand to run. Every order, question and shipment had to happen without him touching it.', metrics: [{ value: '72%', label: 'Faster delivery processing' }, { value: '8 hrs', label: 'Admin time saved per week (est.)' }], components: ['Storefront', 'AI sales assistant', 'Order-to-shipping automation', 'Owner dashboard & customer records'] },
  { name: 'Dream Tours', title: 'A travel desk that books itself.', body: 'A founder starting a Red Sea travel company on his own had no time to answer every question or keep track of every booking, and hotel prices changed daily.', metrics: [{ value: '60%', label: 'Quote-preparation time reduced (est.)' }, { value: '30%', label: 'After-hours enquiries captured (est.)' }], components: ['Hotel price automation', 'AI booking agent'] },
];

export const automationFallback: AutomationCard[] = [
  { title: 'Order-to-courier handoff', trigger: 'Paid order → shipping', metric: '12 manual steps removed', tools: ['n8n', 'WhatsApp', 'Google Sheets'], placeholder: true },
  { title: 'AI lead qualification', trigger: 'New enquiry → booked call', metric: '< 1 min first response', tools: ['n8n', 'Gemini', 'WhatsApp'], placeholder: true },
  { title: 'Content operations pipeline', trigger: 'Idea → published assets', metric: 'One connected workflow', tools: ['n8n', 'Gemini', 'Google Drive'], placeholder: true },
];

export const selectedWork: PortfolioCard[] = [
  { title:'Vida AI', sector:'AI automation agency · Egypt', metric:'< 1 min', metricLabel:'First response time (est.)', categories:['Build & enablement','Customer-facing agents','Ops & fulfilment'], href:'#case-studies' },
  { title:'Serenoil', sector:'Natural skincare e-commerce · Egypt', metric:'72%', metricLabel:'Faster delivery processing', categories:['Build & enablement','Ops & fulfilment','Customer-facing agents','Insight & analysis','Growth & marketing'], href:'#case-studies', projectCount:6, inside:['Natural oils brand','Storefront','AI sales assistant','+3 more'] },
  { title:'QR attendance system — private college, Egypt', sector:'Education · Egypt', metric:'95%', metricLabel:'Attendance processing reduced (est.)', categories:['Build & enablement','Ops & fulfilment'], href:'#contact' },
  { title:'Dream Tours', sector:'Tourism & hotel bookings · Egypt', metric:'60%', metricLabel:'Quote-preparation time reduced (est.)', categories:['Build & enablement','Customer-facing agents','Ops & fulfilment','Insight & analysis'], href:'#case-studies', projectCount:3, inside:['Red Sea hotel booking','Hotel price automation','AI booking agent'] },
  { title:'Meta ads — e-commerce growth in Egypt & Saudi Arabia', sector:'E-commerce & home services · Egypt & Saudi Arabia', metric:'EGP 760K', metricLabel:'Tracked Egypt e-commerce revenue', categories:['Growth & marketing'], href:'#contact', projectCount:4, inside:['E-commerce sales','Home services leads','Skincare e-commerce growth','+1 more'] },
  { title:'Gym OS', sector:'Fitness clubs · Egypt', metric:'70%', metricLabel:'Front-desk check-in time saved (est.)', categories:['Build & enablement','Ops & fulfilment','Insight & analysis'], href:'#contact', projectCount:2, inside:['Gym website & membership system','Admin'] },
  { title:'Civara', sector:'Fashion (clothing) · Egypt', metric:'90%', metricLabel:'Overselling risk reduced (est.)', categories:['Build & enablement','Ops & fulfilment','Customer-facing agents','Insight & analysis'], href:'#contact', projectCount:3, inside:['Clothing brand','AI shopping assistant & size finder','Owner dashboard'] },
  { title:'AI secretary for a hotel general manager — Marsa Alam', sector:'Hospitality · Egypt', metric:'75%', metricLabel:'Brief-preparation time reduced (est.)', categories:['Customer-facing agents','Ops & fulfilment'], href:'#contact' },
  { title:'Dental clinic website — Red Sea', sector:'Healthcare (dental) · Egypt', metric:'40%', metricLabel:'Booking calls reduced (est.)', categories:['Build & enablement','Customer-facing agents'], href:'#contact' },
  { title:'Automated gold (XAUUSD) trading system — private trader', sector:'Trading · UAE', metric:'100%', metricLabel:'Rule enforcement coverage (est.)', categories:['Build & enablement'], href:'#contact' },
  { title:'Governance compliance tool — sports club, KSA', sector:'Sports clubs · KSA', metric:'70%', metricLabel:'Governance review time reduced (est.)', categories:['Insight & analysis','Build & enablement'], href:'#contact' },
  { title:'Fitness & longevity personal brand — Saudi Arabia', sector:'Fitness & longevity · Saudi Arabia', metric:'8 hrs', metricLabel:'Owner content admin saved per week (est.)', categories:['Growth & marketing','Build & enablement'], href:'#contact' },
  { title:'Maintenance & contracting company — Abu Dhabi', sector:'Maintenance & contracting · UAE', metric:'60%', metricLabel:'Enquiry response time reduced (est.)', categories:['Build & enablement','Customer-facing agents','Growth & marketing'], href:'#contact' },
  { title:'AI lead-generation plan — architecture & interior design studio, Dubai', sector:'Architecture & interior design · UAE', metric:'55', metricLabel:'Instagram posts analysed', categories:['Growth & marketing','Insight & analysis'], href:'#contact' },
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
