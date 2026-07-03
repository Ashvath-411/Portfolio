import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Home,
  Briefcase,
  FolderKanban,
  Cpu,
  GraduationCap,
  Mail,
  ArrowUpRight,
  Music,
  FileDown,
  PanelLeftOpen,
  PanelLeftClose,
  MapPin,
} from "lucide-react";

/* lucide-react dropped brand/logo icons (Github, Linkedin, Instagram) —
   inline replacements in the same stroke style so call sites stay unchanged. */
function iconBase(children) {
  return function Icon({ size = 24, strokeWidth = 2, ...rest }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...rest}
      >
        {children}
      </svg>
    );
  };
}

const Github = iconBase(
  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
);

const Linkedin = iconBase(
  <>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </>
);

const Instagram = iconBase(
  <>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
  </>
);

import heroImg from "./assets/hero-concert.jpeg";
import podiumImg from "./assets/podium.jpeg";
import ssnLogo from "./assets/ssn-logo.png";
import hdfcIcon from "./assets/hdfc-icon.png";
import gigflowLogo from "./assets/gigflow-logo.svg";
import munLogo from "./assets/ssn-snuc-mun-logo.png";
import ieeeLogo from "./assets/ieee-cs-white.png";
import inventeLogo from "./assets/invente-icon.png";
import insta1 from "./assets/insta-1.jpeg";
import insta2 from "./assets/insta-2.jpeg";
import insta3 from "./assets/insta-3.jpeg";
const ASSETS = {
  hero: heroImg, podium: podiumImg, ssn: ssnLogo, hdfc: hdfcIcon,
  gigflow: gigflowLogo, mun: munLogo, ieee: ieeeLogo, invente: inventeLogo,
};

const LINKS = {
  email: "mailto:ashvath.paramesh@gmail.com",
  linkedin: "https://www.linkedin.com/in/ashvath-parameswaran/",
  github: "https://github.com/Ashvath-411",
  instagram: "https://www.instagram.com/__ashvath__/?hl=en",
  gigflow: "https://heroic-twilight-d6f195.netlify.app/",
  resume: "https://drive.google.com/file/d/1pEslLih8DNCKED7MHrhLlNz5DdLCnvkY/view?usp=sharing",
};

const INSTA_POSTS = [
  { id: "DZsFDxszk5Q", img: insta1 },
  { id: "DCO5rILTesW", img: insta2 },
  { id: "DKZgujVMBv2", img: insta3 },
];

const NAV = [
  { id: "home", label: "Home", Icon: Home },
  { id: "work", label: "Experience", Icon: Briefcase },
  { id: "projects", label: "Projects", Icon: FolderKanban },
  { id: "skills", label: "Skills", Icon: Cpu },
  { id: "background", label: "Background", Icon: GraduationCap },
  { id: "contact", label: "Contact", Icon: Mail },
];

/* ============================ hooks ================================ */

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");
    if (reducedMotion()) {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const d = e.target.getAttribute("data-d") || 0;
            e.target.style.transitionDelay = `${d}ms`;
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = ids.indexOf(e.target.id);
            if (i !== -1) setActive(i);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/** Scroll parallax on the hero image wrapper (Ken Burns runs on the img itself) */
function useHeroParallax(wrapRef, motionRef) {
  useEffect(() => {
    if (reducedMotion() || !wrapRef.current || !motionRef.current) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const wrap = wrapRef.current;
      const m = motionRef.current;
      if (!wrap || !m) return;
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh - r.top) / (vh + r.height), 0), 1);
      const drift = (p - 0.5) * r.height * 0.18;
      m.style.transform = `translate3d(0, ${drift}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [wrapRef, motionRef]);
}

/** Apple-style headline exit: section titles scale up and drift off as you scroll past */
function useHeadlineExit() {
  useEffect(() => {
    if (reducedMotion()) return;
    const els = Array.from(document.querySelectorAll(".sec-head"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        const start = vh * 0.3; // exit begins when headline top passes 30% of viewport
        const end = -vh * 0.06;
        const p = Math.min(Math.max((start - r.top) / (start - end), 0), 1);
        if (p > 0.001) {
          el.classList.add("hx");
          const s = 1 + p * 0.38;
          el.style.transform = `translateY(${-p * 34}px) scale(${s})`;
          el.style.opacity = `${1 - p}`;
        } else if (el.classList.contains("hx")) {
          el.classList.remove("hx");
          el.style.transform = "";
          el.style.opacity = "";
        }
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}

/** Adds .play to the piano when it enters view (starts the looping phrase) */
function usePianoTrigger(ref) {
  useEffect(() => {
    if (!ref.current) return;
    if (reducedMotion()) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          e.target.classList.toggle("play", e.isIntersecting)
        );
      },
      { threshold: 0.4 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
}

function Count({ to, prefix = "", suffix = "", duration = 1300 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(reducedMotion() ? to : 0);
  useEffect(() => {
    if (reducedMotion() || !ref.current) return;
    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          const t0 = performance.now();
          const tick = (t) => {
            const p = Math.min((t - t0) / duration, 1);
            setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to, duration]);
  return (
    <span ref={ref}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

/* ========================== components ============================= */

function Sidebar({ active, open, setOpen }) {
  const [horizontal, setHorizontal] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 720px)");
    const sync = () => setHorizontal(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const go = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  }, []);
  return (
    <aside className="sidebar" aria-label="Section navigation">
      <button
        className="side-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Collapse navigation" : "Expand navigation"}
        aria-expanded={open}
      >
        {open ? <PanelLeftClose size={18} strokeWidth={1.8} /> : <PanelLeftOpen size={18} strokeWidth={1.8} />}
      </button>
      <div className="side-items">
        <span
          className="side-pill"
          style={{
            transform: horizontal
              ? `translateX(${active * 52}px)`
              : `translateY(${active * 52}px)`,
          }}
          aria-hidden="true"
        />
        {NAV.map(({ id, label, Icon }, i) => (
          <button
            key={id}
            className={"side-btn" + (active === i ? " on" : "")}
            onClick={() => go(id)}
            aria-label={label}
            title={label}
          >
            <span className="side-ic"><Icon size={19} strokeWidth={1.8} /></span>
            <span className="side-label">{label}</span>
          </button>
        ))}
      </div>
      <a className="side-foot" href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <span className="side-ic"><Github size={17} strokeWidth={1.8} /></span>
        <span className="side-label">GitHub</span>
      </a>
    </aside>
  );
}

function SectionHead({ kicker, title }) {
  return (
    <div className="sec-head" data-reveal>
      <p className="kicker">{kicker}</p>
      <h2 className="sec-title">{title}</h2>
    </div>
  );
}

function Stat({ children, cap, tinted }) {
  return (
    <div className={"stat" + (tinted ? " tinted" : "")}>
      <span className="big">{children}</span>
      <span className="stat-cap">{cap}</span>
    </div>
  );
}

function InstaCard({ id, img, index }) {
  return (
    <a
      className="insta-card"
      href={`https://www.instagram.com/p/${id}/`}
      target="_blank"
      rel="noreferrer"
      data-reveal
      data-d={index * 80}
    >
      <img className="insta-thumb" src={img} alt="" />
      <span className="insta-cap">
        View post <ArrowUpRight size={12} />
      </span>
    </a>
  );
}

