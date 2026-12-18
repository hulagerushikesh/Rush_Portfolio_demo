import { KeyRound, ServerCog, Sparkles, ShieldCheck } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';

// Plain-language answer to "what would this person bring to my team?"
const strengths = [
  {
    Icon: KeyRound,
    title: 'Enterprise identity',
    body:
      'Hands-on experience with how large companies sign customers in: OAuth 2.0, OpenID Connect, single sign-on and PingFederate. I can integrate applications, trace sign-in problems across services and make changes safely in production.',
  },
  {
    Icon: ServerCog,
    title: 'Backend engineering',
    body:
      'Java and Spring Boot microservices in a large enterprise codebase, plus Python and FastAPI. Comfortable with upgrades, automated tests, code quality checks and release readiness.',
  },
  {
    Icon: ShieldCheck,
    title: 'Cloud and security changes',
    body:
      'Part of team efforts that moved 15+ applications to OpenShift and moved web security rules to AWS, working with many teams to test each change before it went live.',
  },
  {
    Icon: Sparkles,
    title: 'Practical AI',
    body:
      'I build AI applications end to end: document Q&A that cites its sources, AI agents that use tools, and search that assistants can call. I measure quality and cost before calling something done.',
  },
];

export default function StrengthsSection() {
  return (
    <section id="strengths" style={{ background: 'var(--bg-secondary)' }}>
      <div className="section-container">
        <AnimatedSection>
          <div className="section-head">
            <span className="section-label">What I bring</span>
            <h2 className="section-title">
              What I can bring to <em>your team</em>
            </h2>
            <p className="section-subtitle">
              Two areas I bring together: working experience with secure enterprise sign-in, and
              the skills to build and ship AI features carefully.
            </p>
          </div>
        </AnimatedSection>

        <div className="section-body wide bring-grid">
          {strengths.map(({ Icon, title, body }, i) => (
            <AnimatedSection key={title} delay={0.06 * i}>
              <div className="bring-card">
                <div className="bring-icon" aria-hidden="true">
                  <Icon size={20} />
                </div>
                <h3 className="bring-title">{title}</h3>
                <p className="bring-body">{body}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
