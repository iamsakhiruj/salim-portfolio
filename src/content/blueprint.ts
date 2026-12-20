/**
 * Content from the "AI & Marketing Automation Architect" blueprint.
 * Edit here to change the Systems lab, stack strip, credentials and the two-track section on the home page.
 * Only list systems that are running today: remove or reword any that are still in progress.
 */

export type System = {
  id: string
  title: string
  tag: string
  pitch: string
  points: string[]
  flow: string[]
  metric?: { value: string; label: string }
  /** Optional Loom/YouTube embed URL for a 60–90 second demo on dummy data. */
  video?: string
  wide?: boolean
}

export const systems: System[] = [
  {
    id: 'ads',
    tag: 'Paid media',
    title: 'AI ad engine',
    pitch:
      'Claude connected to Meta Ads through the Model Context Protocol (MCP) analyses campaigns, flags wasted spend and drafts the next round of creative and budget changes, alongside Google, TikTok and LinkedIn.',
    points: ['Campaign analysis and reporting on autopilot', 'Creative iteration driven by results', 'Budget moved monthly toward the lowest cost per lead'],
    flow: ['Ad accounts', 'Claude + MCP', 'Optimise'],
    metric: { value: 'RM480k', label: 'paid media a year' },
    wide: true,
  },
  {
    id: 'revenue',
    tag: 'Revenue',
    title: 'Clinic revenue OS',
    pitch:
      'A custom CRM that captures every lead from paid ads, books the appointment, tracks follow-up and records the payment, so every ringgit traces back to its ad.',
    points: ['Lead capture from every ad platform', 'Automated booking and follow-up', 'Click-to-revenue attribution dashboard'],
    flow: ['Ad click', 'CRM', 'Booking', 'Revenue'],
  },
  {
    id: 'media',
    tag: 'Content',
    title: 'Semantic media brain',
    pitch:
      '10+ years of unstructured clinic photos and archives moved into a vector database, searchable by treatment, tag or a plain-language description.',
    points: ['Find the right asset in seconds', 'Feeds ads, blogs and social'],
    flow: ['Archive', 'Vector DB', 'Search'],
    metric: { value: '10+ yrs', label: 'of media indexed' },
  },
  {
    id: 'publish',
    tag: 'Distribution',
    title: 'Auto-publisher',
    pitch: 'Upload one asset and publish tailored posts to 7 social platforms at the same time.',
    points: ['One upload, seven platforms', 'Removes most daily manual posting'],
    flow: ['Upload', 'Tailor', 'Publish ×7'],
    metric: { value: '1 → 7', label: 'platforms per upload' },
  },
  {
    id: 'migrate',
    tag: 'Infrastructure',
    title: 'Legacy migration & live deployment',
    pitch:
      'Older, local clinic databases moved onto secure live servers built for scale, access control and privacy.',
    points: ['Local servers to managed cloud', 'Access control and backups'],
    flow: ['Legacy DB', 'Migrate', 'Live server'],
  },
]

export const stack: string[] = [
  'Claude',
  'Model Context Protocol',
  'n8n',
  'AI agents',
  'Python',
  'FastAPI',
  'Next.js',
  'React',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'Vector DB',
  'Meta Ads',
  'Google Ads',
  'TikTok Ads',
  'LinkedIn Ads',
  'Conversions API',
  'WhatsApp Cloud API',
  'GA4',
  'Google Tag Manager',
  'SEO',
]

export const credentials: string[] = [
  'PhD candidate, ICT · UNISEL',
  "Master's, Software Engineering · APU",
  'Claude + MCP workflows',
]

export const tracks = {
  clinics: {
    kicker: 'For clinics & any business website',
    title: 'Fix the leak, or build the whole engine.',
    text: 'Clinics, hotels, shops and service businesses. Start with a free SEO and tracking audit and a ranked list of fixes.',
    points: ['Free SEO health and ranking check', 'Tracking and attribution check', 'Written report in 48 hours'],
  },
  remote: {
    kicker: 'For US, UK & global teams',
    title: 'Remote MarTech & AI automation.',
    text: 'Open to remote roles and technical partnerships with healthcare agencies, clinic groups and tech-driven companies.',
    points: ['MarTech & AI automation leadership', 'Custom system builds for your clients', 'Paid media with engineering depth'],
  },
}

export const workSteps = [
  {
    title: 'Audit',
    time: '48 hours',
    text: 'I check your SEO, tracking and lead flow, then send a written report with the fixes ranked by impact.',
  },
  {
    title: 'Plan',
    time: '1 call',
    text: 'We agree what to fix or build first, the KPIs that matter and a clear timeline. No long contracts.',
  },
  {
    title: 'Build',
    time: '1–3 weeks',
    text: 'I set up the tracking, lead routing, automation and content, and test every step end to end.',
  },
  {
    title: 'Launch & grow',
    time: 'Monthly',
    text: 'We go live, then you get an AI-written weekly report and monthly optimisation of ads and SEO.',
  },
]

export const faqs = [
  {
    q: 'What does the free audit include?',
    a: 'An SEO health check (technical errors, page speed, on-page and local SEO, current rankings) and a tracking check (Google Tag Manager, Meta and TikTok pixels, Conversions API, WhatsApp lead sources). You get a written report within 48 hours with the top fixes ranked. It is free, with no obligation.',
  },
  {
    q: 'Do you only work with clinics?',
    a: 'No. Most of my systems were built inside a multi-country clinic group, but I also work with hotels, shops and service businesses. The free SEO audit is open to any business website.',
  },
  {
    q: 'Do you work outside Malaysia?',
    a: 'Yes. I work across Malaysia, the Philippines and Indonesia today, and I am open to remote roles and projects with US, UK and global teams.',
  },
  {
    q: 'How long does a project take?',
    a: 'Tracking setup takes 5–7 days and a WhatsApp lead system 2–3 weeks. SEO and the growth partner service run monthly.',
  },
  {
    q: 'What do I need to give you?',
    a: 'Access to your website, Google Tag Manager, Search Console and ad accounts. I send a short checklist so it takes minutes, and you can remove my access at any time.',
  },
  {
    q: 'How do you handle customer and patient data?',
    a: 'Real data stays in private systems with access control. Demos use dummy data, and the work follows Malaysia’s PDPA and GDPR principles.',
  },
  {
    q: 'How do we start?',
    a: 'Request the free audit below, message me on WhatsApp or book a call. I reply within one working day.',
  },
]
