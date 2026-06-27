import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-scroll';
import PortfolioContext from '../../context/context';

const navLinks = [
  { to: 'about', label: 'About' },
  { to: 'projects', label: 'Projects' },
  { to: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const { hero } = useContext(PortfolioContext);
  const { name } = hero;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const displayName = name || 'Portfolio';

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to="hero" smooth duration={800} className="navbar__logo">
          <span>{displayName.split(' ')[0]}</span>
        </Link>

        <ul className="navbar__links">
          {navLinks.map(({ to, label }) => (
            <li key={to} className="navbar__link">
              <Link to={to} smooth duration={800} offset={-80} spy>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar__cta">
          <Link to="contact" smooth duration={800} offset={-80} className="cta-btn cta-btn--hero">
            Get in touch
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
