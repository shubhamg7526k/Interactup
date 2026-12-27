import {
  AnnouncementItem,
  CollegeBenefit,
  CommitteeMember,
  Competition,
  FaqItem,
  GalleryItem,
  Initiative,
  LiveProjectTrack,
  Testimonial,
} from '../types';

export const LINKS = {
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappDirect: 'https://wa.me/918383848516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  formPartnerOrCircle: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  formFluency: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  formMindNutrients: 'https://forms.gle/HPDf9FKAobU9k91t7',
};

export const CORE_STATS = [
  { value: '6,000+', label: 'Active Members', detail: 'Students, pros & founders' },
  { value: '45+', label: 'Campus Chapters', detail: 'Pan-India reach' },
  { value: '120+', label: 'National Showcases', detail: 'Debates, pitches & audits' },
  { value: '15,000+', label: 'Peer Connections', detail: 'Across disciplines' },
  { value: '98%', label: 'Confidence Gain', detail: 'Reported stage anxiety drop' },
];

export const HERO_HIGHLIGHTS = [
  {
    id: 'stage-fear',
    tag: 'Weekend Live Rooms',
    title: 'Conquer stage fear in supportive rooms',
    description:
      'Practice impromptu speaking, JAM rounds, and friendly Turncoat debates with peers who cheer your progress — 100% free.',
    metric: 'Every Sat & Sun',
    metricLabel: 'Live Practice',
    accent: 'from-brand-600 to-indigo-600',
    ctaLabel: 'Try 30s Speaker Booth',
    targetRoute: 'booth' as const,
  },
  {
    id: 'connect-circle',
    tag: 'Connect Circle',
    title: 'Meet genuine builders & make lifelong friends',
    description:
      'Curated small-group wellness mixers and domain circles connecting students from Engineering, Law, Medical, Commerce & Arts.',
    metric: '6,000+',
    metricLabel: 'Community Members',
    accent: 'from-emeraldBrand-600 to-teal-600',
    ctaLabel: 'Find Your Circle',
    targetRoute: 'matchmaker' as const,
  },
  {
    id: 'live-projects',
    tag: 'Pan-India Execution',
    title: 'Work on real audits, research & brand activations',
    description:
      'Go beyond textbooks with paid and certified mystery audits, asset audits, market surveys, and campus drives across 45+ cities.',
    metric: '45+ Cities',
    metricLabel: 'Active Network',
    accent: 'from-amber-500 to-orange-600',
    ctaLabel: 'Explore Live Projects',
    targetSection: 'live-projects',
  },
];

