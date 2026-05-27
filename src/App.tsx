import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  InspectionPanel as Instagram,
  Landmark as Facebook,
  ShieldAlert as Twitter,
  ShieldBan as Youtube,
  ArrowRight,
  Award,
  Globe,
  Lightbulb,
  Heart,
} from "lucide-react";

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 44 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const slideLeft = {
  hidden: { opacity: 0, x: -64 },
  visible: { opacity: 1, x: 0 },
};

const slideRight = {
  hidden: { opacity: 0, x: 64 },
  visible: { opacity: 1, x: 0 },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const staggerFast = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const VP = { once: true, margin: "-80px" } as const;
const T = { duration: 0.72, ease: [0.25, 0.46, 0.45, 0.94] } as const;
const Tfast = { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } as const;

// ─── Custom Hooks ─────────────────────────────────────────────────────────────

function useCounter(target: number, active: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [active, target, duration]);
  return count;
}

function useInView(margin = "-100px") {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: margin },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [margin]);
  return { ref, visible };
}

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Gallery", id: "gallery" },
  { label: "Festival", id: "festival" },
  { label: "Blog", id: "blog" },
  { label: "Contact", id: "contact" },
];

const STATS = [
  { value: 25, suffix: "+", label: "Years of Excellence" },
  { value: 100, suffix: "+", label: "Trusted Clients" },
  { value: 10, suffix: "+", label: "Branches Pan-India" },
  { value: 5000, suffix: "+", label: "Projects Delivered" },
];

const VALUES = [
  {
    Icon: Award,
    title: "Excellence",
    desc: "25 years of relentlessly raising the bar in creativity, logistics, and flawless execution across every project.",
  },
  {
    Icon: Globe,
    title: "Pan-India Reach",
    desc: "10 branch offices and 50+ cities — a network spanning urban metros to India's rural heartlands.",
  },
  {
    Icon: Lightbulb,
    title: "Innovation",
    desc: "Blending traditional BTL wisdom with cutting-edge phygital experiences for maximum brand impact.",
  },
  {
    Icon: Heart,
    title: "Passion",
    desc: "Every event we produce is driven by genuine passion for craft — from the first brief to the final curtain.",
  },
];

const OFFERINGS = [
  "Rural Promotion",
  "Urban Promotion",
  "Events & Conferences",
  "Digital Activations",
  "Sports Marketing",
];

const GALLERY = [
  {
    url: "https://images.unsplash.com/photo-1562649268-bd8fa4cf7ad7?w=800&h=600&fit=crop&auto=format",
    alt: "Stage event with audience",
    caption: "National Product Launch",
  },
  {
    url: "https://images.unsplash.com/photo-1580558036732-53b6b3574160?w=600&h=900&fit=crop&auto=format",
    alt: "Orange lanterns festival",
    caption: "Diwali Brand Activation",
  },
  {
    url: "https://images.unsplash.com/photo-1585371843734-1800eada9acc?w=800&h=500&fit=crop&auto=format",
    alt: "Cultural dance performance",
    caption: "Cultural Fest — Mumbai",
  },
  {
    url: "https://images.unsplash.com/photo-1600400411727-6f0fd6e10933?w=600&h=700&fit=crop&auto=format",
    alt: "Decorative event setup",
    caption: "Premium Gala Decor",
  },
  {
    url: "https://images.unsplash.com/photo-1757598078141-991920b9339a?w=800&h=600&fit=crop&auto=format",
    alt: "Party with purple lights",
    caption: "Corporate Night Out",
  },
  {
    url: "https://images.unsplash.com/photo-1646929189708-eb1b9fff7387?w=800&h=500&fit=crop&auto=format",
    alt: "Brand activation crowd",
    caption: "Retail Activation Drive",
  },
  {
    url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700&h=500&fit=crop&auto=format",
    alt: "Concert event crowd",
    caption: "Music Festival 2024",
  },
  {
    url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop&auto=format",
    alt: "Conference hall",
    caption: "National Summit 2024",
  },
];

