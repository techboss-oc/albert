import { useRef, type ReactNode, type MouseEvent } from 'react'
import { motion, useInView, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { scrollToId } from '../lib/smooth'

/** Masked word-by-word headline reveal */
export function SplitHeading({ text, className = '', as: Tag = 'h2' }: { text: string; className?: string; as?: 'h1' | 'h2' | 'h3' }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-12% 0px' })
  const reduce = useReducedMotion()
  const M = motion[Tag] as typeof motion.h2
  return (
    <M ref={ref as never} className={`display ${className}`} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: '110%' }}
            animate={inView || reduce ? { y: 0 } : undefined}
            transition={{ duration: 0.9, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </M>
  )
}

export function Reveal({ children, delay = 0, className = '', y = 40 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Image mask reveal (clip-path wipe) */
export function MaskReveal({ children, className = '', from = 'bottom' }: { children: ReactNode; className?: string; from?: 'bottom' | 'left' }) {
  const reduce = useReducedMotion()
  const hidden = from === 'left' ? 'inset(0 100% 0 0)' : 'inset(100% 0 0 0)'
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: hidden }}
      whileInView={{ clipPath: 'inset(0 0 0 0)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 1.0, ease: [0.77, 0, 0.175, 1] }}
    >
      {children}
    </motion.div>
  )
}

type BtnProps = { children: ReactNode; to?: string; href?: string; onClick?: () => void; variant?: 'solid' | 'ghost'; type?: 'button' | 'submit'; disabled?: boolean; className?: string }
export function MagneticButton({ children, to, href, onClick, variant = 'solid', type = 'button', disabled, className = '' }: BtnProps) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16 }), sy = useSpring(y, { stiffness: 220, damping: 16 })
  const reduce = useReducedMotion()
  const move = (e: MouseEvent<HTMLElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28)
  }
  const leave = () => { x.set(0); y.set(0) }
  const cls = `group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors disabled:opacity-50 ${
    variant === 'solid' ? 'bg-ember text-midnight hover:bg-ivory' : 'border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10'
  } ${className}`
  const common = { onMouseMove: move, onMouseLeave: leave, style: { x: sx, y: sy }, className: cls }
  if (href) return <motion.a {...common} href={href} target="_blank" rel="noopener noreferrer">{children}</motion.a>
  return (
    <motion.button
      {...common}
      type={type}
      disabled={disabled}
      onClick={() => { onClick?.(); if (to) scrollToId(to) }}
    >
      {children}
    </motion.button>
  )
}

export function SectionTag({ n, label, color = '#FF7138' }: { n: string; label: string; color?: string }) {
  return (
    <div className="eyebrow mb-6 flex items-center gap-4" style={{ color }}>
      <span className="font-mono">{n}</span>
      <span className="h-px w-12" style={{ background: color }} />
      <span>{label}</span>
    </div>
  )
}

