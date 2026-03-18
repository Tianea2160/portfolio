import { useEffect, useRef, useState } from 'react';

interface NavProps {
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#more', label: 'Activities' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav({ onToggleTheme }: NavProps) {
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const navRef = useRef<HTMLElement>(null);

  // Sticky nav: show after scrolling past hero
  useEffect(() => {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const obs = new IntersectionObserver(
      ([e]) => setVisible(!e.isIntersecting),
      { threshold: 0, rootMargin: '-52px 0px 0px 0px' },
    );
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  // Scroll spy
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector(item.href),
    );
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY + 100;
        let current = 0;
        sections.forEach((s, i) => {
          if (s && (s as HTMLElement).offsetTop <= y) current = i;
        });
        setActiveIndex(current);
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`nav${visible ? ' visible' : ''}`}
      aria-label="주요 내비게이션"
    >
      <div className="nav__inner">
        <div className="nav__links">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.href}
              className={`nav__link${i === activeIndex ? ' active' : ''}`}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="nav__actions">
          <button
            className="theme-toggle"
            aria-label="테마 전환"
            type="button"
            onClick={onToggleTheme}
          >
            <svg
              className="icon-sun"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="4" />
              <line x1="12" y1="20" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
              <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="4" y2="12" />
              <line x1="20" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
              <line x1="17.66" y1="6.34" x2="19.78" y2="4.22" />
            </svg>
            <svg
              className="icon-moon"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