const FESTIVALS = [
  {
    date: "15 Aug",
    year: "2024",
    title: "Independence Day Special",
    desc: "Nationwide BTL activations celebrating 77 years of independence across 50+ cities simultaneously.",
    img: "https://images.unsplash.com/photo-1600400411727-6f0fd6e10933?w=800&h=600&fit=crop&auto=format",
  },
  {
    date: "10 Nov",
    year: "2024",
    title: "Diwali Grand Festival",
    desc: "Illuminating brand experiences through immersive light installations and large-scale consumer activations.",
    img: "https://images.unsplash.com/photo-1580558036732-53b6b3574160?w=800&h=600&fit=crop&auto=format",
  },
  {
    date: "26 Jan",
    year: "2025",
    title: "Republic Day Roadshow",
    desc: "Patriotic brand campaigns and live performances across tier-1 and tier-2 cities nationwide.",
    img: "https://images.unsplash.com/photo-1562649268-bd8fa4cf7ad7?w=800&h=600&fit=crop&auto=format",
  },
];

const BLOGS = [
  {
    date: "Mar 12, 2025",
    cat: "INSIGHTS",
    title: "Why BTL Marketing Still Wins in Rural India",
    excerpt:
      "Digital adoption is rising, but face-to-face brand interactions remain the most trusted channel in India's heartland markets.",
  },
  {
    date: "Feb 28, 2025",
    cat: "EVENTS",
    title: "Behind the Scenes: Managing a 10,000-Person Product Launch",
    excerpt:
      "From logistics to live entertainment — how our team pulled off one of India's biggest FMCG launches in under 12 weeks.",
  },
  {
    date: "Jan 15, 2025",
    cat: "STRATEGY",
    title: "The Phygital Future of Brand Activation",
    excerpt:
      "Merging physical events with digital touchpoints creates exponentially richer, more measurable consumer experiences.",
  },
];