export const COMPETITIONS: Competition[] = [
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus National Hackathon',
    status: 'Active Competition',
    category: 'Flagship',
    prize: '₹50,000 pool + ₹50,000 bonus + Internships',
    summary:
      'Redesign and deploy the next-generation InteractUp digital experience with standout UX, speed, and interactive community tools.',
    format: 'National Online Buildathon',
    deadlineLabel: 'Open on Unstop',
    ctaLabel: 'Register on Unstop',
    url: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645',
    featured: true,
  },
  {
    id: 'be-a-cofounder',
    title: "Be a Co-Founder: Build India's Next Social Experiences Brand",
    status: 'Active Competition',
    category: 'Flagship',
    prize: 'Up to ₹1,00,000 investment opportunity',
    summary:
      'Pitch, design, and lead strangers-meet and curated event hosting experiences to earn a founding seat and real backing.',
    format: 'Pitch & Hosting Track',
    deadlineLabel: 'Open on Unstop',
    ctaLabel: 'Apply on Unstop',
    url: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
    featured: true,
  },
  {
    id: 'the-great-debate',
    title: 'The Great Debate: Delimitation & Political Representation',
    status: 'Active Competition',
    category: 'Debate & Speaking',
    prize: 'National Certificates & Titles',
    summary:
      'Clash on the future of Indian democracy, federalism, and constituency representation in a moderated national debate arena.',
    format: 'Live Moderated Debate',
    deadlineLabel: 'Open on Unstop',
    ctaLabel: 'Join Debate',
    url: 'https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490',
  },
  {
    id: 'valuation-vanguard',
    title: 'Valuation Vanguard 2026: Financial Modelling & Valuation',
    status: 'Active Competition',
    category: 'Finance & Case',
    prize: 'Live Mentorship + Certification',
    summary:
      'Go from basics to advanced DCF, comps, and real-world company valuation with guided live mentorship and case rounds.',
    format: 'Mentorship & Case League',
    deadlineLabel: 'Open on Unstop',
    ctaLabel: 'Register on Unstop',
    url: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496',
  },
  {
    id: 'impromptu-battles',
    title: 'Impromptu Debates & Stage Presence Arena',
    status: 'Active Competition',
    category: 'Debate & Speaking',
    summary:
      'Receive a 2-minute surprise topic live, structure your argument under pressure, and get instant peer feedback on pacing and clarity.',
    format: 'Weekly Live Rooms',
    deadlineLabel: 'Every Weekend',
    ctaLabel: 'Join via WhatsApp',
    url: LINKS.whatsappCommunity,
  },
  {
    id: 'connect-wellness-mixer',
    title: 'Connect Circle Wellness Mixer',
    status: 'Live Workshop',
    category: 'Wellness',
    summary:
      'A judgment-free small-group conversation circle to make real friends across colleges, decompress, and build conversational ease.',
    format: 'Small-Group Mixer',
    deadlineLabel: 'Rolling Batches',
    ctaLabel: 'Reserve Free Spot',
    url: LINKS.formPartnerOrCircle,
  },
  {
    id: 'soft-skills-casing',
    title: 'Collaborative Soft Skills Casing Challenge',
    status: 'Ongoing Challenge',
    category: 'Finance & Case',
    summary:
      'Team up in trios to solve real communication, crisis-response, and team-leadership scenarios with structured judge feedback.',
    format: 'Teams of 3',
    deadlineLabel: 'Ongoing',
    ctaLabel: 'Enter via WhatsApp',
    url: LINKS.whatsappCommunity,
  },
];

export const ECOSYSTEM_STRIP = [
  { label: 'Live Projects', sub: 'Audits, Research & Drives' },
  { label: 'National Leagues', sub: 'Debates & Case Battles' },
  { label: 'Internships', sub: '& Freelance Pathways' },
  { label: 'Global Meets', sub: 'Monthly International' },
  { label: 'Startup Lab', sub: 'Pitching & Idea Testing' },
  { label: 'AI & Careers', sub: 'CV, Interviews & Updates' },
];

export const WORK_PATHWAYS = [
  {
    id: 'students' as const,
    label: 'Students',
    headline: 'Leadership, Careers & Real Execution',
    subtitle:
      'Designed for undergraduate and postgraduate learners across Engineering, Medical, Law, Management, Commerce, Arts & Sciences.',
    perks: [
      'Free public speaking, JAM & debate clubs',
      'CV building, mock interviews & AI career updates',
      'Pan-India live projects, internships & volunteering',
      'Freelancing pathways & curated resource decks',
    ],
    ctaLabel: 'Match Your Circle',
    targetRoute: 'matchmaker' as const,
  },
  {
    id: 'professionals' as const,
    label: 'Working Professionals',
    headline: 'Domain Circles, Wealth & Meetups',
    subtitle:
      'Connect beyond your office walls through peer-led circles spanning Engineering, Medical, Law, Finance, Management & Tech.',
    perks: [
      'Curated online & city-level offline meetups',
      'Cross-industry domain circles & mentorship swaps',
      'Saving & Investment Community peer discussions',
      'Consulting, audit & side-project opportunities',
    ],
    ctaLabel: 'Join Official Community',
    ctaUrl: LINKS.whatsappCommunity,
  },
  {
    id: 'colleges' as const,
    label: 'Colleges & Brands',
    headline: 'Campus Chapters, Immersions & Pan-India Audits',
    subtitle:
      'Partner with 45+ campus networks and 6,000+ youth builders for managed competitions, field execution, and flagship immersion programs.',
    perks: [
      'Official InteractUp College Chapter onboarding',
      'New Delhi University Immersion cohorts (2–7 days)',
      'Pan-India mystery, fixed-asset & stock audits',
      'Sponsored case leagues & Gen-Z market research',
    ],
    ctaLabel: 'Partner on WhatsApp',
    ctaUrl: LINKS.whatsappDirect,
  },
];