/* Ten white keys (C D E F G A B C D E). Black keys sit on the boundary
   after white keys 0,1,3,4,5,7,8 — the standard 7:5 octave pattern. */
const WHITE_COUNT = 10;
const BLACK_AFTER = [0, 1, 3, 4, 5, 7, 8];
const PLAYED = { 0: 0, 2: 0.5, 4: 1.0, 7: 1.5, 9: 2.1 }; // white key index -> delay (s)

function Piano() {
  const ref = useRef(null);
  usePianoTrigger(ref);
  const wUnit = 100 / WHITE_COUNT; // width of one white key in %
  return (
    <div className="piano" ref={ref} aria-hidden="true">
      <div className="piano-whites">
        {Array.from({ length: WHITE_COUNT }).map((_, i) => (
          <div
            key={i}
            className={"pkey" + (i in PLAYED ? " lit" : "")}
            style={i in PLAYED ? { animationDelay: `${PLAYED[i]}s` } : undefined}
          />
        ))}
      </div>
      {BLACK_AFTER.map((i) => (
        <span
          key={i}
          className="bkey"
          style={{
            left: `calc(${(i + 1) * wUnit}% - ${wUnit * 0.31}%)`,
            width: `${wUnit * 0.62}%`,
          }}
        />
      ))}
    </div>
  );
}

/* ============================== page =============================== */

