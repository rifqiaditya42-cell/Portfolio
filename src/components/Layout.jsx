import { useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { email } from '../data/site.js';
import { scrollToTarget, ScrollTrigger } from '../motion.js';

function Header() {
  const { pathname } = useLocation();
  const home = pathname === '/';
  const to = (hash) => (home ? hash : `/${hash}`);
  return (
    <header className="header">
      <nav aria-label="Main">
        <Link to="/" className="brand" data-top>Rifqi Aditya</Link>
        <div className="nav-links">
          <a href={to('#work')}>Recent works</a>
          <a href={to('#cases')}>Case studies</a>
          <a href={to('#about')}>About</a>
          <a href={to('#words')}>Kind words</a>
        </div>
        <a className="btn" href={`mailto:${email}`}>contact</a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-top">
        <div className="footer-cta">
          <h2 className="h-xl">Have something complicated?</h2>
          <p>I'm open to full-time UI/UX roles, freelance projects and mentoring. Email is the fastest way to reach me.</p>
          <a className="btn btn-lg" href={`mailto:${email}`}>Email {email}</a>
        </div>
        <div className="footer-channels">
          <div>
            <p className="label">WhatsApp</p>
            <p><a href="https://wa.me/6285177183124">+62 851-7718-3124</a></p>
          </div>
          <div>
            <p className="label">LinkedIn</p>
            <p><a href="https://linkedin.com/in/rfqadty">in/rfqadty</a></p>
          </div>
          <div>
            <p className="label">Based in</p>
            <p>Bandung, Indonesia</p>
          </div>
        </div>
      </div>
      <p className="footer-name" aria-hidden="true">Rifqi Aditya</p>
      <div className="footer-bottom">
        <span>© 2026 Rifqi Aditya</span>
        <span>Designed by Rifqi, built with Claude Code</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

  // In-page anchors go through the smooth scroller and move focus for keyboard users.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (href === '#top') {
        e.preventDefault();
        scrollToTarget('#top');
        document.querySelector('.brand')?.focus({ preventScroll: true });
        return;
      }
      if (href.startsWith('/#')) {
        e.preventDefault();
        navigate(href);
        return;
      }
      if (!href.startsWith('#') || href.length < 2) return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      history.replaceState(null, '', href);
      scrollToTarget(el);
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  // On route change: jump to the hash if there is one, else to the top.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (location.hash) scrollToTarget(location.hash, { immediate: true });
      else scrollToTarget('#top', { immediate: true });
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [location.pathname, location.hash]);

  return (
    <div className="page">
      <a className="skip" href="#content">Skip to content</a>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
