import { useEffect, useState } from 'react';
import './Header.css';

const NAV_LINKS = [
  { label: 'O nas', href: '#' },
  { label: 'Katalog', href: '#' },
  { label: 'Pakiety', href: '#' },
  { label: 'Cennik', href: '#' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="header" className={scrolled ? 'scrolled' : ''}>
      <div className="logo-text">
        Lumana<span>.</span>
      </div>
      <nav>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
          <li>
            <a href="#" className="nav-cta">Kontakt</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
