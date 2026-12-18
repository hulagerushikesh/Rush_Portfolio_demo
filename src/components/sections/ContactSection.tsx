import { Mail, MapPin, ArrowUpRight, Download } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Magnetic from '@/components/ui/Magnetic';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';

const EMAIL = 'hulagerushikesh@gmail.com';
const MAILTO = `mailto:${EMAIL}`;

const channels = [
  { Icon: Mail, label: 'Email', value: EMAIL, href: MAILTO },
  { Icon: LinkedinIcon, label: 'LinkedIn', value: 'in/RushikeshHulage', href: 'https://www.linkedin.com/in/RushikeshHulage/' },
  { Icon: GithubIcon, label: 'GitHub', value: 'hulagerushikesh', href: 'https://github.com/hulagerushikesh' },
  { Icon: MapPin, label: 'Location', value: 'Pune, India · relocation or remote', href: null },
];

export default function ContactSection() {
  return (
    <section id="contact">
      <div className="section-container">
        <AnimatedSection>
          <div className="section-head">
            <span className="section-label">Contact</span>
            <h2 className="section-title">Get in <em>touch</em></h2>
            <p className="section-subtitle">
              I&apos;m open to SDE-2, senior backend and AI engineer roles, especially in
              identity, platform or agentic AI. Email is the fastest way to reach me, and my
              résumé is one click away.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.12}>
          <div
            className="section-body"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'flex-start', marginBottom: '40px' }}
          >
            <Magnetic>
              <a href={MAILTO} className="btn-primary">
                Email me <ArrowUpRight size={18} />
              </a>
            </Magnetic>
            <a
              href="/resume/Rushikesh_Hulage_Resume.pdf"
              className="btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={17} aria-hidden="true" /> Résumé (PDF)
            </a>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div
            className="section-body wide"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '14px',
            }}
          >
            {channels.map(({ Icon, label, value, href }) => {
              const inner = (
                <>
                  <div className="channel-icon">
                    <Icon size={18} />
                  </div>
                  <div className="channel-body">
                    <div className="channel-label">{label}</div>
                    <div className="channel-value">{value}</div>
                  </div>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="channel-card glow-hover"
                >
                  {inner}
                </a>
              ) : (
                <div key={label} className="channel-card">
                  {inner}
                </div>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