export default function Portfolio() {
  useReveal();
  useHeadlineExit();
  const active = useScrollSpy(NAV.map((n) => n.id));
  const [navOpen, setNavOpen] = useState(false);
  const heroWrap = useRef(null);
  const heroMotion = useRef(null);
  useHeroParallax(heroWrap, heroMotion);

  return (
    <div className={"page" + (navOpen ? " nav-open" : "")}>
      <style>{css}</style>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-ambient" aria-hidden="true" />
      <Sidebar active={active} open={navOpen} setOpen={setNavOpen} />

      <main className="content">
        {/* ============================ HOME =========================== */}
        <section id="home" className="section">
          <div className="grid">
            {/* hero — full-bleed, Ken Burns + parallax, ambient glow */}
            <div className="hero-wrap c8" data-reveal ref={heroWrap}>
              <div className="hero-glow" aria-hidden="true" />
              <div className="hero">
                <div className="hero-motion" ref={heroMotion}>
                  <img className="hero-img" src={ASSETS.hero} alt="" aria-hidden="true" />
                </div>
                <div className="hero-fade" aria-hidden="true" />
                <div className="hero-copy">
                  <p className="kicker light">Software Engineer · Chennai, India</p>
                  <h1 className="hero-name">Ashvath</h1>
                  <p className="hero-line">
                    Building retrieval systems and agent infrastructure for
                    large-scale financial AI.
                  </p>
                </div>
              </div>
            </div>

            {/* right stack */}
            <div className="stack c4">
              <button
                className="tile now"
                data-reveal
                data-d="120"
                onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" })}
              >
                <div className="now-top">
                  <span className="hdfc-mark"><img src={ASSETS.hdfc} alt="HDFC Bank" /></span>
                  <ArrowUpRight size={18} className="tile-arrow" />
                </div>
                <p className="kicker">Previously</p>
                <p className="now-role">Software Engineering Intern</p>
                <p className="now-org">HDFC Bank · Credit Cards, BSG</p>
                <p className="now-date">June–July 2026</p>
              </button>

              <div className="tile glance" data-reveal data-d="220">
                <p className="kicker pad-b">At a glance</p>
                <p className="glance-line"><MapPin size={14} strokeWidth={1.8} /> Chennai, India</p>
                <p className="glance-line muted-line">B.Tech IT · SSN College of Engineering · '28</p>
                <div className="glance-links">
                  <a href={LINKS.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
                  <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
                  <a href={LINKS.email}><Mail size={15} /> Email</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ WORK =========================== */}
        <section id="work" className="section">
          <SectionHead kicker="Experience" title="Where I've worked" />
          <div className="grid">
            <div className="tile xp c12" data-reveal>
              <div className="xp-head">
                <span className="hdfc-mark lg"><img src={ASSETS.hdfc} alt="HDFC Bank" /></span>
                <div>
                  <h3 className="tile-title">HDFC Bank</h3>
                  <p className="sub">Business Solutions Group · Credit Cards</p>
                </div>
                <div className="xp-right">
                  <p className="sub strong">Software Engineering Intern</p>
                  <p className="sub">Chennai · June–July 2026</p>
                </div>
              </div>

              <div className="xp-highlight">
                <Stat cap="lower token cost per query" tinted>
                  <Count to={70} prefix="60–" suffix="%" />
                </Stat>
                <p className="xp-hl-text">
                  Architected hybrid retrieval combining BM25 sparse search,
                  dense vector search, and RRF fusion for low-latency intent
                  routing, with inference latency falling proportionally at
                  scale.
                </p>
              </div>

              <div className="xp-points">
                <p>
                  Designed a three-layer Redis caching system (response,
                  intent, tool-result) with SHA-256 keying and tiered TTLs,
                  eliminating redundant model and database calls across
                  concurrent requests.
                </p>
                <p>
                  Decomposed a monolithic 2,000-line prompt system into
                  strictly separated components: a RAG layer, agent
                  orchestration, tool execution, and a relational data store.
                </p>
                <p>
                  Hardened the full request path with fault-tolerant cache
                  fallbacks, prompt injection defenses, multi-turn session
                  state, and input validation at every tool boundary.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================== PROJECTS ========================= */}
        <section id="projects" className="section">
          <SectionHead kicker="Projects" title="Selected work" />
          <div className="grid">
            <div className="tile proj sar c7" data-reveal>
              <p className="kicker tinted-k">Mar 2026 · LangGraph · Llama 3.1 · Neptune · Hyperledger</p>
              <h3 className="tile-title">SAR AI Narrative Generator</h3>
              <p className="body">
                A LangGraph agent swarm of Investigator, Regulatory Oracle,
                and Narrative Composer agents that drafts Suspicious Activity
                Reports. Amazon Neptune handles multi-hop financial crime
                pattern detection, with compliance enforced through Hyperledger
                Fabric anchoring and a SHA-256/AES-256 PII masking gateway.
              </p>
              <div className="proj-foot">
                <Stat cap="less time per report, from 6 hours to 30 minutes">
                  <Count to={90} suffix="%" />
                </Stat>
              </div>
            </div>

            <div className="tile proj gig c5" data-reveal data-d="100">
              <div className="proj-top">
                <p className="kicker tinted-k">Nov–Dec 2025 · FastAPI · React · OpenAI API</p>
                <a className="chip-link" href={LINKS.gigflow} target="_blank" rel="noreferrer">
                  Live demo <ArrowUpRight size={14} />
                </a>
              </div>
              <div className="gig-lockup">
                <img src={ASSETS.gigflow} alt="" />
                <span className="tile-title">GigFlow</span>
              </div>
              <p className="body">
                A deployed full-stack fintech platform that pulls a gig
                worker's fragmented income into one place. The OpenAI API
                parses natural language transaction descriptions into
                structured financial data.
              </p>
            </div>

            <div className="tile proj ration c5" data-reveal>
              <p className="kicker tinted-k">Dec 2025–Jan 2026 · Firebase · Flutter · Dialogflow CX</p>
              <h3 className="tile-title">Namma Ration</h3>
              <p className="body">
                A high-concurrency serverless scheduling layer on Firebase
                Cloud Functions for slot-based ration pre-ordering with
                real-time quota validation, plus a bilingual Tamil/English IVR
                on Dialogflow CX and a Flutter app with live inventory and
                GPS-tracked delivery.
              </p>
              <div className="proj-foot">
                <Stat cap="teams outperformed, runner-up at GDG TechSprint '25 and TITANIUM 2026">
                  <Count to={100} suffix="+" />
                </Stat>
              </div>
            </div>

            <div className="tile proj glove c7" data-reveal data-d="100">
              <p className="kicker tinted-k">Ongoing · expected Mar 2027 · Embedded C · IMU/Flex sensors · GenAI</p>
              <h3 className="tile-title">AI Sign Language Smart Glove</h3>
              <p className="body">
                A wearable gesture recognition system built on IMU and flex
                sensors, with low-latency classification written in Embedded C
                for real-time sensor-to-output synchronisation. A
                speech-to-sign system generates avatar video with generative
                AI, enabling two-way communication for hearing-impaired users.
              </p>
            </div>
          </div>
        </section>

        {/* =========================== SKILLS ========================== */}
        <section id="skills" className="section">
          <SectionHead kicker="Skills" title="What I work with" />
          <div className="grid">
            <div className="tile c12 skills" data-reveal>
              {[
                ["Languages", "Java · Python · Embedded C · JavaScript (ES6+) · C · SQL"],
                ["Backend & Cloud", "FastAPI (Async) · Firebase (Cloud Functions, Firestore) · Node.js · PostgreSQL · GCP"],
                ["AI & Systems", "Google ADK · LangGraph · Llama 3.1 · OpenAI API · Dialogflow CX · ChromaDB · Redis"],
                ["Frontend & Mobile", "React.js · Flutter · Bootstrap · HTML5 · CSS3"],
                ["Tools & Infra", "Git · Jira · NetworkX · Hyperledger Fabric · Amazon Neptune · Arduino IDE"],
              ].map(([g, items], i) => (
                <div className="skill-col" key={g} data-reveal data-d={i * 70}>
                  <p className="kicker">{g}</p>
                  <p className="skill-list">{items}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================= BACKGROUND ======================== */}
        <section id="background" className="section">
          <SectionHead kicker="Background" title="Education &amp; beyond" />
          <div className="grid">
            <div className="tile c5" data-reveal>
              <img src={ASSETS.ssn} alt="SSN College of Engineering" className="edu-logo" />
              <h3 className="tile-title sm">SSN College of Engineering</h3>
              <p className="sub">B.Tech, Information Technology · Expected May 2028</p>
              <p className="sub strong pad-t">GPA 8.29 / 10.0</p>
              <p className="fine">
                Data Structures &amp; Algorithms · Machine Learning · Computer
                Organisation &amp; Architecture · OOP · Data Science ·
                Statistics · Operating Systems
              </p>
            </div>

            <div className="tile c7" data-reveal data-d="90">
              <p className="kicker pad-b">Leadership</p>
              <div className="lead">
                <img src={ASSETS.invente} alt="INVENTE" className="lead-logo" />
                <div>
                  <h4>Deputy Head, INVENTE</h4>
                  <p className="sub">SSN's flagship tech fest · Sep 2025</p>
                  <p className="fine">Led cross-functional teams across large-scale event logistics and operations.</p>
                </div>
              </div>
              <div className="lead">
                <img src={ASSETS.mun} alt="SSN-SNUC Model United Nations" className="lead-logo" />
                <div>
                  <h4>Under Secretary General (Design), SSN-SNUC MUN</h4>
                  <p className="sub">SSN-SNUC Model United Nations</p>
                </div>
              </div>
              <div className="lead">
                <img src={ASSETS.ieee} alt="IEEE Computer Society" className="lead-logo" />
                <div>
                  <h4>Core Committee, IEEE Computer Society</h4>
                  <p className="sub">SSN Chapter · Ongoing</p>
                  <p className="fine">Directing digital marketing and technical outreach for the chapter.</p>
                </div>
              </div>
            </div>

            {/* music row */}
            <div className="tile c7 music" data-reveal>
              <p className="kicker pad-b">Off the clock</p>
              <h3 className="tile-title sm">Piano &amp; music production</h3>
              <p className="body">
                When I'm not writing code, I'm behind a keyboard of the other
                kind, performing and producing.
              </p>
              <Piano />
            </div>

            <div className="tile c5 insta" data-reveal data-d="100">
              <p className="kicker pad-b">Recent posts</p>
              <div className="insta-row">
                {INSTA_POSTS.map(({ id, img }, i) => (
                  <InstaCard key={id} id={id} img={img} index={i} />
                ))}
              </div>
              <a className="chip-link static" href={LINKS.instagram} target="_blank" rel="noreferrer">
                @__ashvath__ <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* ========================== CONTACT ========================== */}
        <section id="contact" className="section">
          <SectionHead kicker="Contact" title="Get in touch" />
          <div className="grid">
            <div className="tile c5 about" data-reveal>
              <img src={ASSETS.podium} alt="Ashvath Parameswaran speaking at a podium" className="avatar" />
              <h3 className="tile-title sm">Ashvath Parameswaran</h3>
              <p className="body">
                Software engineer working across retrieval, agents, and
                backend infrastructure. Comfortable from embedded C to cloud.
              </p>
            </div>

            <div className="tile c7 cta" data-reveal data-d="100">
              <p className="kicker">Open to interesting problems</p>
              <span className="cta-line">Let's talk.</span>
              <a className="cta-mail" href={LINKS.email}>
                ashvath.paramesh@gmail.com <ArrowUpRight size={20} className="cta-arrow" />
              </a>
              <div className="cta-actions">
                <a className="act primary" href={LINKS.resume} target="_blank" rel="noreferrer">
                  <FileDown size={16} /> Resume
                </a>
                <a className="act" href={LINKS.github} target="_blank" rel="noreferrer">
                  <Github size={16} /> GitHub
                </a>
                <a className="act" href={LINKS.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          <footer className="footer">
            <p>© {new Date().getFullYear()} Ashvath Parameswaran</p>
            <p>Chennai, India</p>
          </footer>
        </section>
      </main>
    </div>
  );
}

/* ============================= styles ============================== */

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap');
@import url('https://fonts.cdnfonts.com/css/editors-note');
@import url('https://fonts.cdnfonts.com/css/axiforma');

:root {
  --bg: #161617;
  --tile: #1d1d1f;
  --tile-2: #232325;
  --line: rgba(255,255,255,0.075);
  --line-hi: rgba(255,255,255,0.14);
  --text: #f5f5f7;
  --muted: #a1a1a6;
  --faint: #6e6e73;
  --accent: #8a7cff;
  --accent-soft: rgba(138,124,255,0.14);
  --display: 'Bebas Neue', 'Arial Narrow', sans-serif;
  --serif: 'Editors Note', 'Playfair Display', Georgia, serif;
  --body-f: 'Axiforma', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --spring: cubic-bezier(.34,1.3,.4,1);
  --out: cubic-bezier(.22,1,.36,1);
  --r: 24px;
  --sidew: 72px;
}
.page.nav-open { --sidew: 212px; }

* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }

