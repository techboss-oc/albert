import { useEffect, useRef, useState } from 'react'
import { ImageOff } from 'lucide-react'
import { PHOTOS, type PhotoKey } from '../data/photos'

type Props = {
  k: PhotoKey
  className?: string
  imgClassName?: string
  eager?: boolean
  tone?: string
  position?: string
}

/** Real photo when the file exists; otherwise a polished, clearly-labelled placeholder. */
export default function Photo({ k, className = '', imgClassName = '', tone = '#8057E8', position = 'center' }: Props) {
  const slot = PHOTOS[k]
  const ref = useRef<HTMLImageElement>(null)
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading')

  useEffect(() => {
    const img = ref.current
    if (!img) return
    if (img.complete) {
      setState(img.naturalWidth > 0 ? 'ok' : 'missing')
    } else {
      setState('loading')
    }
  }, [slot.src])

  const hasPos = /\b(absolute|fixed|sticky)\b/.test(className)
  const hasBg = /\bbg-/.test(className)

  return (
    <div className={`${hasPos ? '' : 'relative'} overflow-hidden ${hasBg ? '' : 'bg-midnight'} ${className}`} data-photo={k} data-state={state}>
      {state !== 'ok' && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center"
          style={{ background: `radial-gradient(120% 90% at 30% 20%, ${tone}66, transparent 60%), linear-gradient(160deg, #1b2347, #10162F)` }}
          role={state === 'missing' ? 'img' : undefined}
          aria-label={state === 'missing' ? `${slot.alt} — photo pending` : undefined}
        >
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#fff2 1px,transparent 1px),linear-gradient(90deg,#fff2 1px,transparent 1px)', backgroundSize: '28px 28px' }} />
          {state === 'missing' && (
            <>
              <ImageOff className="relative h-5 w-5 opacity-70" aria-hidden />
              <span className="eyebrow relative !text-[0.6rem] opacity-90">Photo pending</span>
              <span className="relative max-w-[90%] break-all font-mono text-[0.58rem] leading-tight opacity-60">{slot.src}</span>
            </>
          )}
        </div>
      )}
      <img
        ref={ref}
        src={slot.src}
        alt={state === 'missing' ? '' : slot.alt}
        loading="eager"
        decoding="async"
        onLoad={() => setState('ok')}
        onError={() => setState('missing')}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${state === 'ok' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        style={{ objectPosition: position }}
        draggable={false}
      />
    </div>
  )
}