export const LIVE_PROJECTS: LiveProjectTrack[] = [
  {
    id: 'mystery-audit',
    title: 'Mystery Audit',
    shortTitle: 'Mystery Audit',
    tag: 'Past Live Project',
    iconName: 'eye',
    summary:
      'Structured anonymous store, branch, and customer-experience evaluations executed by trained student auditors across metro and Tier-2/3 cities.',
    highlights: [
      'Standardized CX scorecards & photographic evidence logs',
      'Rapid multi-city turnaround within 7–14 days',
      'Actionable hospitality, retail & service-quality reports',
    ],
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
    outcome: 'Real corporate audit exposure with verified certificates',
  },
  {
    id: 'fixed-asset-audit',
    title: 'Fixed Asset Audit',
    shortTitle: 'Fixed Asset Audit',
    tag: 'Past Live Project',
    iconName: 'building',
    summary:
      'Hands-on physical asset verification, barcode/QR tagging, condition inspection, and register reconciliation for offices, campuses, and warehouses.',
    highlights: [
      'Line-by-line register matching & variance flagging',
      'Supervised field teams with QA checkpoints',
      'Audit-ready Excel & photo documentation packs',
    ],
    cities: ['Delhi NCR', 'Mumbai', 'Hyderabad', 'Jaipur', 'Ahmedabad'],
    outcome: 'Practical finance & operations resume credibility',
  },
  {
    id: 'stock-audit',
    title: 'Stock Audit',
    shortTitle: 'Stock Audit',
    tag: 'Past Live Project',
    iconName: 'package',
    summary:
      'End-to-end warehouse and retail inventory verification identifying shrinkage, damaged stock, expiry gaps, and ERP discrepancies.',
    highlights: [
      'Cycle counts across SKU categories & storage zones',
      'Real-time exception reporting to site managers',
      'Structured reconciliation sign-off summaries',
    ],
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Chennai', 'Lucknow'],
    outcome: 'Direct supply-chain & retail operations experience',
  },
  {
    id: 'market-research',
    title: 'Pan-India Market & Youth Research',
    shortTitle: 'Market Research',
    tag: 'Pan-India Track',
    iconName: 'barChart',
    summary:
      'On-ground field surveys, retail checks, focus groups, and Gen-Z sentiment studies powered by InteractUp’s diverse college network.',
    highlights: [
      'Quantitative & qualitative sample collection in 45+ cities',
      'Direct Gen-Z & young professional consumer insights',
      'Clean datasets, themes & executive insight briefs',
    ],
    cities: ['45+ Campuses', 'North', 'South', 'East', 'West'],
    outcome: 'Strategy & consumer-insight portfolio projects',
  },
  {
    id: 'campus-activation',
    title: 'Campus Activation & Youth Awareness',
    shortTitle: 'Campus Activation',
    tag: 'Pan-India Track',
    iconName: 'megaphone',
    summary:
      'High-energy product launches, awareness drives, workshops, and ambassador campaigns rolled out simultaneously across dozens of universities.',
    highlights: [
      'Turnkey campus permissions & student-lead coordination',
      'Event booths, interactive challenges & social amplification',
      'Post-campaign reach & engagement reporting',
    ],
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Chandigarh', 'Indore'],
    outcome: 'Hands-on marketing, ops & community leadership',
  },
  {
    id: 'corporate-collab',
    title: 'Corporate Collaborations & Competitions',
    shortTitle: 'Corporate Leagues',
    tag: 'Pan-India Track',
    iconName: 'handshake',
    summary:
      'End-to-end custom case leagues, national hackathons, hiring challenges, and managed speaking conclaves built for brand & talent teams.',
    highlights: [
      'Problem statement curation, judging & moderation',
      'Targeted student outreach across 6,000+ members',
      'Employer branding & pre-screened talent shortlists',
    ],
    cities: ['Pan-India Virtual', 'Hybrid Flagships', 'New Delhi'],
    outcome: 'Direct recruiter visibility & leadership showcases',
  },
];