.page {
  background: var(--bg);
  color: var(--text);
  font-family: var(--body-f);
  font-size: 15.5px;
  line-height: 1.6;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  position: relative;
}

/* background texture layers */
.bg-grid {
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  background-image: radial-gradient(rgba(255,255,255,0.028) 1px, transparent 1px);
  background-size: 28px 28px;
}
.bg-ambient {
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  background:
    radial-gradient(52% 42% at 8% -6%, rgba(138,124,255,0.07), transparent 70%),
    radial-gradient(46% 40% at 100% 108%, rgba(84,120,238,0.06), transparent 70%);
}

a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; background: none; border: none; cursor: pointer; text-align: left; }
a:focus-visible, button:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 8px; }

/* ----------------------------- sidebar ---------------------------- */
.sidebar {
  position: fixed; top: 0; left: 0; bottom: 0; width: var(--sidew); z-index: 40;
  display: flex; flex-direction: column; align-items: stretch;
  padding: 18px 14px;
  background: #1a1a1c;
  border-right: 1px solid var(--line);
  transition: width .55s var(--spring);
  overflow: hidden;
}
.side-toggle {
  width: 44px; height: 44px; flex: 0 0 auto;
  display: grid; place-items: center;
  border-radius: 14px;
  color: var(--faint);
  margin-bottom: 28px;
  transition: color .25s ease, background .25s ease;
}
.side-toggle:hover { color: var(--text); background: rgba(255,255,255,0.05); }
.side-items { position: relative; display: flex; flex-direction: column; gap: 8px; }
.side-pill {
  position: absolute; left: 0; top: 0;
  width: 100%; height: 44px;
  border-radius: 14px;
  background: var(--accent-soft);
  border: 1px solid rgba(138,124,255,0.35);
  transition: transform .55s var(--spring), width .55s var(--spring);
  pointer-events: none;
}
.side-btn, .side-foot {
  height: 44px;
  display: flex; align-items: center; gap: 12px;
  border-radius: 14px;
  color: var(--faint);
  transition: color .25s ease;
  white-space: nowrap;
  position: relative; z-index: 1;
}
.side-ic {
  width: 44px; height: 44px; flex: 0 0 44px;
  display: grid; place-items: center;
}
.side-ic svg { transition: transform .3s var(--spring); }
.side-btn:hover, .side-foot:hover { color: var(--text); }
.side-btn:hover .side-ic svg { transform: translateY(-1px) scale(1.1); }
.side-btn.on { color: var(--accent); }
.side-label {
  font-size: 13.5px; font-weight: 600;
  opacity: 0;
  transform: translateX(-8px);
  transition: opacity .35s ease, transform .5s var(--spring);
}
.nav-open .side-label { opacity: 1; transform: none; }
.side-foot { margin-top: auto; }

