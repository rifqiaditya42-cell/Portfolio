import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { logos, projects, cases, chester, hafizh } from '../data/site.js';
import { gsap, ScrollTrigger, reducedMotion } from '../motion.js';

function Hero() {
  const ref = useRef(null);
  useEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.hero-portrait', { yPercent: 18, autoAlpha: 0, duration: 1.6 }, 0)
        .from('.hero h1 .line > span', { yPercent: 105, duration: 1.2, stagger: 0.12 }, 0.15)
        .from('.hero-foot > *', { y: 16, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.6);
      // Parallax: the portrait drifts down as the hero scrolls away, so it feels slower than the page.
      gsap.to('.hero-portrait-wrap', {
        y: () => ref.current.offsetHeight * 0.35,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 0, end: 'bottom top', scrub: true, invalidateOnRefresh: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="hero-portrait-wrap">
        <img className="hero-portrait" src="/img/people/portrait.webp" alt="Portrait of Rifqi Aditya" width="1024" height="1003" fetchpriority="high" />
      </div>
      <h1 id="hero-title">
        <span className="line"><span>6 years of turning</span></span>
        <span className="line"><span>complex into clear.</span></span>
      </h1>
      <div className="hero-foot">
        <p>UX lead at GERMS, a digital agency based in Singapore. Previously at Tada &amp; Paninti Hub. Also a Mentor Certified by Binar Academy &amp; Skilvul.</p>
        <a href="#work">View selected works ↓</a>
      </div>
    </section>
  );
}

function Marquee() {
  const set = (hidden) => (
    <ul className="marquee-set" aria-hidden={hidden || undefined}>
      {logos.map((l) => (
        <li key={l.alt}>
          <img src={l.src} alt={hidden ? '' : l.alt} style={{ height: l.h }} loading="lazy" />
        </li>
      ))}
    </ul>
  );
  return (
    <section className="marquee" aria-label="Companies, clients and mentoring" tabIndex={0}>
      <div className="marquee-track">
        {set(false)}
        {set(true)}
      </div>
    </section>
  );
}

function Works() {
  const [active, setActive] = useState(projects[0].id);
  const listRef = useRef(null);

  // The index row follows whichever project crosses the middle of the screen.
  useEffect(() => {
    const items = listRef.current.querySelectorAll('.work');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.id)),
      { rootMargin: '-50% 0px -50% 0px' }
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <section id="work" className="works" aria-labelledby="work-title">
      <h2 id="work-title" className="h-xl" data-reveal>
        Recent works<sup className="mono count">({String(projects.length).padStart(2, '0')})</sup>
      </h2>
      <div className="works-grid">
        <nav className="works-index" aria-label="Projects">
          {projects.map((p, i) => (
            <a key={p.id} href={`#p-${p.id}`} aria-current={active === p.id ? 'true' : undefined}>
              <span>{p.title}</span>
              <span className="mono">{String(i + 1).padStart(2, '0')}<span className="dot" aria-hidden="true" /></span>
            </a>
          ))}
        </nav>
        <div className="works-list" ref={listRef}>
          {projects.map((p) => {
            const href = `/work/${p.id}`;
            return (
              <article key={p.id} id={`p-${p.id}`} className="work" data-id={p.id} data-reveal>
                {p.hasDetail ? (
                  <Link to={href} className="work-media" tabIndex={-1} aria-hidden="true">
                    <img src={p.image} alt="" width="726" height="357" loading="lazy" />
                  </Link>
                ) : (
                  <div className="work-media"><img src={p.image} alt={p.title} width="726" height="357" loading="lazy" /></div>
                )}
                <div className="work-text">
                  <h3>{p.hasDetail ? <Link to={href}>{p.title}</Link> : p.title}</h3>
                  <p className="work-desc">{p.desc}</p>
                </div>
                {p.meta && (
                  <div className="meta">
                    {p.meta.map((m) => (
                      <div key={m.label}>
                        <p className="label">{m.label}</p>
                        <p>{m.lines.map((l, i) => <span key={i}>{l}{i < m.lines.length - 1 && <br />}</span>)}</p>
                      </div>
                    ))}
                  </div>
                )}
                {p.note && <p className="work-note">{p.note}</p>}
                {p.hasDetail && (
                  <div className="work-foot">
                    <Link to={href} className="text-link">View project →</Link>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <h2 id="about-title">About</h2>
      <div className="about-body" data-reveal>
        <p className="about-lead">I take something complicated and make it usable. That goes for the product, and for the designers I mentor. Most of my work is design systems, product UI, and the reasoning a client will actually buy into.</p>
        <p className="about-small">
          Six years across Tada, Paninti Hub and GERMS. Certified mentor at Binar Academy and Skilvul.{' '}
          <a href="https://linkedin.com/in/rfqadty">Full history on LinkedIn ↗</a>
        </p>
      </div>
    </section>
  );
}

function Cases() {
  return (
    <section id="cases" className="cases" aria-labelledby="cases-title">
      <div className="cases-head">
        <h2 id="cases-title" className="h-lg">Case studies<sup className="mono count">(04)</sup></h2>
        <p>A closer look at how I think the process, decisions, and trade-offs behind selected projects outside my work.</p>
      </div>
      <div className="cases-grid">
        {cases.map((c) => (
          <a key={c.href} className="case" href={c.href} target="_blank" rel="noreferrer" data-reveal>
            <img src={c.image} alt={c.alt} width="421" height="213" loading="lazy" />
          </a>
        ))}
      </div>
    </section>
  );
}

function Person({ p, small }) {
  return (
    <figcaption className="person">
      <img src={p.avatar} alt="" width={small ? 48 : 56} height={small ? 48 : 56} loading="lazy" />
      <div>
        <p className="name"><a href={p.linkedin} target="_blank" rel="noreferrer">{p.name} ↗</a></p>
        <p className="sub">{p.role}</p>
        <p className="sub">{p.relation}</p>
      </div>
    </figcaption>
  );
}

function Words() {
  const [open, setOpen] = useState(false);
  return (
    <section id="words" className="words" aria-labelledby="words-title">
      <div className="words-inner">
        <h2 id="words-title" className="h-lg">What my colleagues say</h2>
        <figure className="quote-main" data-reveal>
          <blockquote>
            {chester.quote.map((q, i) => (
              <p key={i}>{i === 0 && '“'}{q}{i === chester.quote.length - 1 && '”'}</p>
            ))}
          </blockquote>
          <Person p={chester} />
        </figure>
        <figure className="quote-second" data-reveal>
          <Person p={hafizh} small />
          <blockquote id="hafizh-quote">
            {open
              ? hafizh.quote.map((q, i) => <p key={i}>{i === 0 && '“'}{q}{i === hafizh.quote.length - 1 && '”'}</p>)
              : <p>“{hafizh.excerpt}”</p>}
            <button type="button" className="more" aria-expanded={open} aria-controls="hafizh-quote" onClick={() => setOpen((o) => !o)}>
              {open ? 'Show less' : 'Read more'}
            </button>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}

export default function Home() {
  const ref = useRef(null);

  useEffect(() => {
    document.title = 'Rifqi Aditya, UI/UX Designer';
    if (reducedMotion()) return;
    const page = document.querySelector('.page');
    const ctx = gsap.context(() => {
      // Moment 3: the page turns from white to black while the testimonials are on screen.
      ScrollTrigger.create({
        trigger: '#words',
        start: 'top 65%',
        end: 'bottom 35%',
        onToggle: (self) => page.classList.toggle('is-dark', self.isActive),
      });
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.to(el, {
          opacity: 1, y: 0, duration: 1, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    }, ref);
    return () => {
      ctx.revert();
      page?.classList.remove('is-dark');
    };
  }, []);

  return (
    <main id="content" ref={ref}>
      <span id="top" />
      <div className="wrap">
        <Hero />
        <Marquee />
        <Works />
        <About />
        <Cases />
        <Words />
      </div>
    </main>
  );
}
