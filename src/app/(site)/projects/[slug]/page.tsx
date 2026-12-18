import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { ExternalLink, ArrowLeft, Package } from 'lucide-react';
import { GithubIcon } from '@/components/ui/BrandIcons';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { mdxComponents } from '@/components/mdx/mdx-components';
import { getPublishedProjectBySlug } from '@/lib/content';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  return {
    title: project ? `${project.title} | Rushikesh Hulage` : 'Project | Rushikesh Hulage',
    description: project?.description,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) notFound();

  return (
    <main style={{ minHeight: '100vh' }}>
      <article className="section-container" style={{ maxWidth: '760px' }}>
        <Link
          href="/#projects"
          className="btn-secondary"
          style={{
            padding: '8px 16px',
            fontSize: '0.85rem',
            marginBottom: '32px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <ArrowLeft size={16} strokeWidth={1.75} />
          Back to Projects
        </Link>

        <AnimatedSection delay={0.05} duration={0.5}>
          <div
            className="eyebrow"
            style={{ marginBottom: '14px', display: 'flex', gap: '14px', alignItems: 'center' }}
          >
            <span style={{ color: 'var(--accent-text)' }}>
              {project.status === 'coming-soon'
                ? 'In progress'
                : project.status === 'archived'
                  ? 'Archived'
                  : project.live_url
                    ? 'Live'
                    : project.github_url
                      ? 'Open source'
                      : 'Active'}
            </span>
            {project.project_date && (
              <span>{new Date(project.project_date).getFullYear()}</span>
            )}
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)',
              fontWeight: 600,
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              marginBottom: '20px',
              lineHeight: 1.1,
            }}
          >
            {project.title}
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={0.15} duration={0.5}>
        <p
          style={{
            fontSize: '1.05rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            marginBottom: '24px',
          }}
        >
          {project.description}
        </p>

        {project.technologies.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '32px' }}>
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        )}

        {(project.github_url || project.live_url || project.package_url) && (
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '40px' }}>
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ padding: '10px 20px', fontSize: '0.9rem' }}
              >
                <GithubIcon size={16} />
                Code
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '10px 20px', fontSize: '0.9rem' }}
              >
                <ExternalLink size={16} strokeWidth={1.75} />
                <span>Live Demo</span>
              </a>
            )}
            {!project.live_url && project.package_url && (
              <a
                href={project.package_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '10px 20px', fontSize: '0.9rem' }}
              >
                <Package size={16} strokeWidth={1.75} />
                <span>Install from PyPI</span>
              </a>
            )}
          </div>
        )}

        {project.content && (
          <div className="blog-content">
            <MDXRemote source={project.content} components={mdxComponents} />
          </div>
        )}
        </AnimatedSection>
      </article>
    </main>
  );
}
