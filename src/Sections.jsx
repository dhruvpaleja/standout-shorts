import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SHORTS, NEXT } from "./shorts.js";
import { Reveal, easeOut, Arrow } from "./motion.jsx";

const SO = "https://standout.work";

export function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 30));
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-deep px-4 py-1.5 text-center text-[11px] text-white/90 sm:text-[12px]">Concept by Dhruv Paleja · not Standout's official site</div>
      <motion.nav animate={{ backgroundColor: solid ? "rgba(247,246,241,0.88)" : "rgba(247,246,241,0)", borderColor: solid ? "#dbe1de" : "rgba(219,225,222,0)" }} className="border-b backdrop-blur-[12px]">
        <div className="mx-auto flex h-[60px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5 text-[17px] font-semibold"><img src="./media/standout-mark.png" alt="" className="h-7 w-7 rounded-[7px]" />Standout</a>
          <div className="flex items-center gap-1 text-[14px]">
            <a href="#watch" className="hidden px-3 py-2 text-mute transition hover:text-ink md:block">Watch</a>
            <a href="#next" className="hidden px-3 py-2 text-mute transition hover:text-ink md:block">Next hooks</a>
            <a href={SO} className="ml-2 rounded-full bg-deep px-4 py-2 font-medium text-white transition hover:bg-deep2">Join</a>
          </div>
        </div>
      </motion.nav>
    </header>
  );
}

