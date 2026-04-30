"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import './PillNav.css';

export type PillNavItem = {
  label: string;
  href: string;
  ariaLabel?: string;
};

export interface PillNavProps {
  logo: string;
  logoAlt?: string;
  items: PillNavItem[];
  activeHref?: string;
  className?: string;
  ease?: string;
  baseColor?: string;
  pillColor?: string;
  hoveredPillTextColor?: string;
  pillTextColor?: string;
  onMobileMenuClick?: () => void;
  initialLoadAnimation?: boolean;
}

const PillNav: React.FC<PillNavProps> = ({
  logo,
  logoAlt = 'Logo',
  items,
  activeHref: manualActiveHref,
  className = '',
  ease = 'power3.easeOut',
  baseColor = '#fff',
  pillColor = '#c5a059', // Using the golden color for the pill reveal
  hoveredPillTextColor = '#000000',
  pillTextColor,
  onMobileMenuClick,
  initialLoadAnimation = true
}) => {
  const pathname = usePathname();
  const activeHref = manualActiveHref ?? pathname;
  
  const resolvedPillTextColor = pillTextColor ?? baseColor;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isGlass, setIsGlass] = useState(false);
  const [scrollUpAccumulator, setScrollUpAccumulator] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Glassmorphism trigger (after 50px)
      if (currentScrollY > 50) {
        setIsGlass(true);
      } else {
        setIsGlass(false);
      }

      // Hide/Show logic with sensitivity threshold
      const diff = lastScrollY - currentScrollY; // positive if scrolling up

      if (currentScrollY > lastScrollY) {
        // Scrolling down
        setScrollUpAccumulator(0);
        if (currentScrollY > 200) {
          setIsVisible(false);
        }
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up
        const newAccumulator = scrollUpAccumulator + diff;
        setScrollUpAccumulator(newAccumulator);
        
        // Only show if we've scrolled up more than 150px or are near the top
        if (newAccumulator > 150 || currentScrollY < 100) {
          setIsVisible(true);
        }
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, scrollUpAccumulator]);

  const logoImgRef = useRef<HTMLImageElement | null>(null);
  const logoTweenRef = useRef<gsap.core.Tween | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const navItemsRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | HTMLElement | null>(null);

  useEffect(() => {
    const menu = mobileMenuRef.current;
    if (menu) {
      gsap.set(menu, { visibility: 'hidden', opacity: 0, scaleY: 0, height: 0 });
    }

    if (initialLoadAnimation) {
      const logo = logoRef.current;
      const navItems = navItemsRef.current;

      if (logo) {
        gsap.fromTo(logo, { scale: 0 }, {
          scale: 1,
          duration: 0.8,
          ease: "elastic.out(1, 0.5)",
          delay: 0.2
        });
      }

      if (navItems) {
        gsap.fromTo(navItems, { x: 20, opacity: 0 }, {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          delay: 0.4
        });
      }
    }
  }, [initialLoadAnimation]);

  const handleLogoEnter = () => {
    const img = logoImgRef.current;
    if (!img) return;
    logoTweenRef.current?.kill();
    gsap.set(img, { rotate: 0 });
    logoTweenRef.current = gsap.to(img, {
      rotate: 360,
      duration: 0.8,
      ease: "power4.out",
      overwrite: 'auto'
    });
  };

  const toggleMobileMenu = () => {
    const newState = !isMobileMenuOpen;
    setIsMobileMenuOpen(newState);

    const hamburger = hamburgerRef.current;
    const menu = mobileMenuRef.current;

    if (hamburger) {
      const lines = hamburger.querySelectorAll('.hamburger-line');
      if (newState) {
        gsap.to(lines[0], { rotation: 45, y: 3, duration: 0.3, ease });
        gsap.to(lines[1], { rotation: -45, y: -3, duration: 0.3, ease });
      } else {
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3, ease });
        gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.3, ease });
      }
    }

    if (menu) {
      if (newState) {
        gsap.set(menu, { visibility: 'visible', display: 'block' });
        gsap.fromTo(
          menu,
          { opacity: 0, y: -20, scaleY: 0 },
          {
            opacity: 1,
            y: 0,
            scaleY: 1,
            height: 'auto',
            duration: 0.4,
            ease: "power4.out",
            transformOrigin: 'top center'
          }
        );
      } else {
        gsap.to(menu, {
          opacity: 0,
          y: -20,
          scaleY: 0,
          height: 0,
          duration: 0.3,
          ease: "power4.in",
          onComplete: () => {
            gsap.set(menu, { visibility: 'hidden', display: 'none' });
          }
        });
      }
    }

    onMobileMenuClick?.();
  };

  const cssVars = {
    ['--base']: baseColor,
    ['--pill-bg']: pillColor,
    ['--hover-text']: hoveredPillTextColor,
    ['--pill-text']: resolvedPillTextColor
  } as React.CSSProperties;

  return (
    <div className={`pill-nav-container ${isVisible ? 'is-visible' : 'is-hidden'} ${isGlass ? 'is-glass' : ''}`}>
      <nav className={`pill-nav ${className}`} aria-label="Primary" style={cssVars}>
         <Link
            className="pill-logo"
            href="/"
            aria-label="Home"
            onMouseEnter={handleLogoEnter}
            ref={el => {
              logoRef.current = el;
            }}
          >
            <img src={logo} alt={logoAlt} ref={logoImgRef} />
            <span className="pill-brand-name">RANKZYRO</span>
          </Link>

        <div className="pill-nav-items desktop-only" ref={navItemsRef}>
          <ul className="pill-list" role="menubar">
            {items.map((item, i) => (
              <li key={item.href} role="none">
                  <Link
                    role="menuitem"
                    href={item.href}
                    className={`pill${activeHref === item.href ? ' is-active' : ''}`}
                    aria-label={item.ariaLabel || item.label}
                  >
                    {item.label}
                  </Link>
              </li>
            ))}
          </ul>
        </div>

        <button
          className="mobile-menu-button mobile-only"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          ref={hamburgerRef}
        >
          <i className={`bi ${isMobileMenuOpen ? 'bi-x-lg' : 'bi-list'}`} style={{ fontSize: '1.8rem' }}></i>
        </button>
      </nav>

      <div className="mobile-menu-popover mobile-only" ref={mobileMenuRef} style={cssVars}>
        <ul className="mobile-menu-list">
          {items.map(item => (
            <li key={item.href} style={{ listStyle: 'none', padding: '10px 0' }}>
                <Link
                  href={item.href}
                  className={`mobile-menu-link${activeHref === item.href ? ' is-active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PillNav;