/* ----------------------------- layout ----------------------------- */
.content {
  margin-left: var(--sidew);
  padding: 0 clamp(18px, 4vw, 56px);
  transition: margin-left .55s var(--spring);
  position: relative; z-index: 1;
}
.section { max-width: 1180px; margin: 0 auto; padding-top: clamp(56px, 9vh, 110px); }
.section:first-of-type { padding-top: clamp(18px, 3vh, 40px); }
#contact { padding-bottom: 40px; }

.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 14px;
  align-items: stretch;
}
.stack { display: flex; flex-direction: column; gap: 14px; }
.stack .tile { flex: 1; }
.c3 { grid-column: span 3; } .c4 { grid-column: span 4; }
.c5 { grid-column: span 5; } .c7 { grid-column: span 7; }
.c8 { grid-column: span 8; } .c12 { grid-column: span 12; }

/* ------------------------------ tiles ----------------------------- */
.tile {
  position: relative;
  background: var(--tile);
  border: 1px solid var(--line);
  border-radius: var(--r);
  padding: 28px;
  overflow: hidden;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.035);
  transition: transform .5s var(--spring), border-color .35s ease, background .35s ease;
}
.tile:hover {
  transform: translateY(-4px);
  border-color: var(--line-hi);
  background: var(--tile-2);
}
.tile-arrow { color: var(--faint); transition: transform .35s var(--spring), color .25s ease; }
.tile:hover .tile-arrow { transform: translate(3px,-3px); color: var(--text); }

