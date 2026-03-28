import { useEffect, useState } from 'react';
import {
  motion,
  MotionConfig,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  Mail,
  Sparkles,
  Workflow,
} from 'lucide-react';
import {
  experienceItems,
  focusAreas,
  heroStats,
  navigationItems,
  personalInfo,
  principles,
  projects,
  skillGroups,
  socialLinks,
  techTicker,
} from './data/portfolio';

const sectionIds = navigationItems.map(item => item.id);

const skillIconMap = {
  bot: Bot,
  code: Code2,
  database: Database,
  workflow: Workflow,
};

const socialIconMap = {
  github: GitBranch,
  linkedin: BriefcaseBusiness,
  mail: Mail,
};

const ambientNodes = [
  { left: '7%', top: '12%', size: 8, delay: 0, duration: 14 },
  { left: '18%', top: '72%', size: 10, delay: 1.2, duration: 18 },
  { left: '31%', top: '22%', size: 6, delay: 0.6, duration: 16 },
  { left: '49%', top: '62%', size: 12, delay: 1.8, duration: 20 },
  { left: '67%', top: '18%', size: 8, delay: 0.8, duration: 17 },
  { left: '82%', top: '76%', size: 10, delay: 2.1, duration: 19 },
  { left: '91%', top: '30%', size: 6, delay: 1.1, duration: 15 },
];

const signalBeams = [
  { left: '11%', height: '30vh', delay: 0.2, duration: 9 },
  { left: '28%', height: '24vh', delay: 1.1, duration: 11 },
  { left: '74%', height: '35vh', delay: 0.4, duration: 10 },
  { left: '88%', height: '26vh', delay: 1.8, duration: 12 },
];

const meteorStrikes = [
  { top: '10%', left: '-10%', delay: 0.4, duration: 6.8 },
  { top: '38%', left: '-22%', delay: 2.8, duration: 7.4 },
  { top: '68%', left: '-16%', delay: 1.5, duration: 8.1 },
];

const showcaseCards = [
  {
    id: '01',
    title: 'Interface Layer',
    copy: 'Expressive React systems with motion, hierarchy, and clean user flow.',
    tags: ['React', 'Motion', 'UX'],
    rotate: -5,
    width: 88,
    offset: 0,
    accent: 'from-cyan-400/30 via-sky-400/10 to-slate-950/40',
    border: 'border-cyan-300/20',
  },
  {
    id: '02',
    title: 'Backend Layer',
    copy: 'Node.js, APIs, data design, and the architecture that keeps products stable.',
    tags: ['Node.js', 'APIs', 'MongoDB'],
    rotate: -1,
    width: 82,
    offset: 8,
    accent: 'from-violet-400/28 via-fuchsia-400/10 to-slate-950/40',
    border: 'border-violet-300/20',
  },
  {
    id: '03',
    title: 'Intelligence Layer',
    copy: 'AI-assisted workflows, local LLM integrations, and automation-oriented features.',
    tags: ['Ollama', 'AI', 'Automation'],
    rotate: 4,
    width: 76,
    offset: 16,
    accent: 'from-white/18 via-cyan-300/10 to-slate-950/40',
    border: 'border-white/15',
  },
];

