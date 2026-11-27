import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '../../data/navigation';
import { useScrolled } from '../../hooks/useScrolled';
import ThemeToggle from '../common/ThemeToggle';
import './Header.css';

const DESKTOP_QUERY = '(min-width: 961px)';

export default function Header({ active, theme, onToggleTheme }) {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  // While the side navigation is open: Escape closes it, growing to desktop closes it,
  // and a class on <html> lets CSS lock page scrolling behind the panel.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onDesktop = (e) => e.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onDesktop);
    document.documentElement.classList.add('nav-open');
    panelRef.current?.querySelector('a')?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onDesktop);
      document.documentElement.classList.remove('nav-open');
    };
  }, [open]);

  // The panel covers the page, so choosing a section closes it.
  const onNavigate = () => setOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled || open ? 'is-scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a href="#home" className="wordmark" aria-label="Kinda Jallad — back to top" onClick={onNavigate}>
            <span className="wordmark__mark" aria-hidden="true">KJ</span>
            <span className="wordmark__name">
              Kinda Jallad<span className="wordmark__dot">.</span>
            </span>
          </a>

          <nav className="primary-nav" aria-label="Primary">
            <ul role="list" className="primary-nav__list">
              {navItems.slice(1).map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`primary-nav__link ${active === item.id ? 'is-active' : ''}`}
                    aria-current={active === item.id ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              className="menu-button"
              aria-expanded={open}
              aria-controls="side-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Tapping outside the panel closes it */}
      <div className={`side-nav__backdrop ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />

      {/* Rendered outside <header>: the header's backdrop-filter would otherwise
          become the containing block for this fixed-position panel. */}
      <nav id="side-nav" ref={panelRef} className={`side-nav ${open ? 'is-open' : ''}`} aria-label="Menu">
        <ol role="list" className="side-nav__list">
          {navItems.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`side-nav__link ${active === item.id ? 'is-active' : ''}`}
                aria-current={active === item.id ? 'true' : undefined}
                onClick={onNavigate}
              >
                <span className="mono">{String(i).padStart(2, '0')}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
