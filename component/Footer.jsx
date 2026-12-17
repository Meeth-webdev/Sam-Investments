'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'SIP Calculator', href: '#sip-calculator' },
  { label: 'Lumpsum Calculator', href: '#lumpsum-calculator' },
  { label: 'Contact', href: '#contact' },
];

const DISCLAIMER_HEADING =
  'Mutual Fund Investments Are Subject To Market Risks, Read All Scheme Related Documents Carefully.';

const DISCLAIMER_INTRO =
  'Any information regarding securities offerings, or references to securities offerings, that are contained on these pages do not constitute or form part of any offer of securities for sale or the solicitation of an offer to purchase securities in the United States or in any other jurisdiction where such offer may be restricted.';

const DISCLAIMER_MORE = [
  'The information in the coming pages is not intended for, and is not to be made available to, persons in the United States (being persons resident in the US, corporations, partnerships or other entities created or organized in or under the laws of the US or any person falling within the definition of the term "US Person" under the US Securities Act of 1933, as amended), wherever located. Any information regarding securities offerings, or references to securities offerings, that are contained on these pages do not constitute or form part of any offer of securities for sale or the solicitation of an offer to purchase securities in the United States or in any other jurisdiction where such offer may be restricted. In no event shall Sam Investment and / or its affiliates or any of their directors, officers and employees be liable for any special direct, indirect, special, incidental or consequential damages arising out of the use of information / opinion herein.',
  'The site, texts, images, designs, pictures, sounds, photographs, animation, and videos together with their layout and more generally all the items contained on this website are the sole property of Sam Investment. This site and all of the elements on this site are protected by Indian Law and by International copyright agreements concerning intellectual property. The content of this website must not be copied, modified, reproduced, distributed, transferred, edited or made accessible to third parties for any purposes whatsoever without obtaining prior permission from the owners of this website .',
];

const TOGGLE_BTN_CLASS =
  'inline-block rounded-[5px] border border-[#E5B546]/60 px-1.5 py-[1px] text-[11px] font-medium text-[#E5B546] transition-colors hover:bg-[#E5B546] hover:text-[#04142C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B546]/60';

export default function Footer() {
  const footerRef = useRef(null);
  const moreRef = useRef(null);
  const [logoError, setLogoError] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // GSAP Entrance Animation on Scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 92%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'power3.out', duration: 0.75 },
      });

      tl.fromTo(
        '.gsap-footer-logo',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1 }
      )
        .fromTo(
          '.gsap-footer-copy',
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.5'
        )
        .fromTo(
          '.gsap-footer-link',
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.6 },
          '-=0.5'
        )
        .fromTo(
          '.gsap-footer-disclaimer',
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.4'
        );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  // Animated Read More / Read Less
  const toggleDisclaimer = useCallback(() => {
    const el = moreRef.current;
    if (!el) return;

    if (!expanded) {
      setExpanded(true);
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        { height: 'auto', opacity: 1, duration: 0.5, ease: 'power2.out' }
      );
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => setExpanded(false),
      });
    }
  }, [expanded]);

  // Smooth scroll handler matching the sticky navbar offset
  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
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
    }
  };

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@700&display=swap');
          .font-serif-Heading {
            font-family: 'Playfair Display', Georgia, serif;
          }
          .font-sans-Body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          }
        `,
        }}
      />

      <footer
        ref={footerRef}
        className="font-sans-Body relative w-full text-white border-t border-white/10 py-10 sm:py-12 px-6 sm:px-10 md:px-14 overflow-hidden select-none sm:select-auto"
        style={{
          // Rich Deep Navy Gradient matching Sam_Investment_Logo.jpeg & Navbar
          background:
            'linear-gradient(90deg, #020E20 0%, #061D3E 35%, #08244B 68%, #020E20 100%)',
        }}
      >
        {/* Subtle Gold Horizon Hairline along the top border */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E5B546]/35 to-transparent" />

        <div className="mx-auto max-w-[1280px] flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6">
          
          {/* ================= LEFT: SAM INVESTMENT LOGO ================= */}
          <a
            href="#home"
            onClick={(e) => handleSmoothScroll(e, '#home')}
            className="gsap-footer-logo flex items-center focus:outline-none shrink-0"
          >
            {!logoError ? (
              <div className="rounded-[6px] bg-[#061D3E]/80 px-4 py-2 border border-white/5 shadow-sm">
                <img
                  src="/Sam_Investment_Logo.jpeg"
                  alt="SAM Investment - Growing Wealth, Building Trust"
                  onError={() => setLogoError(true)}
                  className="h-[68px] w-auto object-contain mix-blend-lighten"
                />
              </div>
            ) : (
              /* Built-In SVG Fallback of Sam_Investment_Logo.jpeg */
              <div className="flex flex-col items-center justify-center rounded-[6px] bg-[#061D3E]/90 border border-white/10 px-5 py-2.5 select-none">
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

          {/* ================= CENTER: COPYRIGHT & LOCATION TEXT ================= */}
          <p className="gsap-footer-copy text-center text-xs sm:text-[13px] text-slate-300/90 font-normal tracking-wide leading-relaxed">
            © 2026 SAM Financial &amp; Investment Services ·{' '}
            <a
              href="https://saminvestment.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E5B546] transition-colors"
            >
              saminvestment.in
            </a>{' '}
            · Borivali, Mumbai
          </p>

          {/* ================= RIGHT: NAVIGATION LINKS ================= */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="gsap-footer-link text-xs sm:text-[13px] font-medium text-slate-200/90 transition-colors duration-200 hover:text-[#E5B546]"
              >
                {link.label}
              </a>
            ))}
          </nav>

        </div>

        {/* ================= DISCLAIMER ================= */}
        <div className="gsap-footer-disclaimer mx-auto max-w-[1280px] mt-10 pt-8 border-t border-white/10 text-[11.5px] sm:text-xs leading-[1.8] text-slate-300/85">
          <p className="font-bold text-white mb-3.5">{DISCLAIMER_HEADING}</p>

          <p className="mb-2.5">
            {DISCLAIMER_INTRO}{' '}
            {!expanded && (
              <button
                type="button"
                onClick={toggleDisclaimer}
                aria-expanded={false}
                className={TOGGLE_BTN_CLASS}
              >
                Read More
              </button>
            )}
          </p>

          <div
            ref={moreRef}
            className="overflow-hidden"
            aria-hidden={!expanded}
            style={{ height: 0, opacity: 0 }}
          >
            {DISCLAIMER_MORE.map((para) => (
              <p key={para.slice(0, 24)} className="mb-2.5">
                {para}
              </p>
            ))}
            <p className="text-[13px] mt-4 mb-3 text-slate-200/90">
              IDCW stands for Income Distribution cum Capital Withdrawal.
            </p>
            <p>© Copyright Sam Investment All rights reserved.</p>
            <button
              type="button"
              onClick={toggleDisclaimer}
              aria-expanded={true}
              tabIndex={expanded ? 0 : -1}
              className={`${TOGGLE_BTN_CLASS} mt-3`}
            >
              Read Less
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}