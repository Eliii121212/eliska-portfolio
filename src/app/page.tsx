
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';

function Navigation() {
  return (
    <header className="shell">
      <nav className="nav">
        <Link href="/" className="nav-logo">ELI</Link>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
    </header>
  );
}

export default function Home() {
  const mainProjects = projects.filter(
    (p) => p.slug !== 'creative-collection'
  );

  return (
    <>
      <Navigation />

      <main id="home">
        {/* HERO */}
        <section className="shell hero">
          <div className="hero-copy-wrap">
            <div className="eyebrow">
              Multimedia Designer / UGC Creator / Content Creator
            </div>

            <h1 className="serif">Eliška Gavačová</h1>

            <p className="hero-copy">
              Creating meaningful digital experiences, distinctive visual
              identities and engaging content that brings brands to life.
            </p>

            <a className="pill" href="#work">
              Explore My Work
            </a>
          </div>

          <div className="hero-photo-wrap">
            <Image
              className="hero-photo"
              src="/images/eliska-portrait.jpg"
              alt="Portrait of Eliška Gavačová"
              width={900}
              height={1200}
              priority
            />
          </div>
        </section>

        {/* SELECTED WORK */}
        <section id="work" className="shell section">
          <div className="section-intro">
            <div className="eyebrow">A selection of my projects</div>
            <h2 className="serif section-heading">
              A little taste of what I create
            </h2>
          </div>

          <div className="project-grid">
            {mainProjects.map((p, i) => (
              <Link
                className="project-card"
                href={`/projects/${p.slug}`}
                key={p.slug}
              >
                <div className="project-image-wrap">
                  <Image
                    className="project-image"
                    src={p.cover}
                    alt={`${p.title} project preview`}
                    width={1200}
                    height={850}
                    priority={i < 3}
                  />
                </div>

                <div className="project-meta">
                  <span>{p.category}</span>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                </div>

                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.intro}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="about-section">
          <div className="about-panel">
            <div className="about-visual">
              <Image
                className="about-photo"
                src="/images/about-volleyball.jpg"
                alt="Eliška playing volleyball"
                width={800}
                height={1200}
              />
            </div>

            <div className="about-content">
              <div className="eyebrow">A little about me</div>

              <h2 className="serif">The Creative Mindset</h2>

              <p>
                With a competitive background in volleyball, I bring a
                disciplined and determined approach to every project.
                My creative journey is driven by a curiosity for visual
                storytelling and a passion for finding innovative solutions.
              </p>

              <p>
                I aim to create purposeful designs that resonate, blending
                ambition with a deep attention to detail in every pixel.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact shell">
          <div className="eyebrow">Let's connect</div>

          <h2 className="serif">
            Let’s create something meaningful.
          </h2>

          <p>Have a project in mind or just want to say hello?</p>

          <div className="contact-links">
            <a href="mailto:eliska.gavacova1@gmail.com">
              ELISKA.GAVACOVA1@GMAIL.COM
            </a>

            <a href="tel:+4552229123">
              +45 52 22 91 23
            </a>

            <a
              href="https://instagram.com/e.gavacova"
              target="_blank"
              rel="noreferrer"
            >
              INSTAGRAM ↗
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="shell footer">
        <span>© {new Date().getFullYear()} Eliška Gavačová</span>
        <span>Designed with intention.</span>
      </footer>
    </>
  );
}
