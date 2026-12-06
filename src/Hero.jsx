import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SHORTS } from "./shorts.js";
import { easeOut, Arrow } from "./motion.jsx";

const WORDS = ["in 16 seconds.", "in one scroll.", "in three hooks."];

function Swap() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative block overflow-hidden pb-[0.1em] text-mute">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={i} className="inline-flex whitespace-pre" initial="h" animate="s" exit="x">
          {WORDS[i].split("").map((c, k) => (
            <motion.span key={k} className="inline-block whitespace-pre"
              variants={{ h: { y: "100%", opacity: 0, filter: "blur(6px)" }, s: { y: 0, opacity: 1, filter: "blur(0px)" }, x: { y: "-100%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.22, delay: k * 0.008, ease: "easeIn" } } }}
              transition={{ duration: 0.6, delay: k * 0.022, ease: easeOut }}>{c}</motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Tile({ s, className = "", style, delay }) {
  return (
    <motion.div style={style} className={`absolute ${className}`}>
      <motion.div initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, delay, ease: easeOut }}
        className="overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_40px_90px_-40px_rgba(28,51,38,.55)]">
        <video src={s.file} poster={s.poster} autoPlay muted loop playsInline className="block aspect-[9/16] w-full object-cover" aria-label={`Standout Short: ${s.hook}`} />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const ty = useTransform(scrollYProgress, [0, 1], [0, 70]);
  return (
    <section ref={ref} id="top" className="relative overflow-hidden pb-[130px] pt-[120px] sm:pb-[150px] sm:pt-[150px]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 grid h-[100px] grid-rows-[12px_12px_12px_1fr]">
        <div className="bg-mint3" /><div className="bg-mint2" /><div className="bg-[#7fe3b5]" /><div className="bg-deep" />
      </div>
      <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <motion.div style={{ y: ty }}>
          <p className="rise inline-flex items-center gap-2 text-[13px] text-mute"><img src="./media/standout-mark.png" alt="" className="h-5 w-5 rounded-[5px]" /> Content Creator, paid per video · three finished Shorts</p>
          <h1 className="rise serif mt-6 text-[clamp(52px,7vw,100px)] leading-[0.95]" style={{ animationDelay: ".06s" }}>
            <span className="block">Standout,</span>
            <Swap />
          </h1>
          <p className="rise mt-7 max-w-[500px] text-[17px] leading-[1.6] text-ink/80" style={{ animationDelay: ".16s" }}>
            Your homepage already tells the story: the agent scans thousands of startups overnight, a founder says yes, a meeting lands. These three Shorts cut it to under 17 seconds each, in your type, your greens and your own UI.
          </p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: ".24s" }}>
            <a href="#watch" className="group inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-deep px-7 text-[15px] font-medium text-white transition hover:bg-deep2 active:scale-[.98]">Watch the three <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
            <a href="#next" className="inline-flex h-[50px] items-center justify-center rounded-full border border-line bg-white/70 px-7 text-[15px] font-medium transition hover:border-deep/30">The next five hooks</a>
          </div>
        </motion.div>
        <div className="relative mx-auto h-[450px] w-full max-w-[520px] sm:h-[620px]">
          <Tile s={SHORTS[1]} delay={0.35} style={{ y: y1, rotate: -6 }} className="left-[2%] top-[70px] w-[44%]" />
          <Tile s={SHORTS[2]} delay={0.5} style={{ y: y3, rotate: 6 }} className="right-[2%] top-[90px] w-[44%]" />
          <Tile s={SHORTS[0]} delay={0.2} style={{ y: y2 }} className="left-[25%] top-0 z-10 w-[50%]" />
        </div>
      </div>
    </section>
  );
}
