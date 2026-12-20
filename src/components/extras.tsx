import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { REVIEWS } from "../data/data";
import { cn } from "../utils/cn";

/* ── Gold scroll-progress bar ─────────────────────────────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 240, damping: 32, restDelta: 0.001 });
  return (
    <motion.div aria-hidden="true" style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-gold via-gold to-gold-dark" />
  );
}

/* ── Infinite destination marquee ─────────────────────────── */
export function Marquee({ items, label }: { items: string[]; label?: string }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-beige bg-ivory py-6 dark:border-white/10 dark:bg-[#171a18]" aria-label={label}>
      <div className="marquee flex w-max items-center">
        {row.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center" aria-hidden={i >= items.length}>
            <span className="font-display whitespace-nowrap px-6 text-2xl italic text-charcoal/65 dark:text-ivory/65 sm:text-[28px]">{t}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
      <span className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ivory to-transparent dark:from-[#171a18] sm:w-32" />
      <span className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ivory to-transparent dark:from-[#171a18] sm:w-32" />
    </div>
  );
}

/* ── Animated count-up number ─────────────────────────────── */
export function CountUp({ to, decimals = 0, duration = 1500, prefix = "", suffix = "" }:
  { to: number; decimals?: number; duration?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setVal(to); return; }
    let raf = 0; const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setVal(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);
  return <span ref={ref}>{prefix}{val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}

/* ── Editorial testimonial carousel ───────────────────────── */
export function TestimonialCarousel({ items }: { items: typeof REVIEWS }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const total = items.length;
  useEffect(() => {
    if (paused || reduce || total < 2) return;
    const t = setInterval(() => setI(v => (v + 1) % total), 6500);
    return () => clearInterval(t);
  }, [paused, reduce, total]);
  const r = items[i];
  if (!r) return null;
  return (
    <div className="relative mx-auto max-w-4xl" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative min-h-[340px] rounded-[2rem] border border-white/15 bg-white/[0.06] px-7 py-10 backdrop-blur-sm sm:min-h-[320px] sm:px-12 sm:py-12">
        <Quote className="text-gold" size={34} fill="currentColor" />
        <AnimatePresence mode="wait">
          <motion.blockquote key={r.id}
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.45 }}>
            <p className="font-display mt-5 text-[26px] leading-[1.35] text-white sm:text-[32px]">“{r.title}”</p>
            <p className="mt-4 text-[15px] leading-[1.8] text-white/70">{r.text}</p>
            <footer className="mt-7 flex flex-wrap items-center gap-4">
              <img src={r.avatar} alt="" className="h-12 w-12 rounded-full object-cover ring-2 ring-gold/50"/>
              <span>
                <span className="block text-sm font-semibold text-white">{r.guest}</span>
                <span className="block text-[12.5px] text-white/55">{r.country} · {r.hotel}, {r.destination}</span>
              </span>
              <span className="ml-auto flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1.5 text-[12px] font-bold text-gold">
                <Star size={12} fill="currentColor"/> {r.rating.toFixed(1)} / 10
              </span>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button onClick={() => setI((i - 1 + total) % total)} aria-label="Previous review"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-gold hover:text-gold"><ChevronLeft size={17}/></button>
        <div className="flex items-center gap-2">
          {items.slice(0, 7).map((item, n) => (
            <button key={item.id} onClick={() => setI(n)} aria-label={`Show review ${n+1}`} aria-current={i===n}
              className={cn("h-1.5 rounded-full transition-all", i===n ? "w-8 bg-gold" : "w-3 bg-white/30 hover:bg-white/60")}/>
          ))}
        </div>
        <button onClick={() => setI((i + 1) % total)} aria-label="Next review"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-gold hover:text-gold"><ChevronRight size={17}/></button>
      </div>
      <p className="mt-3 text-center text-[11px] uppercase tracking-[0.2em] text-white/45">Sample demonstration reviews</p>
    </div>
  );
}

/* ── Comparison-free value tiles ──────────────────────────── */
export function StatTile({ value, decimals = 0, suffix = "", label, note }:
  { value: number; decimals?: number; suffix?: string; label: string; note?: string }) {
  return (
    <div className="text-center">
      <p className="font-display text-[52px] leading-none text-gold sm:text-[64px]">
        <CountUp to={value} decimals={decimals} suffix={suffix}/>
      </p>
      <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white/60">{label}</p>
      {note && <p className="mt-1 text-[12px] text-white/40">{note}</p>}
    </div>
  );
}


