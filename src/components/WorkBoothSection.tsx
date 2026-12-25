import { useEffect, useRef } from 'react'
import Photo from './Photo'
import { SectionTag, SplitHeading } from './ui'
import { WORKBOOTH } from '../data/content'
import { gsap, prefersReduced } from '../lib/smooth'
import { PHOTOS, type PhotoKey } from '../data/photos'

export default function WorkBoothSection() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReduced()) return
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      // Albert -> WorkBooth scrubbed transition (portrait dissolves/clips into the space)
      gsap.timeline({ scrollTrigger: { trigger: '.wb-morph', start: 'top top', end: '+=120%', scrub: 0.6, pin: true } })
        .fromTo('.wb-space', { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', ease: 'none' }, 0)
        .fromTo('.wb-albert', { scale: 1 }, { scale: 1.25, ease: 'none' }, 0)
        .fromTo('.wb-caption-a', { opacity: 1, y: 0 }, { opacity: 0, y: -40 }, 0.2)
        .fromTo('.wb-caption-b', { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 0.6)
      mm.add('(min-width: 768px)', () => {
        const t = track.current!
        const dist = () => t.scrollWidth - window.innerWidth
        gsap.to(t, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.wb-h', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } })
      })
    }, root)
    return () => { ctx.revert(); mm.revert() }
  }, [])

  return (
    <section id="workbooth" ref={root} className="relative bg-midnight">
      <div className="wb-morph relative h-[100svh] overflow-hidden">
        <div className="wb-albert absolute inset-0"><Photo k="atWorkbooth" tone="#8057E8" className="h-full w-full" position="center 25%" /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-midnight/50" />
        <div className="wb-space absolute inset-0"><Photo k="wbCowork" tone="#8057E8" className="h-full w-full" /><div className="absolute inset-0 bg-violet/30 mix-blend-multiply" /></div>
        <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1500px] px-5 pb-14 md:px-10">
          <SectionTag n="05" label="WorkBooth" color="#8057E8" />
          <p className="wb-caption-a eyebrow text-ivory/80">The builder…</p>
          <p className="wb-caption-b editorial absolute bottom-14 text-2xl md:text-4xl">…and the space where ideas get built.</p>
        </div>
      </div>

      <div className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <SplitHeading text="WHERE IDEAS MEET PRODUCTIVITY." className="max-w-5xl text-[clamp(2.6rem,7vw,6.4rem)]" />
          <p className="mt-6 max-w-2xl text-ivory/75">WorkBooth is a coworking and workspace venture in Port Harcourt, associated with modern work environments, productivity and flexible workspace solutions.</p>
        </div>
      </div>

      <div className="wb-h relative md:flex md:h-[100svh] md:items-center md:overflow-hidden">
        <div ref={track} className="flex flex-col gap-6 px-5 pb-24 md:w-max md:flex-row md:gap-8 md:px-[8vw] md:pb-0">
          {WORKBOOTH.map((w, i) => (
            <figure key={w.t} className="group relative h-[26rem] overflow-hidden rounded-3xl md:h-[70vh] md:w-[34vw] md:min-w-[26rem] md:shrink-0" data-hover>
              <Photo k={w.p as PhotoKey} position={w.p === 'wbMeeting' ? 'center 80%' : 'center'} tone={['#8057E8', '#FF7138', '#13A879'][i % 3]} className="absolute inset-0 h-full w-full transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/10 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-7">
                <span className="font-mono text-sm text-violet">0{i + 1}</span>
                <h3 className="display mt-1 text-3xl">{w.t}</h3>
                <p className="mt-2 text-sm text-ivory/75">{w.d}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <p className="eyebrow text-violet">From WorkBooth</p>
          <h3 className="display mt-3 text-[clamp(2rem,4.5vw,4rem)]">Cowork like a boss</h3>
          <p className="mt-3 max-w-xl text-sm text-ivory/60">Promotional flyers supplied by WorkBooth. Rates and offers are as printed and may have changed — please confirm directly with WorkBooth.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {(['wbFlyerA', 'wbFlyerB'] as PhotoKey[]).map((k, i) => (
              <a key={k} href={PHOTOS[k].src} target="_blank" rel="noopener noreferrer" aria-label={`View full size: ${PHOTOS[k].label}`} data-hover className="group block overflow-hidden rounded-3xl border border-ivory/15 bg-ivory/5 p-3 transition hover:border-violet">
                <Photo k={k} tone="#8057E8" className={`${i === 0 ? 'aspect-square' : 'aspect-[16/9]'} w-full rounded-2xl`} imgClassName="!object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

