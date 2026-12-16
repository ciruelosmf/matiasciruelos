import type { ReactNode } from 'react';
import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { CopyEmailButton } from '@/components/copy-email-button';
import { profile, projects, services, skillGroups, type Project } from '@/content/portfolio';

const container = 'mx-auto w-full max-w-6xl px-5 sm:px-8';

const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#toolkit', label: 'Toolkit' },
  { href: '#contact', label: 'Contact' },
];

const liveCount = projects.filter((project) => project.href).length;

const facts = [
  { label: 'Shipped', value: `${projects.length} products, ${liveCount} live` },
  { label: 'Core stack', value: 'TypeScript, Next.js, Postgres' },
  { label: 'Beyond the web', value: 'React Native, ESP32, WebCodecs' },
  { label: 'Integrations', value: 'AI models, billing, social APIs' },
];

const projectNames: Record<string, string> = Object.fromEntries(
  projects.map((project) => [project.id, project.name]),
);

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin, profile.github],
};

function hostname(href: string) {
  return new URL(href).hostname.replace(/^www\./, '');
}

function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-xs uppercase tracking-[0.18em] text-muted ${className}`}>{children}</p>
  );
}

function SectionHeading({
  index,
  label,
  title,
  children,
}: {
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 border-t border-ink pt-6 md:flex-row md:items-end md:justify-between md:gap-12">
      <div>
        <Eyebrow>
          {index} — {label}
        </Eyebrow>
        <h2 className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.02em] sm:text-6xl">{title}</h2>
      </div>
      {children ? <p className="max-w-sm leading-relaxed text-muted md:pb-1">{children}</p> : null}
    </div>
  );
}

function StatusBadge({ live }: { live: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-2">
      <span aria-hidden className={`size-1.5 rounded-full ${live ? 'bg-live' : 'bg-muted'}`} />
      {live ? 'Live' : 'Private build'}
    </span>
  );
}

function ProjectEntry({ project, index }: { project: Project; index: number }) {
  return (
    <article id={project.id} className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
      <header className="lg:col-span-5">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <span className="text-ink">{String(index + 1).padStart(2, '0')}</span>
          <span aria-hidden className="h-px w-8 bg-line-strong" />
          <span>{project.category}</span>
        </div>
        <h3 className="mt-5 font-serif text-[2.75rem] leading-none tracking-[-0.02em] sm:text-5xl">
          {project.name}
        </h3>
        <p className="mt-4 max-w-md text-lg leading-snug text-ink-2">{project.tagline}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <StatusBadge live={Boolean(project.href)} />
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-sm text-accent-ink underline-offset-4 hover:underline"
            >
              {hostname(project.href)}
              <FiArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </header>

      <div className="lg:col-span-7">
        <p className="leading-relaxed text-ink-2 sm:text-[17px]">{project.summary}</p>
        <Eyebrow className="mt-8 text-[11px]">Engineering notes</Eyebrow>
        <ul className="mt-4 space-y-3">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
              <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-accent" />
              {highlight}
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label={`${project.name} tech stack`}>
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink-2"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className={`${container} flex h-16 items-center justify-between gap-6`}>
          <a href="#top" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-lg bg-ink font-serif text-lg italic text-bg">
              {profile.initials}
            </span>
            <span className="text-sm font-medium tracking-tight">
              {profile.shortName}
              <span className="hidden text-muted sm:inline"> · {profile.role}</span>
            </span>
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-ink-2 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-ink">
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex h-9 shrink-0 items-center rounded-full bg-ink px-4 text-sm font-medium text-bg transition-opacity hover:opacity-85"
          >
            Get in touch
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="top" className="relative overflow-hidden">
          <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
          <div className={`${container} relative pb-16 pt-16 sm:pb-24 sm:pt-24`}>
 

 

            <h1
              className="rise mt-5 max-w-5xl font-serif text-[2.9rem] leading-[0.95] tracking-[-0.025em] sm:text-7xl lg:text-[6.25rem]"
              style={{ animationDelay: '120ms' }}
            >
              I build and ship complete software products.
            </h1>

            <p
              className="rise mt-8 max-w-2xl text-lg leading-relaxed text-ink-2 sm:text-xl"
              style={{ animationDelay: '200ms' }}
            >
I'm a software engineer working primarily with TypeScript, Next.js, and Postgres. I pick up whatever a project requires—for instance, I've built web platforms, AI generation pipelines, in-browser video tools, Telegram bots, and mobile apps that control hardware over Bluetooth
            </p>

            <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: '280ms' }}>
              <a
                href="#work"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                View selected work
                <FiArrowDown aria-hidden className="size-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-surface px-6 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                <FiMail aria-hidden className="size-4" />
                Email me
              </a>
              <div className="flex items-center">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (opens in a new tab)"
                  className="grid size-12 place-items-center rounded-full text-ink-2 transition-colors hover:bg-surface hover:text-ink"
                >
                  <FiGithub aria-hidden className="size-5" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in a new tab)"
                  className="grid size-12 place-items-center rounded-full text-ink-2 transition-colors hover:bg-surface hover:text-ink"
                >
                  <FiLinkedin aria-hidden className="size-5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* At a glance */}
 

        {/* Work */}
        <section id="work" className={`${container} pt-24 sm:pt-32`}>
          <SectionHeading
            index="01"
            label="Work"
            title={
              <>
                Selected <em>work</em>
              </>
            }
          >
            {projects.length} products across web, AI, browser media, and embedded hardware.{' '}
            {liveCount} are live, so you can try them yourself.
          </SectionHeading>
          <div className="mt-6 divide-y divide-line border-b border-line">
            {projects.map((project, index) => (
              <ProjectEntry key={project.id} project={project} index={index} />
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className={`${container} pt-24 sm:pt-32`}>
          <SectionHeading
            index="02"
            label="Services"
            title={
              <>
                What I can <em>build for you</em>
              </>
            }
          >
            Each area is backed by a project above that you can open and inspect.
          </SectionHeading>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {services.map((service, index) => (
              <div key={service.title} className="flex flex-col bg-surface p-7 sm:p-9">
                <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 font-serif text-3xl tracking-[-0.01em] sm:text-4xl">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{service.description}</p>
                <p className="mt-auto pt-8 font-mono text-xs text-muted">
                  Seen in{' '}
                  {service.proof.map((id, i) => (
                    <span key={id}>
                      {i > 0 ? ', ' : null}
                      <a href={`#${id}`} className="text-accent-ink underline-offset-4 hover:underline">
                        {projectNames[id]}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Toolkit */}
        <section id="toolkit" className={`${container} pt-24 sm:pt-32`}>
          <SectionHeading
            index="03"
            label="Toolkit"
            title={
              <>
                Tools I <em>work with</em>
              </>
            }
          />
          <dl className="mt-12 divide-y divide-line border-y border-line">
            {skillGroups.map((group) => (
              <div key={group.label} className="grid gap-4 py-6 md:grid-cols-12 md:gap-8">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted md:col-span-4 md:pt-2">
                  {group.label}
                </dt>
                <dd className="md:col-span-8">
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Contact */}
        <section id="contact" className={`${container} py-24 sm:py-32`}>
          <div className="relative overflow-hidden rounded-[2rem] bg-accent px-6 py-14 text-white sm:px-14 sm:py-20">
            <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full border border-white/15" />
            <div aria-hidden className="pointer-events-none absolute -right-12 -top-12 size-[18rem] rounded-full border border-white/15" />

            <p className="relative font-mono text-xs uppercase tracking-[0.18em] text-white/75">04 — Contact</p>
 
 

            <div className="relative mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={`mailto:${profile.email}`}
                className="text-xl font-medium underline decoration-white/40 underline-offset-8 transition-colors hover:decoration-white sm:text-3xl"
              >
                {/* Let long addresses wrap at the @ on narrow screens instead of mid-word. */}
                {profile.email.split('@')[0]}
                <wbr />@{profile.email.split('@')[1]}
              </a>
              <CopyEmailButton
                email={profile.email}
                className="inline-flex h-11 w-fit shrink-0 cursor-pointer items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-accent transition-colors hover:bg-white/90"
              />
            </div>

            <ul className="relative mt-12 grid gap-3 sm:grid-cols-2">
              {[
                { href: profile.linkedin, label: 'LinkedIn', detail: 'Experience and background', Icon: FiLinkedin },
                { href: profile.github, label: 'GitHub', detail: 'github.com/ciruelosmf', Icon: FiGithub },
              ].map(({ href, label, detail, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/25 px-5 py-4 transition-colors hover:bg-white/10"
                  >
                    <span className="flex items-center gap-3">
                      <Icon aria-hidden className="size-5" />
                      <span>
                        <span className="block font-medium">{label}</span>
                        <span className="block font-mono text-xs text-white/70">{detail}</span>
                      </span>
                    </span>
                    <FiArrowUpRight
                      aria-hidden
                      className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div
          className={`${container} flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between`}
        >
          <p>
            © December {year} 
          </p>
 
        </div>
      </footer>
    </div>
  );
}