export const INITIATIVES: Initiative[] = [
  {
    id: 'core-student',
    title: 'Core Student Community',
    subtitle: 'Mock Interviews & Contests',
    category: 'careers',
    categoryLabel: 'Careers & Hard Skills',
    accessLabel: 'Free · Open',
    description:
      'Our flagship peer ecosystem for daily career readiness, mock interviews, GD practice, resume clinics, and national student competitions.',
    highlights: ['Mock HR & case interviews', 'Peer GD & extempore rounds', 'AI & internship updates'],
    iconName: 'users',
    ctaLabel: 'Join Community',
    ctaUrl: LINKS.whatsappCommunity,
  },
  {
    id: 'professionals',
    title: 'InteractUp Professionals',
    subtitle: 'Networking & Career Moves',
    category: 'careers',
    categoryLabel: 'Careers & Hard Skills',
    accessLabel: 'Free · Open',
    description:
      'Cross-industry circles for working professionals to trade referrals, sharpen executive presence, explore savings/investments, and join city meetups.',
    highlights: ['Domain circles (Tech, Finance, Law, Med)', 'Online & offline mixers', 'Wealth & investing peer group'],
    iconName: 'briefcase',
    ctaLabel: 'Join Professionals',
    ctaUrl: LINKS.whatsappCommunity,
  },
  {
    id: 'fluency-sessions',
    title: 'Fluency & Weekend Sessions',
    subtitle: 'Soft & Interpersonal Skills',
    category: 'soft-skills',
    categoryLabel: 'Soft Skills & Stage',
    accessLabel: '100% Free',
    description:
      'Small, intimate 4-person fluency batches and weekend sessions designed to remove hesitation, improve articulation, and build effortless confidence.',
    highlights: ['Weekly 4-member coaching pods', 'Live filler-word & pacing feedback', 'Zero judgment speaking space'],
    iconName: 'mic',
    ctaLabel: 'Apply for Batch',
    ctaUrl: LINKS.formFluency,
  },
  {
    id: 'mind-nutrients',
    title: 'Mind Nutrients',
    subtitle: 'Valuations, AI & Strategy',
    category: 'careers',
    categoryLabel: 'Careers & Hard Skills',
    accessLabel: 'Invite-Only',
    description:
      'Curated weekly micro-learning circles of 6–7 builders where each member teaches a sharp 10-minute topic in AI, policy/law, valuation, or strategy.',
    highlights: ['6–7 focused peers per cohort', '10-minute peer teach-backs', 'High-signal curated decks'],
    iconName: 'brain',
    ctaLabel: 'Explore Mind Nutrients',
    targetRoute: 'nutrients',
  },
  {
    id: 'live-projects-init',
    title: 'Live Projects',
    subtitle: 'Audits, Research & Corporate',
    category: 'execution',
    categoryLabel: 'Execution & Startups',
    accessLabel: 'Application Based',
    description:
      'Real-world field execution tracks spanning mystery audits, fixed-asset checks, stock audits, Gen-Z market research, and campus activations.',
    highlights: ['Pan-India city execution', 'Verified certificates & experience', 'Corporate client exposure'],
    iconName: 'layers',
    ctaLabel: 'Apply via WhatsApp',
    ctaUrl: LINKS.whatsappDirect,
  },
  {
    id: 'inspire-talk',
    title: 'InspireTalk',
    subtitle: 'Leaders & Founders',
    category: 'soft-skills',
    categoryLabel: 'Soft Skills & Stage',
    accessLabel: 'Free · Live',
    description:
      'Candid fireside conversations and Q&As with startup founders, McKinsey/BCG alumni, policy leaders, and standout creators.',
    highlights: ['Unfiltered career & failure stories', 'Live audience Q&A slots', 'Recorded reel highlights'],
    iconName: 'sparkles',
    ctaLabel: 'View Archive',
    targetRoute: 'gallery',
  },
  {
    id: 'theatre-group',
    title: 'Theatre Group',
    subtitle: 'Stage Acting & Expression',
    category: 'soft-skills',
    categoryLabel: 'Soft Skills & Stage',
    accessLabel: 'Free · Open',
    description:
      'Unlock vocal modulation, body language, improvisation, and emotional storytelling through interactive drama workshops and monologues.',
    highlights: ['Voice projection & stage presence', 'Improv games & mock scenes', 'Collaborative storytelling'],
    iconName: 'theater',
    ctaLabel: 'Join Theatre Circle',
    ctaUrl: LINKS.whatsappCommunity,
  },
  {
    id: 'linkedin-branding',
    title: 'LinkedIn Personal Branding',
    subtitle: 'Profile & Audience Growth',
    category: 'careers',
    categoryLabel: 'Careers & Hard Skills',
    accessLabel: 'Free · Peer Lab',
    description:
      'Peer accountability pods focused on optimizing LinkedIn profiles, writing crisp hooks, documenting projects, and attracting opportunities.',
    highlights: ['Profile teardown reviews', 'Weekly writing sprints', 'Inbound recruiter strategies'],
    iconName: 'linkedin',
    ctaLabel: 'Follow InteractUp',
    ctaUrl: LINKS.linkedin,
  },
  {
    id: 'blueprint-syndicate',
    title: 'Blueprint Syndicate',
    subtitle: 'Build & Test New Ideas',
    category: 'execution',
    categoryLabel: 'Execution & Startups',
    accessLabel: 'Builder Cohort',
    description:
      'A rapid experimentation sandbox where student builders stress-test concepts, build MVPs, run campus pilots, and collect real user feedback.',
    highlights: ['Zero-to-one MVP sprints', 'Co-builder team formation', 'Honest peer critiques'],
    iconName: 'compass',
    ctaLabel: 'Open Launchpad',
    targetRoute: 'startup',
  },
  {
    id: 'startup-group',
    title: 'Start-Up Group',
    subtitle: 'Funding Expos & Summits',
    category: 'execution',
    categoryLabel: 'Execution & Startups',
    accessLabel: 'Founder Track',
    description:
      'Connect with early-stage founders, angel ecosystems, pitch-deck reviewers, and startup summits to turn validated concepts into funded ventures.',
    highlights: ['Pitch-deck submission desk', 'Co-founder matchmaking', 'Ecosystem & summit access'],
    iconName: 'rocket',
    ctaLabel: 'Open Launchpad',
    targetRoute: 'startup',
  },
  {
    id: 'connect-circle',
    title: 'Connect Circle',
    subtitle: 'Friendships & Wellbeing',
    category: 'wellness',
    categoryLabel: 'Wellness & Global',
    accessLabel: 'Free · Safe Space',
    description:
      'A warm, non-transactional sanctuary built to combat student loneliness, spark genuine friendships, and hold honest mental-wellness check-ins.',
    highlights: ['Curated small-group mixers', 'Online & city meetups', 'Supportive peer fellowship'],
    iconName: 'heart',
    ctaLabel: 'Register Free',
    ctaUrl: LINKS.formPartnerOrCircle,
  },
  {
    id: 'interactup-social',
    title: 'InteractUp Social',
    subtitle: 'Schools & Community Care',
    category: 'wellness',
    categoryLabel: 'Wellness & Global',
    accessLabel: 'Volunteer Track',
    description:
      'Extending communication mentorship, confidence workshops, and community care drives to schools, underserved youth, and social causes.',
    highlights: ['School speaking mentorship', 'Volunteer leadership hours', 'Grassroots impact drives'],
    iconName: 'handHeart',
    ctaLabel: 'See Our Impact',
    targetRoute: 'impact',
  },
  {
    id: 'international',
    title: 'InteractUp International',
    subtitle: 'Global Delegates & Summits',
    category: 'wellness',
    categoryLabel: 'Wellness & Global',
    accessLabel: 'Global Access',
    description:
      'Monthly global meetups and international delegation opportunities allowing members to test ideas, debate, and collaborate across borders.',
    highlights: ['Monthly international virtual meets', 'Global delegation readiness', 'Cross-cultural exchange'],
    iconName: 'globe',
    ctaLabel: 'Join Global Meets',
    ctaUrl: LINKS.whatsappCommunity,
  },
];