const showcaseSignals = [
  { label: 'Stack', value: 'MERN + AI' },
  { label: 'Mode', value: 'Design to deploy' },
  { label: 'Focus', value: 'Scalable product systems' },
];

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.2,
  });

  useEffect(() => {
    const updatePointer = event => {
      document.documentElement.style.setProperty(
        '--pointer-x',
        `${event.clientX}px`
      );
      document.documentElement.style.setProperty(
        '--pointer-y',
        `${event.clientY}px`
      );
    };

    const updateTouchPointer = event => {
      const touch = event.touches?.[0];

      if (!touch) {
        return;
      }

      document.documentElement.style.setProperty(
        '--pointer-x',
        `${touch.clientX}px`
      );
      document.documentElement.style.setProperty(
        '--pointer-y',
        `${touch.clientY}px`
      );
    };

    window.addEventListener('mousemove', updatePointer);
    window.addEventListener('touchmove', updateTouchPointer, {
      passive: true,
    });

    return () => {
      window.removeEventListener('mousemove', updatePointer);
      window.removeEventListener('touchmove', updateTouchPointer);
    };
  }, []);

  useEffect(() => {
    const nodes = sectionIds
      .map(sectionId => document.getElementById(sectionId))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-38% 0px -42% 0px',
        threshold: 0.18,
      }
    );

    nodes.forEach(node => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell relative min-h-screen overflow-hidden bg-ink-950 text-slate-100">
        <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.16),transparent_28%),linear-gradient(180deg,#04050a_0%,#050814_48%,#040509_100%)]" />
        <div className="grid-overlay pointer-events-none fixed inset-0 -z-10 opacity-40" />
        <AmbientScene />

        <motion.div
          className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500"
          style={{ scaleX: progressScale }}
        />

        <Header activeSection={activeSection} />

        <main className="mx-auto flex w-full max-w-[1500px] flex-col gap-8 px-4 pb-16 pt-28 sm:px-6 lg:px-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}

function Header({ activeSection }) {
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-3">
        <div className="flex items-center justify-between gap-3 rounded-full border border-white/10 bg-slate-950/60 px-4 py-3 shadow-soft backdrop-blur-xl">
          <a
            href="#home"
            className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2"
          >
            <span className="font-display text-sm uppercase tracking-[0.35em] text-cyan-100/80">
              RK
            </span>
            <span className="hidden font-mono text-[0.72rem] uppercase tracking-[0.28em] text-slate-400 sm:inline">
              Rishi.OS
            </span>
          </a>

          <nav className="hidden items-center gap-2 lg:flex">
            {navigationItems.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  activeSection === item.id
                    ? 'bg-cyan-400/15 text-cyan-100 shadow-neon'
                    : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="btn-secondary hidden sm:inline-flex">
            Contact
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto rounded-full border border-white/10 bg-slate-950/40 px-2 py-2 backdrop-blur-xl lg:hidden">
          {navigationItems.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition ${
                activeSection === item.id
                  ? 'bg-cyan-400/15 text-cyan-100'
                  : 'text-slate-300'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

function AmbientScene() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-[15] overflow-hidden">
      {signalBeams.map(beam => (
        <motion.span
          key={beam.left}
          className="absolute top-[-12%] w-px rounded-full bg-gradient-to-b from-transparent via-cyan-300/35 to-transparent blur-[1px]"
          style={{ left: beam.left, height: beam.height }}
          animate={{
            y: ['-6%', '12%', '-6%'],
            opacity: [0.08, 0.42, 0.08],
            scaleY: [0.9, 1.08, 0.9],
          }}
          transition={{
            duration: beam.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: beam.delay,
          }}
        />
      ))}

      {meteorStrikes.map(meteor => (
        <motion.span
          key={`${meteor.top}-${meteor.left}`}
          className="ambient-meteor absolute"
          style={{ top: meteor.top, left: meteor.left }}
          animate={{
            x: ['0vw', '120vw'],
            y: ['0vh', '30vh'],
            opacity: [0, 0.9, 0],
          }}
          transition={{
            duration: meteor.duration,
            repeat: Infinity,
            ease: 'easeOut',
            delay: meteor.delay,
            repeatDelay: 2.6,
          }}
        />
      ))}

      {ambientNodes.map(node => (
        <motion.span
          key={`${node.left}-${node.top}`}
          className="absolute rounded-full border border-cyan-200/20 bg-cyan-200/15 shadow-neon"
          style={{
            left: node.left,
            top: node.top,
            width: node.size,
            height: node.size,
          }}
          animate={{
            y: [0, -26, 0],
            x: [0, 10, 0],
            opacity: [0.12, 0.7, 0.12],
            scale: [1, 1.6, 1],
          }}
          transition={{
            duration: node.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: node.delay,
          }}
        />
      ))}

      <motion.div
        className="absolute left-[12%] top-[10%] h-[32rem] w-[32rem] rounded-full border border-cyan-300/10"
        animate={{ rotate: [0, 10, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[10%] top-[38%] h-[26rem] w-[26rem] rounded-full border border-violet-300/10"
        animate={{ rotate: [0, -12, 0], scale: [1.03, 0.98, 1.03] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

function HeroShowcase() {
  return (
    <div className="relative mx-auto max-w-[580px]">
      <motion.div
        className="absolute left-8 top-10 h-44 w-44 rounded-full bg-cyan-400/18 blur-3xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-12 right-10 h-56 w-56 rounded-full bg-violet-500/18 blur-3xl"
        animate={{ scale: [1.08, 0.95, 1.08], opacity: [0.22, 0.46, 0.22] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />

      <TiltSurface
        className="glass-panel relative overflow-hidden rounded-[2rem] p-6 shadow-neon md:p-8"
        intensity={9}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.14),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.05),transparent_24%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent_38%,transparent_68%,rgba(139,92,246,0.08))]" />

        <motion.div
          className="absolute inset-x-8 top-0 h-16 bg-[linear-gradient(180deg,rgba(56,189,248,0),rgba(56,189,248,0.16),rgba(56,189,248,0))] blur-xl"
          animate={{ y: ['-20%', '135%'] }}
          transition={{ duration: 8.4, repeat: Infinity, ease: 'linear' }}
        />

        <div className="relative space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="max-w-sm">
              <p className="mono-label text-cyan-200/80">
                Experience module // live
              </p>
              <h2 className="mt-2 font-display text-2xl text-white">
                Holographic Product Deck
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                A layered view of how I build: expressive interface work,
                resilient backend systems, and intelligence woven in with
                purpose.
              </p>
            </div>

            <div className="rounded-[1.4rem] border border-emerald-400/18 bg-emerald-400/10 px-4 py-3 text-right">
              <p className="mono-label text-emerald-200">Live sync</p>
              <p className="mt-2 font-display text-xl text-white">Online</p>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[0.42fr_0.58fr] xl:items-center">
            <div className="space-y-4">
              {[
                {
                  label: 'Current focus',
                  title: 'AI + Automation',
                  copy: 'Building product experiences where interfaces, logic, and intelligent workflows fit together naturally.',
                },
                {
                  label: 'Build style',
                  title: 'Clean + Scalable',
                  copy: 'Balanced visual ambition with production-ready structure, maintainability, and API-first thinking.',
                },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] px-4 py-4"
                  animate={{
                    y: [0, -3, 0],
                    borderColor: [
                      'rgba(255,255,255,0.08)',
                      'rgba(56,189,248,0.2)',
                      'rgba(255,255,255,0.08)',
                    ],
                  }}
                  transition={{
                    duration: 5.8 + index * 0.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <p className="mono-label text-cyan-200/75">{item.label}</p>
                  <p className="mt-3 font-display text-2xl text-white">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {item.copy}
                  </p>
                </motion.div>
              ))}

              <div className="rounded-[1.35rem] border border-white/10 bg-slate-950/70 px-4 py-4">
                <p className="mono-label text-cyan-200/75">Signal map</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
                  {showcaseSignals.map(signal => (
                    <div
                      key={signal.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3"
                    >
                      <p className="mono-label text-cyan-200/75">
                        {signal.label}
                      </p>
                      <p className="mt-2 text-sm text-slate-100">
                        {signal.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="showcase-stage relative grid gap-4 py-3 sm:py-4">
              {showcaseCards.map((card, index) => (
                <motion.article
                  key={card.id}
                  className={`showcase-card relative rounded-[1.8rem] border ${card.border} bg-slate-950/80 p-5 backdrop-blur-2xl`}
                  style={{
                    width: `${card.width}%`,
                    marginLeft: `${card.offset}%`,
                  }}
                  animate={{
                    y: [0, -10 + index * 3, 0],
                    x: [0, 6 - index * 2, 0],
                    rotate: [card.rotate, card.rotate + 1.2, card.rotate],
                  }}
                  transition={{
                    duration: 7 + index,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <div
                    className={`absolute inset-0 rounded-[inherit] bg-gradient-to-br ${card.accent}`}
                  />
                  <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

                  <div className="relative flex h-full flex-col gap-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="mono-label text-cyan-200/75">
                          Layer {card.id}
                        </p>
                        <h3 className="mt-2 font-display text-2xl text-white">
                          {card.title}
                        </h3>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.28em] text-slate-200">
                        Live
                      </span>
                    </div>

                    <p className="max-w-xs text-sm leading-7 text-slate-300">
                      {card.copy}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-2">
                      {card.tags.map(tag => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.24em] text-slate-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}

              <motion.div
                className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"
                animate={{ opacity: [0.28, 0.8, 0.28] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </div>
      </TiltSurface>
    </div>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="section-shell scroll-mt-28 border-cyan-300/10"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.22),transparent_65%)] blur-3xl" />

      <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <Reveal className="space-y-8">
          <div className="space-y-5">
            <span className="data-pill">
              <Sparkles className="h-4 w-4" />
              {personalInfo.role}
            </span>

            <div className="space-y-4">
              <p className="mono-label">Portfolio sequence // 01</p>
              <h1 className="max-w-4xl font-display text-5xl leading-[0.96] text-white sm:text-6xl lg:text-7xl">
                Panuganti
                <span className="block bg-gradient-to-r from-white via-cyan-200 to-violet-200 bg-clip-text text-transparent">
                  Rishi Kumar
                </span>
                <span className="block text-glow text-cyan-300">Goud</span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                {personalInfo.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">
              Explore Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-secondary">
              Open Contact Channel
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {heroStats.map((stat, index) => (
              <Reveal
                key={stat.label}
                delay={0.08 + index * 0.08}
                className="glass-panel relative overflow-hidden p-5"
              >
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
                <p className="font-display text-2xl text-white">{stat.value}</p>
                <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {socialLinks.map(link => {
              const Icon = socialIconMap[link.icon];

              return (
                <a key={link.label} href={link.href} className="social-chip">
                  <Icon className="h-4 w-4" />
                  {link.label}
                </a>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.14} className="relative">
          <HeroShowcase />
        </Reveal>
      </div>

      <Reveal delay={0.2} className="mt-12">
        <div className="glass-panel overflow-hidden rounded-full px-4 py-3">
          <div className="marquee-track flex min-w-max gap-4">
            {[...techTicker, ...techTicker].map((item, index) => (
              <span key={`${item}-${index}`} className="ticker-chip">
                {item}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section-shell scroll-mt-28">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="space-y-6">
          <SectionHeading
            eyebrow="About"
            title="Building products where clean systems meet cinematic experiences."
            description={personalInfo.availability}
          />

          <div className="space-y-5 text-lg leading-8 text-slate-300">
            {personalInfo.bio.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="glass-panel flex flex-wrap gap-3 p-5">
            {focusAreas.map(area => (
              <span key={area} className="capability-chip">
                {area}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {principles.map((principle, index) => (
            <Reveal
              key={principle.title}
              delay={0.08 + index * 0.08}
              className={`glass-panel p-6 ${
                index === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <p className="mono-label text-cyan-200/75">
                Principle 0{index + 1}
              </p>
              <h3 className="mt-4 font-display text-2xl text-white">
                {principle.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-300">
                {principle.description}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.28} className="glass-panel p-6 md:col-span-2">
            <p className="mono-label text-cyan-200/75">Operating mode</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <StatBlock label="Design Language" value="Minimal Sci-Fi" />
              <StatBlock label="Build Style" value="Scalable + Clean" />
              <StatBlock label="Problem Space" value="Business Utility" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="section-shell scroll-mt-28">
      <Reveal>
        <SectionHeading
          eyebrow="Skills"
          title="A stack designed for modern interfaces, strong backends, and intelligent tooling."
          description="The goal is not just to make features work. It is to make them feel deliberate, scalable, and ready for real use."
        />
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {skillGroups.map((group, index) => {
          const Icon = skillIconMap[group.icon];

          return (
            <Reveal key={group.title} delay={0.08 + index * 0.08}>
              <TiltSurface
                className="glass-panel skill-surface relative h-full overflow-hidden p-6"
                intensity={8}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-r ${group.accent}`}
                />
                <motion.div
                  className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/80 to-transparent"
                  animate={{ x: ['-130%', '130%'] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: index * 0.4,
                  }}
                />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 text-cyan-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="mono-label text-cyan-200/70">Toolkit</p>
                      <h3 className="font-display text-2xl text-white">
                        {group.title}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {group.items.map(item => (
                      <span key={item} className="capability-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltSurface>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="section-shell scroll-mt-28">
      <Reveal>
        <SectionHeading
          eyebrow="Projects"
          title="Selected builds focused on product clarity, integrations, and intelligent workflows."
          description="A mix of production-minded interfaces, backend-heavy systems, and experiments that point toward AI-assisted product design."
        />
      </Reveal>

      <div className="mt-10 space-y-6">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={0.08 + index * 0.08}>
            <TiltSurface
              className="project-surface grid gap-6 xl:grid-cols-[1.05fr_0.95fr]"
              intensity={5}
            >
              <div className="flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="data-pill">Signal {project.index}</span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.26em] text-slate-400">
                      {project.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl text-white sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                      {project.description}
                    </p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="mono-label text-cyan-200/75">Contribution</p>
                    <p className="mt-3 leading-7 text-slate-300">
                      {project.contribution}
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-3">
                    {project.stack.map(item => (
                      <span key={item} className="capability-chip">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <ProjectAction href={project.github} label="GitHub" />
                    <ProjectAction href={project.live} label="Live Demo" />
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-6">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.theme}`}
                />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                <motion.div
                  className="absolute left-0 top-0 h-full w-20 bg-[linear-gradient(90deg,rgba(56,189,248,0),rgba(56,189,248,0.16),rgba(56,189,248,0))] blur-xl"
                  animate={{ x: ['-35%', '500%'] }}
                  transition={{
                    duration: 6.8,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: index * 0.5,
                  }}
                />

                <div className="relative flex h-full flex-col justify-between gap-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="mono-label text-cyan-200/70">
                        Project preview
                      </p>
                      <p className="mt-2 font-display text-2xl text-white">
                        System highlights
                      </p>
                    </div>
                    <span className="font-display text-6xl leading-none text-white/10">
                      {project.index}
                    </span>
                  </div>

                  <div className="grid gap-4">
                    {project.highlights.map(highlight => (
                      <div
                        key={highlight}
                        className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-4"
                      >
                        <p className="mono-label text-cyan-200/70">Capability</p>
                        <p className="mt-2 text-slate-100">{highlight}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-cyan-300/10 bg-cyan-400/10 p-4">
                    <p className="mono-label text-cyan-100">Status</p>
                    <p className="mt-2 text-sm leading-6 text-slate-200">
                      Placeholder links are ready to be swapped with final GitHub
                      repositories and live deployments.
                    </p>
                  </div>
                </div>
              </div>
            </TiltSurface>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="section-shell scroll-mt-28">
      <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Hands-on experience shaped around systems, integrations, and practical problem-solving."
            description="This timeline focuses on the kind of work I am strongest at today, while the portfolio grows with more shipped case studies."
          />
        </Reveal>

        <div className="relative space-y-6 pl-6 before:absolute before:bottom-0 before:left-0 before:top-0 before:w-px before:bg-gradient-to-b before:from-cyan-300/70 before:via-violet-300/40 before:to-transparent">
          {experienceItems.map((item, index) => (
            <Reveal key={item.title} delay={0.08 + index * 0.08}>
              <article className="glass-panel relative p-6">
                <span className="absolute -left-[1.9rem] top-8 h-3 w-3 rounded-full border border-cyan-200/80 bg-cyan-300 shadow-neon" />
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.28em] text-slate-400">
                    {item.label}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl text-white">
                  {item.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-300">{item.summary}</p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {item.points.map(point => (
                    <div
                      key={point}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-6 text-slate-200"
                    >
                      {point}
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="section-shell scroll-mt-28 overflow-hidden">
      <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-end">
        <Reveal className="space-y-6">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build a product that feels futuristic and performs like it belongs in the real world."
            description="Whether it is a scalable web app, an automation-heavy workflow, or an AI-assisted product direction, I’m open to thoughtful collaborations."
          />

          <div className="flex flex-wrap gap-4">
            <a href={`mailto:${personalInfo.email}`} className="btn-primary">
              Start a conversation
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button type="button" className="btn-secondary opacity-80" disabled>
              Resume CTA Ready
              <Download className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {socialLinks.map(link => {
            const Icon = socialIconMap[link.icon];

            return (
              <Reveal key={link.label} delay={0.08}>
                <a href={link.href} className="glass-panel group block p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="mono-label text-cyan-200/75">Channel</p>
                      <h3 className="mt-3 font-display text-2xl text-white">
                        {link.label}
                      </h3>
                      <p className="mt-3 break-all text-sm leading-6 text-slate-300">
                        {link.href.replace('mailto:', '')}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-cyan-200 transition group-hover:translate-x-1 group-hover:-translate-y-1">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}

          <Reveal delay={0.14} className="glass-panel p-5 sm:col-span-2">
            <p className="mono-label text-cyan-200/75">Availability</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-display text-3xl text-white">
                  Open to full-stack, AI, and product-focused opportunities.
                </h3>
                <p className="mt-3 max-w-2xl leading-7 text-slate-300">
                  Current links and resume actions are placeholders where needed,
                  so the website is ready for your final details without blocking
                  the build.
                </p>
              </div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.3em] text-slate-500">
                {personalInfo.location}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <footer className="relative mt-10 border-t border-white/10 pt-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-400">
            {personalInfo.name} • Futuristic portfolio built with React, Tailwind
            CSS, and Framer Motion.
          </p>
          <a
            href="#home"
            className="font-mono text-[0.72rem] uppercase tracking-[0.3em] text-cyan-200/75"
          >
            Back to top
          </a>
        </div>
      </footer>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="space-y-4">
      <p className="mono-label text-cyan-200/80">{eyebrow}</p>
      <h2 className="max-w-4xl font-display text-4xl leading-tight text-white sm:text-5xl">
        {title}
      </h2>
      <p className="max-w-2xl text-lg leading-8 text-slate-300">
        {description}
      </p>
    </div>
  );
}

function TiltSurface({ children, className = '', intensity = 8 }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glowOpacity = useMotionValue(0.18);

  const smoothRotateX = useSpring(rotateX, {
    stiffness: 140,
    damping: 20,
    mass: 0.45,
  });
  const smoothRotateY = useSpring(rotateY, {
    stiffness: 140,
    damping: 20,
    mass: 0.45,
  });
  const smoothGlowOpacity = useSpring(glowOpacity, {
    stiffness: 120,
    damping: 22,
    mass: 0.4,
  });

  const spotlight = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.18), transparent 34%)`;

  const handlePointerMove = event => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width;
    const relativeY = (event.clientY - bounds.top) / bounds.height;

    rotateY.set((relativeX - 0.5) * intensity);
    rotateX.set((0.5 - relativeY) * intensity);
    glowX.set(relativeX * 100);
    glowY.set(relativeY * 100);
    glowOpacity.set(0.95);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
    glowX.set(50);
    glowY.set(50);
    glowOpacity.set(0.18);
  };

  return (
    <motion.div
      className={`tilt-shell relative ${className}`}
      onMouseMove={handlePointerMove}
      onMouseLeave={resetTilt}
      onFocus={resetTilt}
      style={{
        rotateX: smoothRotateX,
        rotateY: smoothRotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-screen"
        style={{
          opacity: smoothGlowOpacity,
          backgroundImage: spotlight,
        }}
      />
      {children}
    </motion.div>
  );
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StatBlock({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <p className="mono-label text-cyan-200/75">{label}</p>
      <p className="mt-3 text-base text-slate-100">{value}</p>
    </div>
  );
}

function ProjectAction({ href, label }) {
  if (!href) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-400">
        {label} Coming Soon
      </span>
    );
  }

  return (
    <a href={href} className="social-chip">
      {label}
      <ExternalLink className="h-4 w-4" />
    </a>
  );
}

export default App;