/* -------------------------- type helpers -------------------------- */
.kicker {
  font-size: 11px; font-weight: 600;
  letter-spacing: .16em; text-transform: uppercase;
  color: var(--faint);
}
.kicker.light { color: rgba(245,245,247,0.78); }
.pad-b { margin-bottom: 14px; }
.pad-t { margin-top: 10px; }
.sec-head { margin-bottom: 22px; transform-origin: left center; will-change: transform, opacity; }
.sec-head.hx { transition: none !important; }
.sec-title {
  font-family: var(--serif); font-weight: 500;
  font-size: clamp(26px, 3vw, 36px);
  letter-spacing: .005em;
  margin-top: 8px;
}
.tile-title {
  font-family: var(--serif); font-weight: 500;
  font-size: clamp(22px, 2.2vw, 28px);
  margin: 10px 0 6px;
}
.tile-title.sm { font-size: 21px; }
.sub { color: var(--muted); font-size: 14px; }
.sub.strong { color: var(--text); font-weight: 600; }
.body { color: var(--muted); font-size: 14.5px; }
.fine { color: var(--faint); font-size: 12.5px; line-height: 1.7; margin-top: 12px; }
.big {
  font-family: var(--display);
  font-size: clamp(42px, 4.2vw, 58px);
  line-height: .95; letter-spacing: .01em;
  color: var(--text); display: block;
}
.stat { display: flex; flex-direction: column; gap: 6px; }
.stat-cap { color: var(--faint); font-size: 12px; line-height: 1.5; max-width: 26ch; }
.stat.tinted .big { color: var(--accent); }

/* ------------------------------ hero ------------------------------ */
.hero-wrap { position: relative; }
.hero-glow {
  position: absolute; inset: -18% -14%; z-index: 0;
  background:
    radial-gradient(52% 58% at 22% 68%, rgba(212,88,196,0.34), transparent 70%),
    radial-gradient(50% 54% at 78% 24%, rgba(84,92,238,0.30), transparent 70%),
    radial-gradient(70% 70% at 50% 50%, rgba(140,90,220,0.12), transparent 75%);
  filter: blur(64px);
  pointer-events: none;
}
.hero {
  position: relative; z-index: 1;
  min-height: clamp(430px, 64vh, 580px);
  height: 100%;
  border-radius: var(--r);
  overflow: hidden;
  display: flex; align-items: flex-end;
  /* no border, no card shadow — the image is the surface */
}
.hero-motion { position: absolute; inset: -6% 0; will-change: transform; }
.hero-img {
  width: 100%; height: 100%;
  object-fit: cover;
  animation: kenburns 38s ease-in-out infinite;
  will-change: transform;
}
@keyframes kenburns {
  0%   { transform: scale(1.10) translate(0%, 0%); }
  50%  { transform: scale(1.22) translate(-2.4%, 1.6%); }
  100% { transform: scale(1.10) translate(0%, 0%); }
}
.hero-fade {
  position: absolute; inset: 0;
  background: linear-gradient(178deg, rgba(22,22,23,0) 38%, rgba(22,22,23,0.55) 74%, rgba(22,22,23,0.9) 100%);
  box-shadow: inset 0 0 110px 42px var(--bg);
  pointer-events: none;
}
.hero-copy { position: relative; padding: 34px; }
.hero-name {
  font-family: var(--serif); font-weight: 500;
  font-size: clamp(56px, 8vw, 104px);
  line-height: .95; letter-spacing: .005em;
  margin: 12px 0 14px;
}
.hero-line { color: rgba(245,245,247,0.82); font-size: clamp(14.5px, 1.3vw, 16.5px); max-width: 42ch; }

/* ---------------------- HDFC mark (no plate) ----------------------- */
.hdfc-mark {
  position: relative;
  display: inline-grid; place-items: center;
  width: 46px; height: 46px;
  transition: transform .35s var(--spring);
}
.hdfc-mark::before {
  content: "";
  position: absolute; inset: -30%;
  background: radial-gradient(50% 50% at 50% 50%, rgba(226,60,64,0.14), transparent 70%);
  filter: blur(10px);
  animation: markPulse 5s ease-in-out infinite;
  pointer-events: none;
}
.hdfc-mark img {
  position: relative;
  width: 100%; height: 100%; object-fit: contain;
  filter: drop-shadow(0 0 4px rgba(226,60,64,0.15));
}
.hdfc-mark.lg { width: 54px; height: 54px; }
.tile:hover .hdfc-mark { transform: scale(1.06); }
@keyframes markPulse {
  0%, 100% { opacity: .4; }
  50% { opacity: .75; }
}

/* --------------------------- now / glance ------------------------- */
.now { display: flex; flex-direction: column; width: 100%; }
.now-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: auto; padding-bottom: 22px; }
.now-role { font-weight: 600; font-size: 16.5px; margin-top: 8px; }
.now-org { color: var(--muted); font-size: 13.5px; margin-top: 2px; }
.now-date { color: var(--faint); font-size: 12.5px; margin-top: 10px; }

.glance { display: flex; flex-direction: column; }
.glance-line { display: flex; align-items: center; gap: 8px; color: var(--text); font-size: 14px; font-weight: 500; }
.glance-line svg { color: var(--muted); }
.muted-line { color: var(--muted); font-weight: 400; font-size: 13px; margin-top: 6px; }
.glance-links { display: flex; flex-wrap: wrap; gap: 8px; margin-top: auto; padding-top: 20px; }
.glance-links a {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 12.5px; font-weight: 600; color: var(--muted);
  border: 1px solid var(--line); border-radius: 999px;
  padding: 7px 13px;
  transition: color .25s ease, border-color .25s ease, transform .3s var(--spring);
}
.glance-links a:hover { color: var(--text); border-color: var(--line-hi); transform: translateY(-1px); }

