import { useState } from 'react';
import { FiPhone, FiMenu, FiX } from 'react-icons/fi';
import logoHeader from '../assets/images/logo-header.webp';
import './Header.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const PHONE = '97515 10000';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__inner container">
        {/* Logo */}
        <a href="#home" className="header__logo">
          <img src={logoHeader} alt="Dr. Edumed Academy" />
        </a>

        {/* Nav */}
        <nav className={`header__nav ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="header__link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Phone */}
        <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="header__phone">
          <FiPhone />
          <span>{PHONE}</span>
        </a>

        {/* Mobile toggle */}
        <button
          className="header__toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
    </header>
  );
}
