'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Download, Mail } from 'lucide-react';
import Magnetic from '@/components/ui/Magnetic';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import { usePrefersReducedMotion } from '@/lib/motion';

const RESUME = '/resume/Rushikesh_Hulage_Resume.pdf';
const EMAIL = 'hulagerushikesh@gmail.com';

const smallLinks = [
  { label: 'GitHub', href: 'https://github.com/hulagerushikesh', Icon: GithubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/RushikeshHulage/', Icon: LinkedinIcon },
];

// The facts a recruiter screens for, in the order they usually ask.
const facts = [
  { k: 'Current role', v: 'Software Engineer, Customer Identity & Access Management team, Telstra' },
  { k: 'Experience', v: '3+ years, since July 2023' },
  { k: 'Expertise', v: 'Identity and sign-in (OAuth 2.0, OpenID Connect, SSO), Java backend services' },
  { k: 'Also builds', v: 'AI applications in Python: document Q&A, AI agents, search' },
  { k: 'Education', v: 'B.Tech EXTC, VJTI Mumbai, 2023' },
  { k: 'Open to', v: 'SDE-2, senior backend and AI engineer roles' },
  { k: 'Location', v: 'Pune · remote or relocation' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  // Cursor parallax for the ambient background — a soft spring so it drifts,
  // not snaps. Disabled for reduced-motion and touch (no hover) devices.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const ox = useSpring(px, { stiffness: 40, damping: 18, mass: 0.6 });
  const oy = useSpring(py, { stiffness: 40, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      px.set(nx * 60);
      py.set(ny * 60);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion, px, py]);

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <motion.div
        className="grid-bg"
        aria-hidden="true"
        style={{ x: reducedMotion ? 0 : ox, y: reducedMotion ? 0 : oy }}
      />

      <motion.div
        className="section-container hero-grid"
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          paddingTop: 'clamp(116px, 16vh, 170px)',
          paddingBottom: 'clamp(56px, 9vh, 100px)',
          opacity: reducedMotion ? 1 : heroOpacity,
          y: reducedMotion ? 0 : heroY,
        }}
      >
        {/* ── LEFT: who I am ─────────────────────────────────────── */}
        <div className="hero-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass hero-pill"
          >
            <span className="hero-pill-dot">
              <span className="animate-pulse-glow hero-pill-ring" />
            </span>
            Open to new roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="hero-name"
          >
            Rushikesh Hulage
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="hero-role"
          >
            Software Engineer · <span className="hero-accent">Customer Identity &amp; AI</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="hero-summary"
          >
            <p>
              I&apos;m a software engineer working where security meets everyday customer
              experience. At Telstra, I&apos;m part of the Customer Identity and Access Management
              team, building and maintaining the backend services that handle customer
              registration, sign-in and account management with OAuth 2.0, OpenID Connect and
              single sign-on. I&apos;ve also supported the team&apos;s move to OpenShift, helping
              with authentication changes for 15+ enterprise applications.
            </p>
            <p>
              Alongside this, I build AI applications in Python, such as document Q&amp;A, AI
              agents and search. I take each one from idea to a live product and measure how well
              it actually performs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', margin: '4px 0 28px' }}
          >
            <Magnetic>
              <a href={RESUME} className="btn-primary" target="_blank" rel="noopener noreferrer">
                <Download size={17} aria-hidden="true" /> Résumé (PDF)
              </a>
            </Magnetic>
            <a href={`mailto:${EMAIL}`} className="btn-secondary">
              <Mail size={17} aria-hidden="true" /> Email me
            </a>
          </motion.div>

          <motion.nav
            aria-label="Profiles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.66 }}
            className="hero-links"
          >
            {smallLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                <Icon size={15} aria-hidden="true" />
                {label}
              </a>
            ))}
            <a href="#projects" className="link-underline">
              See my work ↓
            </a>
          </motion.nav>
        </div>

        {/* ── RIGHT: profile at a glance ─────────────────────────── */}
        <motion.aside
          aria-label="Profile at a glance"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="glass hero-card"
        >
          <div className="hero-card-head">
            <div className="hero-avatar" aria-hidden="true">
              RH
            </div>
            <div>
              <div className="hero-card-name">At a glance</div>
              <div className="hero-card-sub">For recruiters and hiring managers</div>
            </div>
          </div>
          <dl className="hero-facts">
            {facts.map(({ k, v }) => (
              <div key={k} className="hero-fact">
                <dt className="hero-fact-k">{k}</dt>
                <dd className="hero-fact-v">{v}</dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      </motion.div>
    </section>
  );
}
