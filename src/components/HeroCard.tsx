import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'

const contactRows = [
  { label: 'Email', value: 'lekliruben@gmail.com', href: 'mailto:lekliruben@gmail.com' },
  { label: 'LinkedIn', value: 'in/ruben-lekli-qnt123', href: 'https://www.linkedin.com/in/ruben-lekli-qnt123/' },
  { label: 'GitHub', value: 'ruben0262', href: 'https://github.com/ruben0262' },
]

const cardFaceClass =
  'absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 p-[5vw] md:rounded-3xl md:p-10 ' +
  '[backface-visibility:hidden] bg-[linear-gradient(145deg,#161616_0%,#0b0b0b_55%,#131313_100%)] ' +
  'shadow-[0_20px_45px_-25px_rgba(0,0,0,0.9)]'

// The card keeps its 8:5 business-card shape at every width. Below md it is 86vw
// wide, so type and spacing there are in vw and the card scales like a real card
// instead of growing tall; from md up it uses the fixed desktop sizes. The clamp
// minimums sit at the 280px (folded phone) size so nothing clips on tiny screens.
const cardSmallText = 'text-[clamp(7px,2.6vw,12px)] md:text-xs'
const cardMonogram = 'font-serif text-[clamp(11px,4vw,18px)] leading-none tracking-tight text-paper/80 md:text-lg md:leading-7'

export default function HeroCard() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })
  // Stiff enough to stay under the finger (the old 80/18 spring took ~0.45s to
  // catch up, which read as lag), still damped enough to absorb scroll jitter.
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 })

  // Spans almost the whole pin. The old [0.05, 0.8] window left the last 20% of
  // the pin (~270px) with nothing animating — the page read as stuck. Shortening
  // the section and widening the window keeps the flip's scroll-per-degree close
  // to what it was while removing the dead scroll entirely.
  const rotateY = useTransform(progress, [0.04, 0.92], [0, 180])
  const sheenX = useTransform(progress, [0, 1], ['-60%', '160%'])
  // Only visible mid-flip; at rest the light slab would sit awkwardly on the static card
  const sheenOpacity = useTransform(progress, [0.03, 0.15, 0.85, 0.95], [0, 1, 1, 0])
  // Derived from the sprung value: keeps the update on the JS path, since the
  // raw scroll value gets promoted to a native ScrollTimeline that mismeasures
  // this pinned section.
  const hintOpacity = useTransform(progress, [0.02, 0.12], [1, 0])

  return (
    <section ref={containerRef} id="intro" className="relative h-[220svh]">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
          style={{ perspective: 1400 }}
          className="w-[min(86vw,680px)]"
        >
          <motion.div
            style={{ rotateY, transformStyle: 'preserve-3d' }}
            className="relative aspect-[8/5] w-full"
          >
            {/* ── Front face ─────────────────────── */}
            <div className={cardFaceClass}>
              <div className="flex items-start justify-between">
                <span className={`${cardSmallText} uppercase tracking-[0.35em] text-mist`}>Calling Card</span>
                <span className={cardMonogram}>RL</span>
              </div>

              <div>
                <p className="mb-[1.5vw] text-[clamp(6px,2.3vw,12px)] uppercase tracking-[0.2em] text-mist md:mb-4 md:text-xs md:tracking-[0.3em]">
                  AI Software Engineer · Quant Developer
                </p>
                <h1 className="text-[clamp(19px,6.8vw,60px)] font-semibold leading-[1.1] tracking-tight md:text-6xl md:leading-none">Ruben Lekli</h1>
                <p className="mt-[1.5vw] max-w-md text-[clamp(7.5px,2.75vw,16px)] leading-snug text-mist md:mt-4 md:text-base md:leading-relaxed">
                  For over half a decade, building, managing, and maintaining
                  production software, from AI-powered applications and workflow
                  infrastructure to data pipelines and quant-dev tools.
                </p>
              </div>

              <div className={`flex items-center justify-between ${cardSmallText} text-mist`}>
                <span>rubenlekli.com</span>
                {/* <span className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Available for work
                </span> */}
              </div>

              {/* Moving gloss sheen */}
              <motion.div
                aria-hidden="true"
                style={{ x: sheenX, opacity: sheenOpacity }}
                className="pointer-events-none absolute inset-y-0 w-1/3 rotate-[8deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
              />
            </div>

            {/* ── Back face ──────────────────────── */}
            <div className={cardFaceClass} style={{ transform: 'rotateY(180deg)' }}>
              <div className="flex items-start justify-between">
                <span className={`${cardSmallText} uppercase tracking-[0.35em] text-mist`}>Contact</span>
                <span className={cardMonogram}>RL</span>
              </div>

              <ul className="space-y-[2.5vw] md:space-y-4">
                {contactRows.map((row) => (
                  <li key={row.label}>
                    <a
                      href={row.href}
                      target={row.href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noreferrer"
                      className="group flex items-baseline justify-between gap-4 border-b border-white/10 pb-[1.5vw] md:pb-2"
                    >
                      <span className="text-[clamp(6.5px,2.4vw,11px)] uppercase tracking-[0.25em] text-mist md:text-[11px]">
                        {row.label}
                      </span>
                      <span className="truncate text-[clamp(9.5px,3.4vw,16px)] text-paper/90 transition-colors group-hover:text-paper md:text-base">
                        {row.value} ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className={`flex items-center justify-between ${cardSmallText} text-mist`}>
                <span className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Available for work
                </span>
                <span>rubenlekli.com</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.p
          style={{ opacity: hintOpacity }}
          className="mt-8 flex items-center gap-3 sm:mt-10 text-xs uppercase tracking-[0.3em] text-mist"
        >
          Scroll to flip the card
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            ↓
          </motion.span>
        </motion.p>
      </div>
    </section>
  )
}