export const COLLEGE_BENEFITS: CollegeBenefit[] = [
  {
    id: 'campus-comp',
    title: 'Campus Competitions',
    tag: 'Skill & Leadership',
    description: 'Co-hosted inter-college debates, case leagues, mock presses, and extempore battles with national visibility.',
    iconName: 'trophy',
  },
  {
    id: 'rd-integration',
    title: 'R&D Integration',
    tag: 'Campus R&D',
    description: 'Applied youth research projects and collaborative innovation sandboxes tied directly to student portfolios.',
    iconName: 'flask',
  },
  {
    id: 'campus-live-projects',
    title: 'Campus Live Projects',
    tag: 'Campus Impact',
    description: 'Priority access to Pan-India mystery audits, asset audits, market surveys, and brand activation mandates.',
    iconName: 'layers',
  },
  {
    id: 'campus-internships',
    title: 'Campus Internships',
    tag: 'Career Pathways',
    description: 'Curated internship, freelancing, and leadership role pipelines shared first with partner-college students.',
    iconName: 'briefcase',
  },
  {
    id: 'intl-delegation',
    title: 'International Delegation Exposure',
    tag: 'Global Delegates',
    description: 'Cross-border monthly meets, global summits, and international idea-testing rooms for ambitious student delegates.',
    iconName: 'globe',
  },
  {
    id: 'campus-immersion',
    title: 'Campus Immersion Programs',
    tag: 'Flagship Immersions',
    description: 'Custom 2–7 day experiential learning immersions — including our flagship New Delhi Edition with workshops and city quests.',
    iconName: 'plane',
  },
  {
    id: 'evolving-benefits',
    title: 'Many Other Evolving Benefits',
    tag: 'Partner Exclusives',
    description: 'Seasonal speaker lineups, sponsor perks, custom bootcamps, and institutional collaborations shared with partner chapters.',
    iconName: 'sparkles',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-practice',
    question: 'How can I practice public speaking online for free on InteractUp?',
    answer:
      'Start right now inside our 30-Second Speaker Booth for instant impromptu prompts, then join our weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets — all 100% free for students.',
  },
  {
    id: 'faq-global',
    question: 'Can students and working professionals anywhere in the world join?',
    answer:
      'Yes! Alongside 45+ campus chapters across India, InteractUp International hosts monthly virtual global meets, and our working-professional circles welcome members across Engineering, Medical, Law, Finance, Management, Commerce, Arts & Sciences.',
  },
  {
    id: 'faq-anxiety',
    question: 'How does InteractUp help overcome stage fear and speaking anxiety?',
    answer:
      'We pair psychologically safe Connect Circles with gentle progressive rounds — starting with 30-second prompts and small 4-person fluency pods before advancing to JAM, Mock Press, Storytelling, Theatre, and national debates with supportive pace and filler-word feedback.',
  },
  {
    id: 'faq-partner',
    question: 'How can universities or companies partner with InteractUp?',
    answer:
      'Universities can launch an official Partner Chapter or book a customized New Delhi Immersion cohort. Companies and brands can collaborate on Pan-India audits, Gen-Z market research, campus activations, or sponsored national competitions via our direct partnerships WhatsApp.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'arjun',
    quote:
      'I used to freeze during 2-minute class presentations. After six weekends of impromptu rooms and friendly peer feedback, I led a case pitch in front of 200+ students without notes.',
    name: 'Arjun S.',
    role: 'MBA Student, Class of 2026',
    initials: 'AS',
    accent: 'from-brand-500 to-indigo-600',
  },
  {
    id: 'rhea',
    quote:
      'InteractUp never feels transactional like typical networking groups. Connect Circle gave me genuine friends across Delhi campuses, and the live project audits transformed my resume.',
    name: 'Rhea K.',
    role: 'Undergraduate Leader, Delhi Chapter',
    initials: 'RK',
    accent: 'from-emeraldBrand-500 to-teal-600',
  },
  {
    id: 'tanvi',
    quote:
      'Watching 6,000+ supportive peers show up for one another — from Tier-3 colleges to top metros — is special. Leading initiatives here taught me real operations, empathy, and executive presence.',
    name: 'Tanvi M.',
    role: 'Core Committee Member',
    initials: 'TM',
    accent: 'from-amber-500 to-orange-500',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Mock Press Simulation: Creator Crisis Edition',
    category: 'Debates & Battles',
    date: 'Apr 2026',
    location: 'Virtual Arena',
    summary:
      'High-energy press conference simulation testing rapid rebuttal composure, framing, and media ethics under rapid-fire audience questioning.',
    attendees: '320+ Live',
    image: '/images/card-debate.jpg',
    gradient: 'from-brand-700 via-indigo-700 to-slate-900',
  },
  {
    id: 'gal-2',
    title: 'Corporate Leaders Fireside & Casing Conclave',
    category: 'Leader Talks',
    date: 'Mar 2026',
    location: 'Pan-India Online',
    summary:
      'Strategy mentors and consulting alumni (McKinsey / BCG background) unpacking structured communication, storylining, and executive presence.',
    attendees: '500+ Delegates',
    image: '/images/hero-bg.jpg',
    gradient: 'from-slate-800 via-brand-900 to-emeraldBrand-800',
  },
  {
    id: 'gal-3',
    title: '60-Second Turncoat Highlights',
    category: 'Reels & Clips',
    date: 'May 2026',
    location: 'Instagram Reels',
    summary:
      'Bite-sized highlights of speakers flipping sides mid-sentence on sharp technology, policy, and pop-culture motions.',
    duration: '01:14 Reel',
    image: '/images/icon-speaking.jpg',
    gradient: 'from-amber-600 via-orange-600 to-rose-700',
  },
  {
    id: 'gal-4',
    title: 'Connect Circle Bengaluru Offline Mixer',
    category: 'Workshops & Meetups',
    date: 'May 2026',
    location: 'Bengaluru',
    summary:
      'An intimate Sunday afternoon of storytelling circles, icebreakers, and zero-awkwardness friendships for students and young pros.',
    attendees: '45 Builders',
    image: '/images/cta-banner.jpg',
    gradient: 'from-emeraldBrand-700 via-teal-700 to-cyan-800',
  },
  {
    id: 'gal-5',
    title: 'National Inter-College Impromptu Championship',
    category: 'Debates & Battles',
    date: 'Feb 2026',
    location: '35 Campuses',
    summary:
      'Our flagship national speaking championship bringing together 1,200+ delegates across 35 universities for knockout extempore rounds.',
    attendees: '1,200+ Delegates',
    image: '/images/card-hackathon.jpg',
    gradient: 'from-violet-700 via-purple-800 to-fuchsia-800',
  },
  {
    id: 'gal-6',
    title: 'Voice, Pause & Body Language Studio',
    category: 'Workshops & Meetups',
    date: 'Apr 2026',
    location: 'New Delhi & Online',
    summary:
      'Practical Theatre Group lab teaching breath control, intentional silences, and stage anchoring for nervous first-time speakers.',
    duration: '90m Workshop',
    image: '/images/card-immersion.jpg',
    gradient: 'from-indigo-700 via-blue-700 to-slate-900',
  },
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    name: 'Megha',
    role: 'President',
    tenure: 'Tenure 2026–2027',
    focus: 'National strategy, campus chapter growth, flagship showcases & ecosystem partnerships.',
    initials: 'M',
    color: 'from-brand-600 to-indigo-700',
  },
  {
    name: 'Nayna',
    role: 'General Secretary',
    tenure: 'Tenure 2026–2027',
    focus: 'Community operations, member experience, cross-circle coordination & program quality.',
    initials: 'N',
    color: 'from-emeraldBrand-600 to-teal-700',
  },
  {
    name: 'Nikhil',
    role: 'Core Member',
    tenure: 'Tenure 2026–2027',
    focus: 'Live projects execution, national competitions, builder outreach & community culture.',
    initials: 'NK',
    color: 'from-amber-500 to-orange-600',
  },
];

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    date: 'May 2026',
    tag: 'Live Batch',
    title: "New Fluency Chapters Open — Mon & Wed Slots",
    body: "Small 4-person certified fluency coaching pods led by Mrs. Shweta Shukla are now allocating Monday and Wednesday evening slots. Apply free to lock your seat.",
    ctaLabel: 'Apply for Fluency Batch',
    ctaUrl: LINKS.formFluency,
  },
  {
    id: 'ann-2',
    date: 'May 2026',
    tag: 'Meetup',
    title: 'Connect Circle Bengaluru Offline Meetup',
    body: 'Join fellow students, builders, and young professionals for relaxed storytelling games, peer conversations, and genuine friendships offline.',
    ctaLabel: 'Reserve Spot',
    ctaUrl: LINKS.formPartnerOrCircle,
  },
  {
    id: 'ann-3',
    date: 'May 2026',
    tag: 'Milestone',
    title: 'InteractUp Crosses 6,000+ Active Members Across 45+ Campuses',
    body: 'From Tier-3 hometowns to top metro universities, our 100% free speaking and leadership movement continues scaling with new chapters every month.',
    ctaLabel: 'Read Impact Report',
    targetRoute: 'impact',
  },
  {
    id: 'ann-4',
    date: 'May 2026',
    tag: 'Competition',
    title: '4 Live Unstop Flagships Now Accepting Registrations',
    body: 'Compete in the Nexus National Hackathon, Be a Co-Founder Challenge, The Great Debate (Delimitation), and Valuation Vanguard 2026.',
    ctaLabel: 'Browse Competitions',
    targetRoute: 'home',
  },
];

