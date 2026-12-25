import type { PhotoKey } from './photos'

export const LINKS = {
  linkedin: 'https://ng.linkedin.com/in/olugu-albert-chiemele-2484a574',
  billionshomz: 'https://www.facebook.com/billionshomzproperties/',
}

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'real-estate', label: 'Real Estate' },
  { id: 'workbooth', label: 'WorkBooth' },
  { id: 'mindset', label: 'Mindset' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'journey', label: 'Journey' },
  { id: 'archive', label: 'Archive' },
  { id: 'contact', label: 'Contact' },
]

export type Venture = {
  id: string
  name: string
  short: string
  color: string
  kind: string
  blurb: string
  tags: string[]
  photo: PhotoKey
  phrase?: string
  pending?: boolean
  x: number
  y: number
}

export const VENTURES: Venture[] = [
  {
    id: 'billionshomz', name: 'BillionsHomz Properties', short: 'BillionsHomz', color: '#FF7138', kind: 'Real estate',
    blurb: 'A real estate business associated with property sales, development and investment opportunities. Its public positioning centres on affordable luxury, property ownership and investment.',
    tags: ['Property sales', 'Development', 'Investment', 'Affordable luxury'], photo: 'bhHero', x: 50, y: 10,
  },
  {
    id: 'workbooth', name: 'WorkBooth', short: 'WorkBooth', color: '#8057E8', kind: 'Workspace',
    blurb: 'A coworking and workspace venture in Port Harcourt, associated with modern work environments, productivity and flexible workspace solutions.',
    tags: ['Coworking', 'Private offices', 'Conference rooms', 'Podcast studio', 'Creative studio'], photo: 'wbCowork', x: 88, y: 34,
  },
  {
    id: 'farm-city', name: 'Billions Farm City', short: 'Farm City', color: '#13A879', kind: 'Agriculture',
    blurb: 'An agricultural venture associated with productive land and oil palm plantation development.',
    tags: ['Productive land', 'Oil palm', 'Plantation development'], photo: 'fcAerial', phrase: 'Building value beyond the city.', x: 78, y: 82,
  },
  {
    id: 'opulent-foods', name: 'Opulent Foods', short: 'Opulent Foods', color: '#FF7138', kind: 'Food business',
    blurb: 'Publicly listed as an associated business interest. Further details will be added once verified information and photography are supplied.',
    tags: ['Associated interest'], photo: 'foods', pending: true, x: 22, y: 82,
  },
  {
    id: 'opulent-travels', name: 'Opulent Travels Ltd', short: 'Opulent Travels', color: '#8057E8', kind: 'Travel',
    blurb: 'Publicly listed as an associated business interest. Services and destinations will be shown only once they are verified.',
    tags: ['Associated interest'], photo: 'travels', pending: true, x: 12, y: 34,
  },
  {
    id: 'business-lens', name: 'Business Lens', short: 'Business Lens', color: '#13A879', kind: 'Consulting & podcast',
    blurb: 'A business consulting and podcast platform described in a public leadership introduction as providing strategic insights for startup founders, CEOs, executives and entrepreneurs.',
    tags: ['Consulting', 'Podcast', 'Founders & CEOs'], photo: 'lens', x: 50, y: 50,
  },
]

export const REAL_ESTATE = [
  { t: 'Property sales', d: 'Helping buyers find and secure property with clarity.', c: '#FF7138', p: 'bhHero' },
  { t: 'Land ownership', d: 'Land as a foundation for generational value.', c: '#13A879', p: 'bhLand' },
  { t: 'Real estate development', d: 'Turning plots and plans into places people want to own.', c: '#8057E8', p: 'bhOffice' },
  { t: 'Property investment', d: 'Opportunities framed around long-term thinking.', c: '#FF7138', p: 'bhHero' },
  { t: 'Agricultural land', d: 'Productive land opportunities beyond the city edge.', c: '#13A879', p: 'fcLand' },
  { t: 'Documentation & due diligence', d: 'Ownership is only as strong as its paperwork.', c: '#8057E8', p: 'bhDocs' },
] as const

