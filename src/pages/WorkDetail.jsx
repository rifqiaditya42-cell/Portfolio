import { Fragment, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { details } from '../data/details.js';
import { projects } from '../data/site.js';
import { gsap, reducedMotion } from '../motion.js';

// "**bold** text" -> React nodes
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>
  );
}

function Prose({ body }) {
  const parts = Array.isArray(body) ? body : body ? [body] : [];
  return (
    <div className="prose">
      {parts.map((p, i) => {
        if (typeof p === 'string') return <p key={i}><Rich text={p} /></p>;
        if (p.ul) return <ul key={i}>{p.ul.map((li, j) => <li key={j}><Rich text={li} /></li>)}</ul>;
        if (p.ol) return <ol key={i} start={p.start}>{p.ol.map((li, j) => <li key={j}><Rich text={li} /></li>)}</ol>;
        return null;
      })}
    </div>
  );
}

const ratioOf = (r) => {
  if (!r) return 1;
  const [w, h] = r.split('/').map(Number);
  return w / h;
};

function Img({ src, ratio, border, alt = '' }) {
  const [w, h] = (ratio || '').split('/').map(Number);
  return <img src={src} alt={alt} loading="lazy" className={border ? 'bordered' : undefined} width={w || undefined} height={h || undefined} />;
}

// Images in one row share a height: each takes width in proportion to its aspect ratio.
function MediaRow({ items, caption }) {
  return (
    <figure data-reveal>
      <div className="media-row">
        {items.map((it, i) => (
          <div className="fig" key={i} style={{ flex: `${ratioOf(it.ratio)} 1 0` }}>
            <Img {...it} />
          </div>
        ))}
      </div>
      {caption && <figcaption className="caption">{caption}</figcaption>}
    </figure>
  );
}

function Block({ b }) {
  switch (b.type) {
    case 'text':
      return (
        <section className="block-text" data-reveal>
          {b.title ? <h2>{b.title}</h2> : <span aria-hidden="true" style={{ gridColumn: 'span 3' }} />}
          <Prose body={b.body} />
        </section>
      );
    case 'images':
      return <MediaRow items={b.items} caption={b.caption} />;
    case 'pair':
      return <MediaRow items={b.images} caption={b.caption} />;
    case 'shots':
      return (
        <figure data-reveal>
          <div className="shots">{b.items.map((it, i) => <Img key={i} {...it} />)}</div>
          {b.caption && <figcaption className="caption">{b.caption}</figcaption>}
        </figure>
      );
    case 'result':
      return (
        <section data-reveal>
          <div className="block-text" style={{ marginBottom: 32 }}><h2>{b.title}</h2></div>
          <div className="result">
            <div className="result-left">{b.leftImages.map((src) => <Img key={src} src={src} />)}</div>
            <Img {...b.rightImage} />
          </div>
        </section>
      );
    case 'callout':
      return (
        <section className="callout" data-reveal>
          <h2>{b.title}</h2>
          <p>{b.body}</p>
        </section>
      );
    default:
      return null;
  }
}

function Showcase({ s, title }) {
  const isVideo = /\.(mp4|webm|mov)$/i.test(s.image);
  const reduce = reducedMotion();
  const cls = ['detail-show', s.fit === 'contain' && 'contain', s.bg === 'bg-black' && 'bg-black', s.bg === 'bg-white' && 'bg-white']
    .filter(Boolean).join(' ');
  return (
    <figure>
      <div className={cls}>
        {isVideo ? (
          <video src={s.image} autoPlay={!reduce} muted loop playsInline controls={reduce} preload="metadata" aria-label={`${title} showcase video`} />
        ) : (
          <img src={s.image} alt={`${title} showcase`} />
        )}
      </div>
      {s.caption && <figcaption className="caption">{s.caption}</figcaption>}
    </figure>
  );
}

export default function WorkDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const d = details[id];
  const ref = useRef(null);

  useEffect(() => {
    document.title = project ? `${project.title}, Rifqi Aditya` : 'Not found, Rifqi Aditya';
    if (reducedMotion() || !d) return;
    const ctx = gsap.context(() => {
      gsap.from('.detail-head h1, .detail-head .meta', { y: 24, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1 });
      gsap.utils.toArray('[data-reveal]').forEach((el) =>
        gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
      );
    }, ref);
    return () => ctx.revert();
  }, [id]);

  if (!project || !d) {
    return (
      <main id="content" className="wrap">
        <span id="top" />
        <div className="not-found">
          <h1 className="h-lg">This project isn’t here.</h1>
          <p className="label">It may be confidential, or the link is old.</p>
          <Link to="/#work" className="text-link">See recent works</Link>
        </div>
      </main>
    );
  }

  const withDetail = projects.filter((p) => p.hasDetail);
  const idx = withDetail.findIndex((p) => p.id === id);
  const next = withDetail[(idx + 1) % withDetail.length];
  const about = Array.isArray(d.about.body) ? d.about.body : [d.about.body];
  const num = String(projects.indexOf(project) + 1).padStart(2, '0');
  const [pre, em, post] = d.learnings.heading;

  return (
    <main id="content" className="wrap detail" ref={ref}>
      <span id="top" />
      <Link to="/#work" className="back">← All works</Link>
      <header className="detail-head">
        <h1>{project.title}<sup className="mono count">({num})</sup></h1>
        <div className="meta" style={{ gridColumn: '1 / -1' }}>
          {d.meta.map((m) => (
            <div key={m.label}>
              <p className="label">{m.label}</p>
              <p>{m.lines.map((l, i) => <span key={i}>{l}{i < m.lines.length - 1 && <br />}</span>)}</p>
            </div>
          ))}
        </div>
      </header>

      <Showcase s={d.showcase} title={project.title} />

      <section className="detail-about" aria-labelledby="about-project">
        <h2 id="about-project">{d.about.title}</h2>
        <div className="detail-about-body" data-reveal>
          <div className="lead">{about.map((t, i) => <p key={i}>{t}</p>)}</div>
        </div>
      </section>

      <div className="blocks">
        {d.blocks.map((b, i) => <Block key={i} b={b} />)}
      </div>

      <section className="learnings" aria-labelledby="learned" data-reveal>
        <h2 id="learned">{pre}<em>{em}</em>{post}</h2>
        <ol>
          {d.learnings.items.map((it, i) => (
            <li key={it.title}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <Link to={`/work/${next.id}`} className="next">
        <span className="label">Next project</span>
        <span className="h-lg">{next.title} →</span>
      </Link>
    </main>
  );
}