export const SPEAKER_PROMPTS = [
  'Should smartphones be completely banned inside college classrooms?',
  'Convince a panel of skeptical investors why your morning routine is a billion-dollar startup.',
  'Is AI making our generation smarter — or quietly making us worse thinkers?',
  'You are stranded on Mars with one useless superpower. Pitch why you deserve the rescue seat.',
  'Should grades ever matter more than communication skills in hiring?',
  'Give a 30-second toast celebrating the worst mistake you made this year.',
  'If you could pause time for 24 hours with no consequences, what would you learn or change?',
  'Turncoat: Start arguing FOR remote work, then switch to AGAINST halfway through!',
];

export const VERIFIED_CERTIFICATES: Record<
  string,
  { holder: string; program: string; issued: string; tier: string }
> = {
  'IU-CERT-2026-0001': {
    holder: 'Sample Verified Delegate',
    program: 'National Inter-College Impromptu Debate Championship',
    issued: 'March 2026',
    tier: 'Distinction Fellow',
  },
  'IU-CERT-2026-0142': {
    holder: 'Rhea Kapoor',
    program: 'Pan-India Mystery Audit — Live Project Track',
    issued: 'April 2026',
    tier: 'Lead Field Auditor',
  },
  'IU-CERT-2026-0288': {
    holder: 'Arjun Sharma',
    program: 'Certified Fluency & Stage Presence Cohort',
    issued: 'May 2026',
    tier: 'Honors Speaker',
  },
};

export const LEADERBOARD_PREVIEW = [
  { rank: 1, name: 'Ananya Verma', campus: 'DU · North Campus', streak: 42, blocks: 128, badge: 'Grand Orator' },
  { rank: 2, name: 'Rohan Kulkarni', campus: 'Pune · Engineering', streak: 36, blocks: 112, badge: 'Debate Captain' },
  { rank: 3, name: 'Meenakshi Iyer', campus: 'Bengaluru · Commerce', streak: 31, blocks: 98, badge: 'Impromptu Ace' },
  { rank: 4, name: 'Kabir Mehta', campus: 'Mumbai · Law', streak: 27, blocks: 86, badge: 'Case Strategist' },
  { rank: 5, name: 'Priya Nair', campus: 'Hyderabad · Medical', streak: 23, blocks: 74, badge: 'Rising Voice' },
];