/* --------------------------- experience --------------------------- */
.xp-head { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; padding-bottom: 22px; border-bottom: 1px solid var(--line); }
.xp-head .tile-title { margin: 0; }
.xp-right { margin-left: auto; text-align: right; }
.xp-highlight {
  display: grid; grid-template-columns: 220px 1fr;
  gap: 28px; align-items: center;
  padding: 24px 0; border-bottom: 1px solid var(--line);
}
.xp-hl-text { color: var(--text); font-size: 15.5px; font-weight: 500; }
.xp-points {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 24px; padding-top: 22px;
}
.xp-points p { color: var(--muted); font-size: 14px; }

/* ---------------------------- projects ----------------------------- */
.proj { display: flex; flex-direction: column; --tint: 156,146,190; }
.proj.sar    { --tint: 130,148,176; }
.proj.gig    { --tint: 186,158,122; }
.proj.ration { --tint: 130,162,144; }
.proj.glove  { --tint: 156,146,190; }
.proj {
  background:
    radial-gradient(120% 90% at 88% -12%, rgba(var(--tint), 0.06), transparent 55%),
    var(--tile);
}
.proj:hover {
  background:
    radial-gradient(120% 90% at 88% -12%, rgba(var(--tint), 0.10), transparent 58%),
    var(--tile-2);
  border-color: rgba(var(--tint), 0.24);
}
.tinted-k { color: var(--faint); }
.proj .body { margin-top: 4px; }
.proj-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.proj-foot { margin-top: auto; padding-top: 24px; }
.proj-foot .big { color: rgba(var(--tint), 0.95); }
.gig-lockup { display: flex; align-items: center; gap: 13px; margin: 10px 0 6px; }
.gig-lockup img { width: 40px; height: 40px; }
.gig-lockup .tile-title { margin: 0; }
.chip-link {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 12.5px; font-weight: 600; color: var(--muted);
  border: 1px solid var(--line); border-radius: 999px; padding: 7px 14px;
  transition: color .25s ease, border-color .25s ease, transform .3s var(--spring);
}
.chip-link:hover { color: var(--text); border-color: var(--line-hi); transform: translateY(-1px); }
.chip-link svg { transition: transform .3s var(--spring); }
.chip-link:hover svg { transform: translate(2px,-2px); }
.chip-link.static { margin-top: 18px; align-self: flex-start; }

/* ------------------------------ skills ----------------------------- */
.skills { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 26px; }
.skill-list { color: var(--muted); font-size: 13.5px; line-height: 1.85; margin-top: 12px; }

/* ---------------------------- background --------------------------- */
.edu-logo { height: 34px; width: auto; margin-bottom: 16px; filter: brightness(1.9) saturate(.7); }
.lead { display: flex; gap: 16px; align-items: flex-start; padding: 16px 0; }
.lead + .lead { border-top: 1px solid var(--line); }
.lead h4 { font-size: 14.5px; font-weight: 600; }
.lead .fine { margin-top: 6px; }
.lead-logo { height: 42px; width: 42px; object-fit: contain; flex: 0 0 42px; margin-top: 2px; }