export const WORKBOOTH = [
  { t: 'Modern coworking', d: 'Shared desks for focus, momentum and community.', p: 'wbCowork' },
  { t: 'Private offices', d: 'Quiet, dedicated rooms for teams that need their own door.', p: 'wbOffice' },
  { t: 'Conference & meetings', d: 'Rooms built for decisions, pitches and client conversations.', p: 'wbConference' },
  { t: 'Podcast studio', d: 'A space to record ideas and share conversations.', p: 'wbPodcast' },
  { t: 'Photo & video studio', d: 'A creative studio for content, brand and storytelling.', p: 'wbCreative' },
  { t: 'Flexible collaboration', d: 'Open, adaptable areas that work around how you work.', p: 'wbMeeting' },
] as const

export const INSIGHTS = [
  { n: '01', t: 'Sustainable growth', d: 'Growth that outlasts the launch is built on structure, not noise.' },
  { n: '02', t: 'Strategic thinking', d: 'Choosing what not to do is as strategic as choosing what to do.' },
  { n: '03', t: 'Organisational structure', d: 'Clear roles and accountability let a business run beyond its founder.' },
  { n: '04', t: 'Leadership', d: 'Leaders set direction, then build the people and systems that carry it.' },
  { n: '05', t: 'Innovation', d: 'New ideas earn their place when they solve real problems for real customers.' },
  { n: '06', t: 'Building systems', d: 'Repeatable processes turn effort into dependable results.' },
  { n: '07', t: 'Business development', d: 'Opportunity is created by relationships, research and consistent follow-through.' },
  { n: '08', t: 'Long-term thinking', d: 'Value compounds for those who plan in years, not weeks.' },
]

export const GALLERY: { p: PhotoKey; cap: string; cat: string; h: string }[] = [
  { p: 'heroPortrait', cap: 'Portrait', cat: 'Portraits', h: 'aspect-[3/4]' },
  { p: 'gotni', cap: 'GOTNI National Leadership Conference 2025', cat: 'Events', h: 'aspect-[4/3]' },
  { p: 'bhHero', cap: 'BillionsHomz — architecture', cat: 'Property', h: 'aspect-[4/5]' },
  { p: 'wbCowork', cap: 'WorkBooth — coworking', cat: 'WorkBooth', h: 'aspect-square' },
  { p: 'nipss', cap: 'Speaking at the National Institute for Policy and Strategic Studies (NIPSS)', cat: 'Events', h: 'aspect-[3/4]' },
  { p: 'graduation', cap: 'Graduation day', cat: 'Portraits', h: 'aspect-[3/4]' },
  { p: 'speaking', cap: '40 Under 40 — Port Harcourt, Nov 2025', cat: 'Events', h: 'aspect-[3/4]' },
  { p: 'fcAerial', cap: 'Billions Palm City — oil palm plantation', cat: 'Property', h: 'aspect-square' },
  { p: 'fcAlbert', cap: 'Albert Chiemele Olugu at Billions Palm City', cat: 'Business', h: 'aspect-square' },
  { p: 'fcLand', cap: 'Billions Palm City — seedling irrigation', cat: 'Property', h: 'aspect-square' },
  { p: 'fcHarvest', cap: 'Billions Palm City — oil palm harvest', cat: 'Property', h: 'aspect-square' },
  { p: 'atBillionsHomz', cap: 'At BillionsHomz', cat: 'Business', h: 'aspect-[4/5]' },
  { p: 'wbPodcast', cap: 'WorkBooth — podcast studio', cat: 'WorkBooth', h: 'aspect-[4/3]' },
  { p: 'casualPortrait', cap: 'Portrait — in conversation', cat: 'Portraits', h: 'aspect-[3/4]' },
  { p: 'bhLand', cap: 'Land development', cat: 'Property', h: 'aspect-square' },
  { p: 'eventA', cap: 'Business appearance', cat: 'Events', h: 'aspect-[4/5]' },
  { p: 'wbConference', cap: 'WorkBooth — conference room', cat: 'WorkBooth', h: 'aspect-[4/3]' },
]