const LOGOS = ["perplexity", "vercel", "notion", "figma", "replit", "linear", "stripe", "anthropic"];
export function Logos() {
  const row = [...LOGOS, ...LOGOS, ...LOGOS];
  return (
    <section className="border-y border-line py-8">
      <p className="text-center text-[13px] text-mute">Trusted by builders from</p>
      <div className="marquee mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="track flex w-max items-center gap-3 pl-3" style={{ animation: "ticker 38s linear infinite" }}>
          {row.map((n, k) => (
            <span key={k} className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[14px] capitalize">
              <img src={`./media/${n}.svg`} alt="" className="h-4 w-4" />{n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Watch() {
  const [i, setI] = useState(0);
  const [t, setT] = useState(0);
  const [muted, setMuted] = useState(true);
  const v = useRef(null);
  const s = SHORTS[i];
  useEffect(() => { setT(0); v.current?.play?.().catch(() => {}); }, [i]);
  const active = s.beats.reduce((a, b, k) => (t >= b[0] ? k : a), 0);
  const seek = (sec) => { if (v.current) { v.current.currentTime = sec; v.current.play().catch(() => {}); } };
  return (
    <section id="watch" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="max-w-[760px]">
          <p className="text-[13px] text-mute">1. The Shorts</p>
          <h2 className="serif mt-4 text-[clamp(40px,5.2vw,76px)] leading-[0.98]">Three hooks. <span className="text-mute">One story.</span></h2>
          <p className="mt-5 max-w-[560px] text-[17px] leading-[1.6] text-ink/80">Each one opens on a line built to stop the scroll, shows your real flow, and lands on your end card. Pick one and jump to any beat.</p>
        </Reveal>
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[380px_1fr] lg:gap-14">
          <Reveal className="mx-auto w-full max-w-[380px]">
            <div className="relative overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_40px_90px_-40px_rgba(28,51,38,.5)]">
              <AnimatePresence mode="wait">
                <motion.video key={s.id} ref={v} src={s.file} poster={s.poster} autoPlay muted={muted} loop playsInline controls={false}
                  onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
                  initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: easeOut }}
                  className="block aspect-[9/16] w-full object-cover" aria-label={`Short: ${s.hook}`} />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 h-[3px] bg-black/10"><div className="h-full bg-mint transition-[width] duration-200" style={{ width: `${(t / (s.beats.at(-1)[0] + 2.2)) * 100}%` }} /></div>
            </div>
            <p className="mt-3 text-center text-[12.5px] text-mute">1080 × 1920 · {s.len} · silent-safe captions</p>
          </Reveal>
          <div>
            <div className="grid gap-2">
              {SHORTS.map((x, k) => (
                <button key={x.id} type="button" onClick={() => setI(k)} aria-pressed={i === k}
                  className={`group grid grid-cols-[34px_1fr_auto] items-center gap-4 rounded-[16px] border px-5 py-4 text-left transition ${i === k ? "border-deep bg-deep text-white" : "border-line bg-white hover:border-deep/30"}`}>
                  <span className={`text-[13px] ${i === k ? "text-mint" : "text-mute"}`}>0{k + 1}</span>
                  <span>
                    <span className="serif block text-[24px] leading-[1.15] tracking-[-0.03em]">“{x.hook}”</span>
                    <span className={`mt-1 block text-[13px] ${i === k ? "text-white/60" : "text-mute"}`}>{x.angle}</span>
                  </span>
                  <span className={`text-[13px] tnum ${i === k ? "text-white/70" : "text-mute"}`}>{x.len}</span>
                </button>
              ))}
            </div>
            <div className="mt-8 rounded-[16px] border border-line bg-white p-5">
              <div className="flex items-center justify-between text-[13px] text-mute"><span>Beats in this cut</span><span className="tnum">{t.toFixed(1)}s</span></div>
              <ol className="mt-3 grid gap-1">
                {s.beats.map(([sec, label], k) => (
                  <li key={label}>
                    <button type="button" onClick={() => seek(sec)} className="grid w-full grid-cols-[52px_1fr] items-center gap-3 rounded-[10px] px-3 py-2 text-left transition hover:bg-paper">
                      <span className="text-[13px] text-mute tnum">{sec.toFixed(1)}s</span>
                      <motion.span animate={{ color: k === active ? "#1c3326" : "#6b756f", x: k === active ? 4 : 0 }} transition={{ duration: 0.3 }} className="flex items-center gap-2 text-[15px]">
                        {k === active && <motion.span layoutId="beatdot" className="h-2 w-2 rounded-full bg-mint" />}{label}
                      </motion.span>
                    </button>
                  </li>
                ))}
              </ol>
              <button type="button" onClick={() => setMuted((m) => !m)} className="mt-3 text-[13px] text-mute underline-offset-4 hover:underline">{muted ? "Silent cut (captions carry it)" : "Muted off"}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Next() {
  return (
    <section id="next" className="border-t border-line bg-paper2/60 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal>
          <p className="text-[13px] text-mute">2. What's next</p>
          <h2 className="serif mt-4 text-[clamp(40px,5vw,70px)] leading-[0.98]">Five more, <span className="text-mute">ready to shoot.</span></h2>
          <p className="mt-5 max-w-[420px] text-[17px] leading-[1.6] text-ink/80">Same system: a hook in the first frame, your real UI as the proof, your end card. Two for the company side.</p>
        </Reveal>
        <ol className="border-t border-line">
          {NEXT.map(([h, d], k) => (
            <motion.li key={h} initial={{ opacity: 0, y: 18, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.9, delay: k * 0.05, ease: easeOut }}
              className="grid grid-cols-[40px_1fr] gap-4 border-b border-line py-6">
              <span className="text-[13px] text-mute">0{k + 4}</span>
              <span><span className="serif block text-[clamp(24px,2.4vw,32px)] leading-[1.1] tracking-[-0.03em]">“{h}”</span><span className="mt-2 block text-[15px] leading-[1.55] text-mute">{d}</span></span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section className="relative overflow-hidden bg-deep px-5 pb-12 pt-24 text-white sm:px-8 sm:pt-36">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-mint/0 to-mint/25" />
      <div className="relative mx-auto max-w-[1200px]">
        <Reveal>
          <h2 className="serif max-w-[900px] text-[clamp(46px,7vw,104px)] leading-[0.95]">Get introduced to <span className="text-mint2">your next creator.</span></h2>
          <p className="mt-7 max-w-[560px] text-[17px] leading-[1.6] text-white/70">These are finished files, rendered at 1080 × 1920 and ready to post. The five next hooks can ship on the same per-video terms.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#watch" className="inline-flex h-[50px] items-center justify-center rounded-full bg-white px-7 text-[15px] font-medium text-deep transition hover:bg-mint3">Watch again</a>
            <a href={SO} className="group inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-[15px] font-medium transition hover:bg-white/10">Talk to Standout <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
          </div>
        </Reveal>
        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-[12px] leading-[1.6] text-white/55 sm:flex-row">
          <span>Shorts and page by Dhruv Paleja · instagram.com/dhruvpaleja19</span>
          <span className="max-w-[560px] sm:text-right">A concept, not affiliated with Standout. The Standout mark is Standout's own; the people and companies in the Shorts are the demo personas from standout.work.</span>
        </div>
      </div>
    </section>
  );
}