/* piano */
.music { display: flex; flex-direction: column; }
.music .body { margin: 4px 0 22px; max-width: 46ch; }
.piano {
  position: relative;
  margin-top: auto;
  height: 122px;
  border-radius: 10px 10px 8px 8px;
  overflow: hidden;
  background: #0e0e10;
  padding-top: 5px; /* felt strip */
  box-shadow: inset 0 5px 0 #0e0e10, inset 0 6px 0 rgba(138,124,255,0.35);
}
.piano-whites { display: flex; height: 100%; }
.pkey {
  flex: 1;
  background: linear-gradient(180deg, #f2f2f4 0%, #dededf 88%, #c9c9cc 100%);
  border-right: 1px solid rgba(0,0,0,0.28);
  border-radius: 0 0 3px 3px;
  transform-origin: top center;
}
.pkey:last-child { border-right: none; }
.bkey {
  position: absolute; top: 5px; height: 61%;
  background: linear-gradient(180deg, #2a2a2e 0%, #131316 78%, #08080a 100%);
  border-radius: 0 0 3px 3px;
  z-index: 2;
  box-shadow: 0 2px 4px rgba(0,0,0,0.55), inset 0 -4px 0 rgba(255,255,255,0.05);
}
.piano.play .pkey.lit { animation: keypress 4.2s ease-in-out infinite; }
@keyframes keypress {
  0%, 12%, 100% {
    transform: translateY(0) scaleY(1);
    background: linear-gradient(180deg, #f2f2f4 0%, #dededf 88%, #c9c9cc 100%);
    box-shadow: none;
  }
  5% {
    transform: translateY(2px) scaleY(0.988);
    background: linear-gradient(180deg, #e2ddfb 0%, #c3b8f6 100%);
    box-shadow: 0 0 20px rgba(138,124,255,0.45);
  }
}

.insta-thumb {
  width: 100%; height: 100%;
  object-fit: cover;
  display: block;
}

/* instagram cards */
.insta { display: flex; flex-direction: column; }
.insta-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.insta-card {
  position: relative; display: block;
  aspect-ratio: 4 / 5;
  border-radius: 14px; overflow: hidden;
  border: 1px solid var(--line);
  transition: transform .4s var(--spring), border-color .3s ease;
}
.insta-card:hover { transform: translateY(-3px) scale(1.02); border-color: var(--line-hi); }
.insta-fallback {
  width: 100%; height: 100%;
  display: grid; place-items: center;
  color: rgba(245,245,247,0.75);
  background:
    radial-gradient(120% 100% at 20% 0%, rgba(150,96,150,0.16), transparent 60%),
    radial-gradient(120% 100% at 90% 100%, rgba(96,106,180,0.16), transparent 60%),
    #202023;
}
.insta-card:hover .insta-fallback { color: var(--text); }
.insta-cap {
  position: absolute; left: 0; right: 0; bottom: 0;
  display: flex; align-items: center; gap: 4px; justify-content: center;
  font-size: 10.5px; font-weight: 600; letter-spacing: .02em;
  color: rgba(245,245,247,0.9);
  background: linear-gradient(180deg, transparent, rgba(10,10,12,0.78));
  padding: 18px 6px 8px;
}

/* ----------------------------- contact ----------------------------- */
.about { display: flex; flex-direction: column; align-items: flex-start; }
.avatar {
  width: 96px; height: 96px; border-radius: 50%;
  object-fit: cover; object-position: 62% 12%;
  border: 1px solid var(--line-hi);
  margin-bottom: 18px;
}
.about .body { margin-top: 4px; }

.cta {
  display: flex; flex-direction: column; justify-content: flex-end;
  background:
    radial-gradient(110% 90% at 90% -10%, rgba(138,124,255,0.10), transparent 55%),
    linear-gradient(150deg, #232325 0%, #1d1d1f 55%);
  min-height: 300px;
}
.cta-line {
  font-family: var(--serif); font-weight: 500;
  font-size: clamp(40px, 5vw, 64px);
  line-height: 1.02;
  margin: 14px 0 18px;
}
.cta-mail {
  display: inline-flex; align-items: center; gap: 10px;
  font-size: 15.5px; font-weight: 600; color: var(--accent);
  width: fit-content;
  border-bottom: 1px solid rgba(138,124,255,0.35);
  padding-bottom: 4px;
  transition: border-color .25s ease;
}
.cta-mail:hover { border-color: var(--accent); }
.cta-arrow { transition: transform .35s var(--spring); }
.cta-mail:hover .cta-arrow { transform: translate(4px,-4px); }
.cta-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px; }
.act {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 13.5px; font-weight: 600;
  border: 1px solid var(--line); border-radius: 999px;
  padding: 11px 20px; color: var(--muted);
  transition: color .25s ease, border-color .25s ease, background .25s ease, transform .3s var(--spring);
}
.act:hover { color: var(--text); border-color: var(--line-hi); transform: translateY(-2px); }
.act.primary {
  color: #161617; background: var(--text); border-color: var(--text);
}
.act.primary:hover { background: #fff; color: #000; }

.footer {
  display: flex; justify-content: space-between;
  color: var(--faint); font-size: 12.5px;
  padding: 36px 6px 10px;
}

/* ------------------------------ reveal ----------------------------- */
[data-reveal] {
  opacity: 0;
  transform: translateY(18px) scale(.985);
  transition: opacity .75s var(--out), transform .75s var(--out);
}
[data-reveal].in { opacity: 1; transform: none; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  [data-reveal] { opacity: 1; transform: none; transition: none; }
  .tile, .side-pill, .chip-link, .act, .cta-arrow, .side-ic svg, .sidebar, .content, .side-label, .insta-card { transition: none; }
  .tile:hover { transform: none; }
  .hero-img { animation: none; }
  .plate { animation: none; }
  .piano.play .pkey.lit { animation: none; }
}

/* ---------------------------- responsive --------------------------- */
@media (max-width: 1040px) {
  .c8, .c7 { grid-column: span 12; }
  .c5, .c4 { grid-column: span 6; }
  .stack.c4 { grid-column: span 12; flex-direction: row; }
  .xp-points { grid-template-columns: 1fr; }
  .xp-highlight { grid-template-columns: 1fr; gap: 14px; }
}
@media (max-width: 720px) {
  .content { margin-left: 0; padding-bottom: 86px; }
  .sidebar {
    top: auto; bottom: 0; left: 0; right: 0;
    width: auto !important; height: 68px;
    flex-direction: row; justify-content: center; align-items: center;
    padding: 0 16px;
    border-right: none; border-top: 1px solid var(--line);
    background: rgba(26,26,28,0.9);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }
  .side-toggle, .side-foot, .side-label { display: none; }
  .side-items { flex-direction: row; }
  .side-btn { width: 44px; }
  .side-pill { width: 44px; }
  .c5, .c4 { grid-column: span 12; }
  .stack.c4 { flex-direction: column; }
  .hero { min-height: 72vh; }
  .xp-right { margin-left: 0; text-align: left; }
  .footer { flex-direction: column; gap: 4px; }
  .insta-row { grid-template-columns: repeat(3, 1fr); }
}
`;