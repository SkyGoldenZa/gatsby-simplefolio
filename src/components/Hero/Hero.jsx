import React, { useContext, useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import Fade from 'react-reveal/Fade';
import { Link } from 'react-scroll';
import PortfolioContext from '../../context/context';

const Header = () => {
  const { hero } = useContext(PortfolioContext);
  const { title, name, subtitle, cta } = hero;

  const [isDesktop, setIsDesktop] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (window.innerWidth > 769) {
      setIsDesktop(true);
      setIsMobile(false);
    } else {
      setIsMobile(true);
      setIsDesktop(false);
    }
  }, []);

  return (
    <section id="hero" className="jumbotron">
      <Container>
        <div className="hero-content">
          <Fade left={isDesktop} bottom={isMobile} duration={1000} delay={300} distance="30px">
            <p className="hero-eyebrow">Available for opportunities</p>
          </Fade>
          <Fade left={isDesktop} bottom={isMobile} duration={1000} delay={500} distance="30px">
            <h1 className="hero-title">
              {title || 'Hi, my name is'}{' '}
              <span className="text-color-main">{name || 'Your Name'}</span>
            </h1>
          </Fade>
          <Fade left={isDesktop} bottom={isMobile} duration={1000} delay={700} distance="30px">
            <p className="hero-subtitle">
              {subtitle || "I'm a developer crafting thoughtful digital experiences."}
            </p>
          </Fade>
          <Fade left={isDesktop} bottom={isMobile} duration={1000} delay={900} distance="30px">
            <p className="hero-cta">
              <span className="cta-btn cta-btn--hero">
                <Link to="projects" smooth duration={1000}>
                  {cta || 'View my work'}
                </Link>
              </span>
              <span className="cta-btn cta-btn--resume">
                <Link to="contact" smooth duration={1000}>
                  Contact me
                </Link>
              </span>
            </p>
          </Fade>
        </div>
      </Container>
      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero-scroll__line" />
      </div>
    </section>
  );
};

export default Header;
