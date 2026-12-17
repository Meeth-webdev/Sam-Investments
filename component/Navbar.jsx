'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'SIP Calculator', href: '#sip-calculator' },
  { label: 'Lumpsum Calculator', href: '#lumpsum-calculator' },
  { label: 'FD vs Mutual Fund', href: '#fd-vs-mutual-fund' },
  { label: 'Our Approach', href: '#our-approach' },
];

export default function Navbar() {
  const navRef = useRef(null);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  // GSAP Entrance Animation for Navbar
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.gsap-nav-logo',
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
        .fromTo(
          '.gsap-nav-link',
          { y: -15, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.07, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          '.gsap-nav-cta',
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6 },
          '-=0.4'
        );
    }, navRef);

    return () => ctx.revert();
  }, []);

  // Track scroll position for sticky shadow & active section highlighting
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sectionIds = [
        'home',
        'about',
        'services',
        'sip-calculator',
        'lumpsum-calculator',
        'fd-vs-mutual-fund',
        'our-approach',
        'contact',
      ];

      const scrollPosition = window.scrollY + 180;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
      const navbarHeight = 84;
      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navbarHeight,
        behavior: 'smooth',
      });
      setActiveSection(targetId);
    }
  };

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');
          .font-serif-Heading {
            font-family: 'Playfair Display', Georgia, serif;
          }
          .font-sans-Body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          }
        `,
        }}
      />

      <header
        ref={navRef}
        className={`font-sans-Body sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? 'shadow-[0_12px_35px_rgba(2,12,27,0.65)] backdrop-blur-xl border-b border-[#E5B546]/25'
            : 'border-b border-white/10'
        }`}
        style={{
          // Rich Deep Navy Gradient matching Sam_Investment_Logo.jpeg
          background:
            'linear-gradient(90deg, #021024 0%, #061F42 35%, #092954 68%, #03132B 100%)',
        }}
      >
        {/* Subtle Gold Ambient Sheen Along Top Edge */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E5B546]/45 to-transparent" />

        <div className="mx-auto flex h-[84px] max-w-[1280px] items-center justify-between px-6 sm:px-10 md:px-14">
          
          {/* ================= BRAND LOGO (Matches Sam_Investment_Logo.jpeg) ================= */}
          <a
            href="#home"
            onClick={(e) => handleSmoothScroll(e, '#home')}
            className="gsap-nav-logo flex items-center gap-3 focus:outline-none"
          >
            {!logoError ? (
              <img
                src="/Sam_Investment_Logo.jpeg"
                alt="SAM Investment - Growing Wealth, Building Trust"
                onError={() => setLogoError(true)}
                className="h-[64px] w-auto object-contain rounded-[4px] mix-blend-lighten"
              />
            ) : (
              /* High-Precision Built-In SVG Recreation of Sam_Investment_Logo.jpeg */
              <div className="flex flex-col items-center justify-center py-1 select-none">
                <div className="relative flex items-center leading-none">
                  <span className="font-serif-Heading text-[30px] font-bold tracking-wider bg-gradient-to-b from-white via-[#FBF0D9] to-[#DFB257] bg-clip-text text-transparent">
                    SAM
                  </span>
                  <svg
                    className="w-6 h-6 text-[#E5B546] -ml-1 -mt-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="4" y1="20" x2="20" y2="4" />
                    <polyline points="10 4 20 4 20 14" />
                  </svg>
                </div>
                <span className="text-[8.5px] font-semibold tracking-[0.34em] text-white uppercase mt-0.5">
                  INVESTMENT
                </span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="h-[1px] w-3 bg-[#E5B546]" />
                  <span className="text-[6.5px] tracking-[0.06em] text-slate-300">
                    Growing Wealth, Building Trust
                  </span>
                  <span className="h-[1px] w-3 bg-[#E5B546]" />
                </div>
              </div>
            )}
          </a>

          {/* ================= DESKTOP NAVIGATION LINKS ================= */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
            {NAV_LINKS.map((link) => {
              const targetId = link.href.replace('#', '');
              const isActive = activeSection === targetId;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`gsap-nav-link relative whitespace-nowrap py-2 text-[13px] xl:text-[13.5px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#E5B546] font-semibold'
                      : 'text-slate-200/90 hover:text-[#E5B546]'
                  }`}
                >
                  {link.label}
                  {/* Active Gold Underline Indicator */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#E5B546] transition-all duration-300 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* ================= DESKTOP CONTACT US BUTTON ================= */}
          <div className="hidden lg:flex items-center">
            <a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, '#contact')}
              className="gsap-nav-cta group inline-flex items-center gap-2 rounded-[8px] bg-[#E5B546] px-5 py-2.5 text-[13px] font-bold text-[#04142C] shadow-[0_6px_20px_rgba(229,181,70,0.28)] transition-all duration-200 hover:bg-[#f2c459] hover:shadow-[0_8px_25px_rgba(229,181,70,0.42)] active:scale-95"
            >
              <span>Contact us</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* ================= MOBILE HAMBURGER BUTTON ================= */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 bg-white/5 text-white hover:border-[#E5B546] hover:text-[#E5B546] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* ================= MOBILE DROPDOWN DRAWER ================= */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden border-t border-white/10 px-6 pt-4 pb-6 space-y-2 shadow-2xl"
            style={{
              background:
                'linear-gradient(180deg, #041630 0%, #020D1E 100%)',
            }}
          >
            {NAV_LINKS.map((link) => {
              const targetId = link.href.replace('#', '');
              const isActive = activeSection === targetId;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className={`flex items-center justify-between rounded-[8px] px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E5B546]/15 text-[#E5B546] font-semibold border border-[#E5B546]/30'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#E5B546]" />
                  )}
                </a>
              );
            })}

            <div className="pt-3">
              <a
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, '#contact')}
                className="flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#E5B546] px-5 py-3.5 text-sm font-bold text-[#04142C] shadow-md"
              >
                <span>Contact us</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}