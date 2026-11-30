
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const p = projects.find((x) => x.slug === params.slug);

  if (!p) notFound();

  return (
    <>
      <header className="shell">
        <nav className="nav">
          <Link href="/" className="nav-logo">ELI</Link>
          <div className="nav-links">
            <Link href="/#home">Home</Link>
            <Link href="/#about">About</Link>
            <Link href="/#work">Work</Link>
            <Link href="/#contact">Contact</Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="shell detail-hero">
          <Link href="/#work" className="back-link">
            ← Back to selected work
          </Link>

          <div className="eyebrow detail-eyebrow">
            {p.category} · {p.year}
          </div>

          <h1 className="serif">{p.title}</h1>
          <p className="detail-intro">{p.intro}</p>
        </section>

        <div className="detail-media shell">
          <div className="detail-image-frame">
            <Image
              className="detail-cover"
              src={p.cover}
              alt={`${p.title} project cover`}
              width={1600}
              height={1000}
              priority
            />
          </div>
        </div>

        <section className="detail-body">
          <div className="detail-block">
            <h2>Overview</h2>
            <p>{p.overview}</p>
          </div>

          <div className="detail-block">
            <h2>My role</h2>
            <ul>
              {p.role.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="detail-block">
            <h2>Creative process</h2>
            <ul>
              {p.process.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="detail-block">
            <h2>Outcome</h2>
            <div>
              <p>{p.outcome}</p>

              {p.links?.length ? (
                <div className="detail-links">
                  {p.links.map((link) => (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      key={link.href}
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <div className="detail-media shell detail-secondary-wrap">
          <div className="detail-image-frame">
            <Image
              className="detail-secondary"
              src={p.secondary}
              alt={`${p.title} additional project visual`}
              width={1600}
              height={1000}
            />
          </div>
        </div>

        <section className="contact shell">
          <div className="eyebrow">More to explore</div>
          <h2 className="serif">Let’s create something meaningful.</h2>
          <Link className="pill" href="/#work">
            Explore more projects
          </Link>
        </section>
      </main>

      <footer className="shell footer">
        <span>© {new Date().getFullYear()} Eliška Gavačová</span>
        <span>Designed with intention.</span>
      </footer>
    </>
  );
}