const CLIENTS = [
  "HUL",
  "Pepsi",
  "Coca-Cola",
  "Marico",
  "ITC",
  "Dabur",
  "Nestlé",
  "Britannia",
  "Godrej",
  "Emami",
  "Himalaya",
  "Patanjali",
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function gotoSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function SectionLabel({ num, text }: { num: string; text: string }) {
  return (
    <motion.div
      className="flex items-center gap-3 mb-10"
      initial="hidden"
      whileInView="visible"
      viewport={VP}
      variants={fadeIn}
      transition={{ duration: 0.5 }}
    >
      <span
        style={{ fontFamily: "'DM Mono', monospace" }}
        className="text-xs tracking-[0.28em] text-primary"
      >
        {num}
      </span>
      <motion.div
        className="h-px bg-primary"
        initial={{ width: 0 }}
        whileInView={{ width: 32 }}
        viewport={VP}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      />
      <span className="text-xs tracking-[0.32em] uppercase text-muted-foreground font-medium">
        {text}
      </span>
    </motion.div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({ active, opaque }: { active: string; opaque: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id: string) => {
    gotoSection(id);
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        opaque
          ? "bg-black/96 backdrop-blur-sm border-b border-border"
          : "bg-transparent"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        <button
          onClick={() => handleNav("home")}
          style={{ fontFamily: "'Cinzel', serif" }}
          className="text-2xl font-bold tracking-wider text-primary leading-none"
        >
          AbyBaby<span className="text-foreground/80 ml-1.5">Group</span>
        </button>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(({ label, id }, i) => (
            <motion.button
              key={id}
              onClick={() => handleNav(id)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
              className={`text-xs tracking-[0.18em] uppercase font-medium transition-colors duration-200 hover:text-primary ${
                active === id ? "text-primary" : "text-foreground/60"
              }`}
            >
              {label}
            </motion.button>
          ))}
        </div>

        <motion.button
          onClick={() => handleNav("contact")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="hidden lg:flex items-center gap-2 px-5 py-2.5 border border-primary text-primary text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          Get in Touch
        </motion.button>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-foreground/80 p-2 hover:text-primary transition-colors"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <motion.div
          className="lg:hidden bg-black border-t border-border px-6 py-8 flex flex-col gap-5"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {NAV_LINKS.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className="text-left text-sm tracking-[0.2em] uppercase text-foreground/70 hover:text-primary transition-colors"
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => handleNav("contact")}
            className="mt-2 self-start px-5 py-3 border border-primary text-primary text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all"
          >
            Get in Touch
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroLine({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function Hero() {
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const handler = () => setParallax(window.scrollY * 0.25);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <div className="absolute inset-0 bg-black overflow-hidden">
        <div
          style={{
            transform: `translateY(${parallax}px)`,
            willChange: "transform",
          }}
          className="absolute inset-[-10%]"
        >
          <img
            src="https://images.unsplash.com/photo-1562649268-bd8fa4cf7ad7?w=1800&h=1000&fit=crop&auto=format"
            alt="Large-scale event stage with audience"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
      </div>

      {/* Animated gold vertical rule */}
      <motion.div
        className="absolute left-12 top-0 w-px bg-primary/25 hidden lg:block"
        initial={{ height: 0 }}
        animate={{ height: "100%" }}
        transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-16">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.div
              className="h-px bg-primary"
              initial={{ width: 0 }}
              animate={{ width: 40 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            />
            <span className="text-primary text-xs tracking-[0.35em] uppercase font-medium">
              India's Premier BTL & Event Company
            </span>
          </motion.div>

          {/* Heading — line-by-line reveal */}
          <h1
            style={{ fontFamily: "'Cinzel', serif" }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-bold text-foreground leading-[1.05] mb-8"
          >
            <HeroLine delay={0.55}>We Create</HeroLine>
            <HeroLine delay={0.7}>
              <span className="text-primary">Extraordinary</span>
            </HeroLine>
            <HeroLine delay={0.85}>Experiences</HeroLine>
          </h1>

          {/* Expanding gold rule */}
          <motion.div
            className="h-px bg-primary mb-8"
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
          />

          {/* Subtext */}
          <motion.p
            className="text-foreground/65 text-lg lg:text-xl max-w-xl leading-relaxed mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
          >
            AbyBaby Group — 25 years of crafting unforgettable brand
            activations, cultural festivals, and corporate events across India.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.25 }}
          >
            <motion.button
              onClick={() => gotoSection("gallery")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground text-sm tracking-widest uppercase font-semibold hover:bg-primary/85 transition-colors duration-300 group"
            >
              Explore Our Work
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform"
              />
            </motion.button>
            <motion.button
              onClick={() => gotoSection("contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-4 border border-foreground/35 text-foreground/75 text-sm tracking-widest uppercase font-medium hover:border-primary hover:text-primary transition-all duration-300"
            >
              Contact Us
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Client ticker */}
      <div className="relative z-10 mt-auto border-t border-border/40">
        <motion.div
          className="bg-black/70 backdrop-blur-sm py-4 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <div
            className="flex gap-16 whitespace-nowrap"
            style={{ animation: "ticker 28s linear infinite" }}
          >
            {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((c, i) => (
              <span
                key={i}
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="text-foreground/30 text-xs tracking-[0.35em] uppercase"
              >
                {c}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-24 right-12 flex-col items-center gap-2 hidden lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.6 }}
      >
        <motion.div
          className="w-px bg-primary/35"
          initial={{ height: 0 }}
          animate={{ height: 48 }}
          transition={{ duration: 0.7, delay: 1.7 }}
        />
        <span
          style={{
            fontFamily: "'DM Mono', monospace",
            writingMode: "vertical-rl",
          }}
          className="text-foreground/30 text-xs tracking-[0.28em] uppercase"
        >
          Scroll
        </span>
      </motion.div>
    </section>
  );
}

// ─── Stats ────────────────────────────────────────────────────────────────────

function StatCell({
  value,
  suffix,
  label,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  delay: number;
}) {
  const { ref, visible } = useInView("-60px");
  const count = useCounter(value, visible);
  return (
    <motion.div
      ref={ref}
      className="py-12 px-6 text-center"
      initial="hidden"
      whileInView="visible"
      viewport={VP}
      variants={fadeUp}
      transition={{ ...T, delay }}
    >
      <div
        style={{ fontFamily: "'Cinzel', serif" }}
        className="text-4xl lg:text-5xl font-bold text-primary mb-2"
      >
        {count.toLocaleString()}
        {suffix}
      </div>
      <div
        style={{ fontFamily: "'DM Mono', monospace" }}
        className="text-muted-foreground text-xs tracking-[0.22em] uppercase"
      >
        {label}
      </div>
    </motion.div>
  );
}

function Stats() {
  return (
    <section className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
          {STATS.map((s, i) => (
            <StatCell
              key={i}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="py-24 lg:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionLabel num="01" text="About Us" />

        {/* Main split grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center mb-24 lg:mb-36">
          {/* Text — slides in from left */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VP}
            variants={stagger}
          >
            <motion.h2
              style={{ fontFamily: "'Cinzel', serif" }}
              className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-8"
              variants={fadeUp}
              transition={T}
            >
              Crafting Extraordinary
              <br />
              <span className="text-primary">Brand Experiences</span>
              <br />
              Since 1999
            </motion.h2>

            <motion.div
              className="h-px bg-primary mb-8"
              variants={{ hidden: { width: 0 }, visible: { width: 64 } }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />

            <motion.p
              className="text-foreground/65 leading-relaxed mb-5"
              variants={fadeUp}
              transition={T}
            >
              AbyBaby Group is India's leading BTL Marketing and Event
              Activation company, with a legacy spanning 25 years. We have
              shaped the way brands connect with consumers — from the remotest
              rural haats to the grandest urban stages.
            </motion.p>
            <motion.p
              className="text-foreground/65 leading-relaxed mb-10"
              variants={fadeUp}
              transition={T}
            >
              With over 100 premium clients, 10 branches spanning the
              subcontinent, and more than 5,000 projects delivered, we bring
              unmatched strategic depth and operational excellence to every
              engagement.
            </motion.p>

            <motion.div className="space-y-4" variants={staggerFast}>
              {[
                "Pan-India presence across 10+ branch offices",
                "Specialists in rural & urban BTL activations",
                "Full-service event production capabilities",
                "Award-winning creative & strategy team",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3"
                  variants={fadeUp}
                  transition={Tfast}
                >
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={VP}
                    transition={{ duration: 0.3, delay: 0.1 * i }}
                  />
                  <span className="text-foreground/65 text-sm leading-relaxed">
                    {item}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image — slides in from right */}
          <motion.div
            className="relative"
            initial="hidden"
            whileInView="visible"
            viewport={VP}
            variants={slideRight}
            transition={T}
          >
            <div className="aspect-[4/5] bg-muted overflow-hidden">
              <motion.img
                src="https://images.unsplash.com/photo-1585371843734-1800eada9acc?w=700&h=900&fit=crop&auto=format"
                alt="Cultural dance performance at AbyBaby event"
                className="w-full h-full object-cover"
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                viewport={VP}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </div>
            {/* Gold frame accents */}
            <motion.div
              className="absolute -bottom-5 -right-5 w-36 h-36 border-2 border-primary -z-10"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VP}
              transition={{ duration: 0.5, delay: 0.3 }}
            />
            <motion.div
              className="absolute -top-5 -left-5 w-24 h-24 border border-primary/30 -z-10"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VP}
              transition={{ duration: 0.5, delay: 0.45 }}
            />
            {/* Year badge */}
            <motion.div
              className="absolute -bottom-3 left-8 bg-primary px-6 py-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div
                style={{ fontFamily: "'Cinzel', serif" }}
                className="text-3xl font-bold text-primary-foreground leading-none"
              >
                25
              </div>
              <div
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="text-primary-foreground/80 text-xs tracking-widest mt-1"
              >
                YEARS
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Values grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          variants={stagger}
        >
          <motion.div variants={fadeUp} transition={T} className="mb-12">
            <h3
              style={{ fontFamily: "'Cinzel', serif" }}
              className="text-3xl lg:text-4xl font-bold text-foreground"
            >
              What Drives <span className="text-primary">Us</span>
            </h3>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 bg-border gap-px">
            {VALUES.map(({ Icon, title, desc }, i) => (
              <motion.div
                key={i}
                className="group bg-background p-8 lg:p-10 hover:bg-primary/5 transition-colors duration-300 cursor-default"
                variants={fadeUp}
                transition={{ ...Tfast, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <motion.div
                  className="w-10 h-10 border border-primary/40 flex items-center justify-center mb-5 group-hover:border-primary group-hover:bg-primary/10 transition-all duration-300"
                  whileHover={{ rotate: 5 }}
                >
                  <Icon size={16} className="text-primary" />
                </motion.div>
                <h4
                  style={{ fontFamily: "'Cinzel', serif" }}
                  className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300"
                >
                  {title}
                </h4>
                <p className="text-foreground/58 text-sm leading-relaxed">
                  {desc}
                </p>
                <motion.div
                  className="mt-5 h-px bg-primary"
                  initial={{ width: 0 }}
                  whileInView={{ width: 24 }}
                  viewport={VP}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────

function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-36 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionLabel num="02" text="Our Work" />
        <div className="flex items-end justify-between mb-12">
          <motion.h2
            style={{ fontFamily: "'Cinzel', serif" }}
            className="text-4xl lg:text-5xl font-bold text-foreground"
            initial="hidden"
            whileInView="visible"
            viewport={VP}
            variants={slideLeft}
            transition={T}
          >
            A Glimpse of
            <br />
            <span className="text-primary">Our Portfolio</span>
          </motion.h2>
          <motion.span
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="hidden lg:block text-muted-foreground text-xs tracking-widest uppercase"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VP}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Selected Projects
          </motion.span>
        </div>

        {/* Staggered masonry columns */}
        <motion.div
          className="columns-2 lg:columns-3 gap-3 lg:gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
        >
          {GALLERY.map((img, i) => (
            <motion.div
              key={i}
              className="break-inside-avoid mb-3 lg:mb-4 group relative overflow-hidden bg-muted"
              variants={fadeUp}
              transition={{ ...Tfast, delay: i * 0.07 }}
              whileHover={{ scale: 1.01 }}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-auto object-cover block"
                style={{
                  transition:
                    "transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)",
                }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/65 transition-all duration-500 flex items-end p-4 lg:p-5">
                <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                  <div className="w-6 h-px bg-primary mb-2" />
                  <p className="text-foreground text-sm font-medium tracking-wide">
                    {img.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Festival ────────────────────────────────────────────────────────────────

function Festival() {
  return (
    <section id="festival" className="py-24 lg:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionLabel num="03" text="Festivals & Events" />
        <motion.h2
          style={{ fontFamily: "'Cinzel', serif" }}
          className="text-4xl lg:text-5xl font-bold text-foreground mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          variants={fadeUp}
          transition={T}
        >
          <span className="text-primary">Signature</span> Activations
        </motion.h2>

        <motion.div
          className="grid lg:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          variants={stagger}
        >
          {FESTIVALS.map((f, i) => (
            <motion.div
              key={i}
              className="group relative overflow-hidden bg-muted"
              style={{ aspectRatio: "3/4" }}
              variants={fadeUp}
              transition={{ ...T, delay: i * 0.13 }}
              whileHover={{ y: -6 }}
            >
              <img
                src={f.img}
                alt={f.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

              {/* Date badge */}
              <motion.div
                className="absolute top-6 left-6 bg-primary px-4 py-3 text-center"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VP}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
              >
                <div
                  style={{ fontFamily: "'Cinzel', serif" }}
                  className="text-xl font-bold text-primary-foreground leading-none"
                >
                  {f.date}
                </div>
                <div
                  style={{ fontFamily: "'DM Mono', monospace" }}
                  className="text-primary-foreground/80 text-xs tracking-widest mt-0.5"
                >
                  {f.year}
                </div>
              </motion.div>

              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-7">
                <div className="w-8 h-px bg-primary mb-4" />
                <h3
                  style={{ fontFamily: "'Cinzel', serif" }}
                  className="text-xl font-bold text-foreground mb-3"
                >
                  {f.title}
                </h3>
                <p className="text-foreground/65 text-sm leading-relaxed mb-5">
                  {f.desc}
                </p>
                <button className="flex items-center gap-2 text-primary text-xs tracking-widest uppercase font-medium group-hover:gap-3 transition-all duration-300">
                  Read More <ArrowRight size={12} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Blog ─────────────────────────────────────────────────────────────────────

function Blog() {
  return (
    <section id="blog" className="py-24 lg:py-36 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionLabel num="04" text="Latest Stories" />
        <div className="flex items-end justify-between mb-16">
          <motion.h2
            style={{ fontFamily: "'Cinzel', serif" }}
            className="text-4xl lg:text-5xl font-bold text-foreground"
            initial="hidden"
            whileInView="visible"
            viewport={VP}
            variants={slideLeft}
            transition={T}
          >
            Ideas &<br />
            <span className="text-primary">Perspectives</span>
          </motion.h2>
          <motion.button
            className="hidden lg:flex items-center gap-2 text-primary text-xs tracking-widest uppercase font-medium hover:gap-4 transition-all duration-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VP}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            All Articles <ArrowRight size={12} />
          </motion.button>
        </div>

        <motion.div
          className="divide-y divide-border"
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          variants={stagger}
        >
          {BLOGS.map((b, i) => (
            <motion.article
              key={i}
              className="group py-10 grid lg:grid-cols-[180px_1fr_32px] gap-6 lg:gap-10 items-start hover:bg-background/50 px-4 -mx-4 transition-colors duration-300 cursor-pointer"
              variants={fadeUp}
              transition={{ ...T, delay: i * 0.12 }}
            >
              <div className="flex-shrink-0">
                <span
                  style={{ fontFamily: "'DM Mono', monospace" }}
                  className="text-primary text-xs tracking-[0.22em] uppercase"
                >
                  {b.cat}
                </span>
                <div className="text-muted-foreground text-xs mt-1.5">
                  {b.date}
                </div>
              </div>
              <div>
                <h3
                  style={{ fontFamily: "'Cinzel', serif" }}
                  className="text-xl lg:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300"
                >
                  {b.title}
                </h3>
                <p className="text-foreground/58 text-sm leading-relaxed max-w-2xl">
                  {b.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-end pt-1">
                <ArrowRight
                  size={18}
                  className="text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  const inputClass =
    "w-full bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary transition-colors duration-200";

  return (
    <section id="contact" className="py-24 lg:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionLabel num="05" text="Reach Us" />
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 lg:gap-28">
          {/* Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VP}
            variants={slideLeft}
            transition={T}
          >
            <h2
              style={{ fontFamily: "'Cinzel', serif" }}
              className="text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-8"
            >
              Let's Create
              <br />
              Something
              <br />
              <span className="text-primary">Extraordinary</span>
            </h2>
            <div className="w-16 h-px bg-primary mb-8" />
            <p className="text-foreground/60 leading-relaxed mb-12">
              Ready to elevate your brand's presence? Our team of experts is
              here to transform your vision into an unforgettable experience.
            </p>

            <motion.div
              className="space-y-7"
              initial="hidden"
              whileInView="visible"
              viewport={VP}
              variants={staggerFast}
            >
              {[
                { Icon: Phone, label: "Phone", value: "+91 98765 43210" },
                { Icon: Mail, label: "Email", value: "hello@abybabygroup.com" },
                {
                  Icon: MapPin,
                  label: "Headquarters",
                  value: "Mumbai, Maharashtra, India",
                },
              ].map(({ Icon, label, value }, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-4"
                  variants={fadeUp}
                  transition={Tfast}
                >
                  <motion.div
                    className="w-10 h-10 border border-primary/40 flex items-center justify-center flex-shrink-0 hover:border-primary hover:bg-primary/10 transition-all duration-200"
                    whileHover={{ rotate: 5 }}
                  >
                    <Icon size={15} className="text-primary" />
                  </motion.div>
                  <div>
                    <div
                      style={{ fontFamily: "'DM Mono', monospace" }}
                      className="text-muted-foreground text-xs tracking-widest uppercase mb-1"
                    >
                      {label}
                    </div>
                    <div className="text-foreground text-sm">{value}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="flex gap-3 mt-12"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <motion.button
                  key={i}
                  className="w-10 h-10 border border-border flex items-center justify-center text-foreground/45 hover:border-primary hover:text-primary transition-all duration-200"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={15} />
                </motion.button>
              ))}
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={VP}
            variants={stagger}
          >
            <motion.div
              className="grid sm:grid-cols-2 gap-5"
              variants={staggerFast}
            >
              {[
                {
                  key: "name",
                  label: "Full Name",
                  type: "text",
                  placeholder: "Rajesh Kumar",
                },
                {
                  key: "phone",
                  label: "Phone Number",
                  type: "tel",
                  placeholder: "+91 98765 43210",
                },
              ].map(({ key, label, type, placeholder }) => (
                <motion.div key={key} variants={fadeUp} transition={Tfast}>
                  <label
                    style={{ fontFamily: "'DM Mono', monospace" }}
                    className="block text-xs tracking-[0.22em] uppercase text-muted-foreground mb-2"
                  >
                    {label}
                  </label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={form[key as keyof typeof form]}
                    onChange={(e) =>
                      setForm({ ...form, [key]: e.target.value })
                    }
                    className={inputClass}
                  />
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} transition={Tfast}>
              <label
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="block text-xs tracking-[0.22em] uppercase text-muted-foreground mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                placeholder="rajesh@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
              />
            </motion.div>

            <motion.div variants={fadeUp} transition={Tfast}>
              <label
                style={{ fontFamily: "'DM Mono', monospace" }}
                className="block text-xs tracking-[0.22em] uppercase text-muted-foreground mb-2"
              >
                Tell Us About Your Event
              </label>
              <textarea
                rows={5}
                placeholder="Describe your event requirements, scale, and timeline..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClass} resize-none`}
              />
            </motion.div>

            <motion.button
              type="submit"
              className="w-full py-4 bg-primary text-primary-foreground text-sm tracking-widest uppercase font-semibold hover:bg-primary/85 transition-colors flex items-center justify-center gap-2 group"
              variants={fadeUp}
              transition={Tfast}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {sent ? "Message Sent!" : "Send Message"}
              {!sent && (
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-black border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          variants={stagger}
        >
          {/* Brand */}
          <motion.div variants={fadeUp} transition={T}>
            <div
              style={{ fontFamily: "'Cinzel', serif" }}
              className="text-2xl font-bold text-primary tracking-wider mb-4"
            >
              AbyBaby<span className="text-foreground/55 ml-1">Group</span>
            </div>
            <p className="text-foreground/45 text-sm leading-relaxed mb-6">
              India's leading BTL Marketing & Event Activation Company,
              delivering extraordinary brand experiences since 1999.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <motion.button
                  key={i}
                  className="w-8 h-8 border border-border/60 flex items-center justify-center text-foreground/35 hover:text-primary hover:border-primary transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon size={13} />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp} transition={{ ...T, delay: 0.1 }}>
            <h4
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="text-xs tracking-[0.28em] uppercase text-foreground/40 mb-6"
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map(({ label, id }) => (
                <li key={id}>
                  <button
                    onClick={() => gotoSection(id)}
                    className="text-foreground/55 text-sm hover:text-primary transition-colors duration-200"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Offerings */}
          <motion.div variants={fadeUp} transition={{ ...T, delay: 0.2 }}>
            <h4
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="text-xs tracking-[0.28em] uppercase text-foreground/40 mb-6"
            >
              What We Do
            </h4>
            <ul className="space-y-3">
              {OFFERINGS.map((o) => (
                <li key={o}>
                  <span className="text-foreground/55 text-sm hover:text-primary transition-colors duration-200 cursor-default">
                    {o}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeUp} transition={{ ...T, delay: 0.3 }}>
            <h4
              style={{ fontFamily: "'DM Mono', monospace" }}
              className="text-xs tracking-[0.28em] uppercase text-foreground/40 mb-6"
            >
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone
                  size={13}
                  className="text-primary mt-0.5 flex-shrink-0"
                />
                <span className="text-foreground/55 text-sm">
                  +91 98765 43210
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={13} className="text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground/55 text-sm">
                  hello@abybabygroup.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={13}
                  className="text-primary mt-0.5 flex-shrink-0"
                />
                <span className="text-foreground/55 text-sm">
                  Mumbai, Maharashtra, India
                </span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <div className="border-t border-border/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-foreground/28 text-xs tracking-wide">
            © {new Date().getFullYear()} AbyBaby Group. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <span
                key={item}
                className="text-foreground/28 text-xs hover:text-primary cursor-pointer transition-colors duration-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map(({ id }) =>
      document.getElementById(id),
    ).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.25 },
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-33.33%); }
        }
        body { font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #080808; }
        ::-webkit-scrollbar-thumb { background: #C9963A; border-radius: 0; }
        * { scrollbar-width: thin; scrollbar-color: #C9963A #080808; }
      `}</style>

      <Navbar active={activeSection} opaque={scrollY > 60} />
      <Hero />
      <Stats />
      <About />
      <Gallery />
      <Festival />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}
