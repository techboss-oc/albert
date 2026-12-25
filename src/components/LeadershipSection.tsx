import { Calendar, MapPin } from 'lucide-react'
import Photo from './Photo'
import { SectionTag, SplitHeading, MaskReveal, Reveal } from './ui'
import type { PhotoKey } from '../data/photos'

const EVENTS: { photo: PhotoKey; color: string; when: string; title: string; role: string; where: string; note: string }[] = [
  { photo: 'gotni', color: '#13A879', when: '2025', title: 'GOTNI National Leadership Conference 2025', role: 'Rivers State representative', where: 'Nigeria', note: 'Participated as a representative of Rivers State at the national leadership conference. Exact dates to be confirmed.' },
  { photo: 'speaking', color: '#FF7138', when: 'November 2025', title: '40 Under 40 Executive CEOs and Visionary Business Leaders', role: 'Announced speaker', where: 'Port Harcourt, Rivers State', note: 'Announced as a speaker at the 40 Under 40 Executive CEOs and Visionary Business Leaders event.' },
  { photo: 'nipss', color: '#8057E8', when: 'Date to be confirmed', title: 'National Institute for Policy and Strategic Studies (NIPSS)', role: 'Speaker', where: 'Nigeria', note: 'Addressing an audience at NIPSS. Event name, date and topic will be added once confirmed.' },
]

export default function LeadershipSection() {
  return (
    <section id="leadership" className="relative overflow-hidden bg-ivory py-28 text-midnight md:py-40">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionTag n="07" label="Leadership & Public Engagement" color="#13A879" />
        <SplitHeading text="IDEAS THAT MOVE BUSINESS FORWARD." className="max-w-5xl text-[clamp(2.6rem,7vw,6.4rem)]" />
        <div className="mt-16 space-y-20">
          {EVENTS.map((e, i) => (
            <article key={e.title} className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${i % 2 ? 'lg:[&>div:first-child]:order-2' : ''}`}>
              <MaskReveal from="left">
                <div className="relative">
                  <Photo k={e.photo} tone={e.color} className="aspect-[4/3] rounded-3xl" position="center 30%" />
                  <span className="absolute -bottom-4 left-6 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest text-midnight" style={{ background: e.color }}>{e.when}</span>
                </div>
              </MaskReveal>
              <Reveal>
                <p className="eyebrow" style={{ color: e.color }}>{e.role}</p>
                <h3 className="display mt-3 text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[0.95]">{e.title}</h3>
                <p className="mt-5 max-w-lg text-charcoal/80">{e.note}</p>
                <div className="mt-6 flex flex-wrap gap-5 text-sm text-charcoal/70">
                  <span className="flex items-center gap-2"><Calendar className="h-4 w-4" aria-hidden />{e.when}</span>
                  <span className="flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden />{e.where}</span>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
        <div className="mt-20 grid gap-4 sm:grid-cols-2">
          <Photo k="eventA" tone="#8057E8" className="aspect-[16/9] rounded-3xl" />
          <Photo k="eventB" tone="#FF7138" className="aspect-[16/9] rounded-3xl" />
        </div>
        <p className="mt-6 text-xs text-charcoal/60">Only publicly announced participation is listed. No awards are claimed.</p>
      </div>
    </section>
  )
}

