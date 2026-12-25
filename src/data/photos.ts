// Central photo manifest. Drop real, rightfully-sourced files at these paths and they appear automatically.
// Until then every slot renders a clearly labelled placeholder (see Photo.tsx).
export type Slot = { src: string; alt: string; label: string }
const s = (src: string, alt: string, label: string): Slot => ({ src, alt, label })

export const PHOTOS = {
  // Albert — authentic portraits only. NEVER substitute stock or AI faces.
  heroPortrait: s('/images/albert/albert-portrait-hero.jpg', 'Portrait of Albert Chiemele Olugu', 'Hero portrait'),
  aboutPortrait: s('/images/albert/albert-portrait-about.jpg', 'Albert Chiemele Olugu, Nigerian entrepreneur and business executive', 'About portrait'),
  casualPortrait: s('/images/albert/albert-portrait-casual.jpg', 'Albert Chiemele Olugu in a relaxed professional setting', 'Second portrait'),
  closingPortrait: s('/images/albert/albert-portrait-closing.jpg', 'Large portrait of Albert Chiemele Olugu', 'Closing portrait'),
  atWorkbooth: s('/images/albert/albert-at-workbooth.jpg', 'Albert Chiemele Olugu at WorkBooth, Port Harcourt', 'Albert at WorkBooth'),
  atBillionsHomz: s('/images/albert/albert-at-billionshomz.jpg', 'Albert Chiemele Olugu at BillionsHomz Properties', 'Albert at BillionsHomz'),
  floatA: s('/images/albert/albert-detail-office.jpg', 'Albert Chiemele Olugu in an office environment', 'Office detail'),
  floatB: s('/images/albert/albert-detail-event.jpg', 'Albert Chiemele Olugu at a business event', 'Event detail'),
  graduation: s('/images/albert/albert-graduation.jpg', 'Albert Chiemele Olugu in academic gown holding a certificate on a red carpet', 'Graduation'),
  nipss: s('/images/events/nipss-speaking.jpg', 'Albert Chiemele Olugu speaking at the National Institute for Policy and Strategic Studies (NIPSS)', 'NIPSS — speaking'),
  // BillionsHomz
  bhFlyerA: s('/images/billionshomz/billionshomz-flyer-prestige-gardens-estate.jpg', 'BillionsHomz promotional flyer: Prestige Gardens Estate', 'Prestige Gardens Estate flyer'),
  bhFlyerB: s('/images/billionshomz/billionshomz-flyer-billions-court.jpg', 'BillionsHomz promotional flyer: Billions Court', 'Billions Court flyer'),
  bhHero: s('/images/billionshomz/billionshomz-property-architecture.jpg', 'BillionsHomz Properties architectural photograph', 'BillionsHomz architecture'),
  bhLand: s('/images/billionshomz/billionshomz-land-development.jpg', 'BillionsHomz land development', 'Land development'),
  bhOffice: s('/images/billionshomz/billionshomz-office.jpg', 'BillionsHomz Properties office', 'BillionsHomz office'),
  bhDocs: s('/images/billionshomz/billionshomz-documentation.jpg', 'Property documentation and due diligence', 'Documentation'),
  // WorkBooth
  wbFlyerA: s('/images/workbooth/workbooth-flyer-december.jpg', 'WorkBooth promotional flyer: December', 'WorkBooth December flyer'),
  wbFlyerB: s('/images/workbooth/workbooth-flyer-event-hosting.jpg', 'WorkBooth promotional flyer: event hosting', 'WorkBooth event hosting flyer'),
  wbCowork: s('/images/workbooth/workbooth-coworking-space.jpg', 'WorkBooth coworking space', 'Coworking space'),
  wbOffice: s('/images/workbooth/workbooth-private-office.jpg', 'WorkBooth private office', 'Private office'),
  wbConference: s('/images/workbooth/workbooth-conference-room.jpg', 'WorkBooth conference room', 'Conference room'),
  wbPodcast: s('/images/workbooth/workbooth-podcast-studio.jpg', 'WorkBooth podcast studio', 'Podcast studio'),
  wbCreative: s('/images/workbooth/workbooth-creative-studio.jpg', 'WorkBooth photography and video studio', 'Creative studio'),
  wbMeeting: s('/images/workbooth/workbooth-collaboration-area.jpg', 'WorkBooth meeting and collaboration space', 'Collaboration area'),
  // Farm City / Billions Palm City
  fcAerial: s('/images/farm-city/billions-palm-city-plantation.webp', 'Oil palm plantation rows at Billions Palm City', 'Billions Palm City — plantation'),
  fcLand: s('/images/farm-city/billions-palm-city-irrigation.webp', 'Irrigated oil palm seedling nursery at Billions Palm City', 'Billions Palm City — irrigation nursery'),
  fcAlbert: s('/images/farm-city/billions-palm-city-albert-field.webp', 'Albert Chiemele Olugu at Billions Palm City holding an oil palm seedling', 'Albert at Billions Palm City'),
  fcHarvest: s('/images/farm-city/billions-palm-city-harvest.webp', 'Fresh oil palm fruit bunches harvested into baskets', 'Oil palm harvest'),
  // Associated interests (temporary editorial placeholders until verified imagery is supplied)
  foods: s('/images/placeholders/opulent-foods-editorial.jpg', 'Opulent Foods visual placeholder', 'Opulent Foods (awaiting verified imagery)'),
  travels: s('/images/placeholders/opulent-travels-editorial.jpg', 'Opulent Travels visual placeholder', 'Opulent Travels (awaiting verified imagery)'),
  lens: s('/images/business-lens/business-lens-podcast.jpg', 'Business Lens podcast and business editorial', 'Business Lens podcast'),
  // Events
  gotni: s('/images/events/gotni-national-leadership-conference-2025.jpg', 'Albert Chiemele Olugu at the GOTNI National Leadership Conference 2025', 'GOTNI Conference 2025'),
  speaking: s('/images/events/40-under-40-port-harcourt-speaking-nov-2025.jpg', 'Albert Chiemele Olugu speaking at the 40 Under 40 event, Port Harcourt', '40 Under 40 — speaking'),
  eventA: s('/images/events/business-event-appearance-01.jpg', 'Albert Chiemele Olugu at a business event', 'Business event'),
  eventB: s('/images/events/leadership-conversation-01.jpg', 'Leadership conversation featuring Albert Chiemele Olugu', 'Leadership conversation'),
} satisfies Record<string, Slot>

export type PhotoKey = keyof typeof PHOTOS

