'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin safely for Next.js
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ================= SPOTLIGHT CARD COMPONENT =================
function SpotlightCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const updateSpotlightPosition = (clientX, clientY) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: clientX - rect.left,
      y: clientY - rect.top,
    });
  };

  // Desktop Mouse Handlers
  const handleMouseMove = (e) => {
    updateSpotlightPosition(e.clientX, e.clientY);
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  // Mobile Touch / Tap Handlers
  const handleTouchStart = (e) => {
    if (e.touches.length > 0) {
      updateSpotlightPosition(e.touches[0].clientX, e.touches[0].clientY);
      setOpacity(1);
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      updateSpotlightPosition(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchEnd = () => {
    // Keep spotlight briefly visible after a tap on mobile, then fade out
    setTimeout(() => {
      setOpacity(0);
    }, 600);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative overflow-hidden rounded-[12px] border border-[#EAE3D2] bg-white p-7 sm:p-8 transition-all duration-300 hover:border-[#D5B56E] hover:shadow-[0_8px_30px_rgb(184,138,40,0.08)] cursor-pointer select-none sm:select-auto ${className}`}
    >
      {/* Interactive Radial Spotlight Overlay */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-500"
        style={{
          opacity,
          background: `radial-gradient(380px circle at ${position.x}px ${position.y}px, rgba(229, 181, 70, 0.16), rgba(229, 181, 70, 0.04) 40%, transparent 80%)`,
        }}
      />

      {/* Subtle Border Glow on Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[12px] transition-opacity duration-500"
        style={{
          opacity,
          boxShadow: 'inset 0 0 0 1px rgba(209, 160, 55, 0.35)',
        }}
      />

      {/* Card Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

// ================= MAIN ABOUT SECTION COMPONENT =================
export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'power3.out', duration: 0.85 },
      });

      // Left column animations
      tl.fromTo(
        '.gsap-about-eyebrow',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
        .fromTo(
          '.gsap-about-title',
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.15 },
          '-=0.4'
        )
        .fromTo(
          '.gsap-about-desc',
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.5'
        )
        .fromTo(
          '.gsap-about-pillar',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1 },
          '-=0.5'
        )
        // Right column 2x2 grid cards animation
        .fromTo(
          '.gsap-about-card',
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.15, duration: 0.8 },
          '-=0.8'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const miniPillars = [
    { title: 'Integrity', subtitle: 'Doing what is right' },
    { title: 'Client first', subtitle: 'Your goals matter' },
    { title: 'Transparency', subtitle: 'Clear conversations' },
    { title: 'Long-term focus', subtitle: 'Steady decisions' },
  ];

  const cards = [
    {
      title: 'Our Vision',
      description:
        'To be a trusted financial partner that helps people work toward lasting financial wellbeing.',
      icon: (
        // Concentric outline circle icon
        <svg className="w-6 h-6 text-[#B78727]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      ),
    },
    {
      title: 'Our Mission',
      description:
        'Offer thoughtful guidance, understandable choices and a personal planning experience.',
      icon: (
        // Circle with solid inner core icon
        <svg className="w-6 h-6 text-[#B78727]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4.5" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: 'Our Promise',
      description:
        'Smart investments. Clear conversations. A plan built around your goals.',
      icon: (
        // 8-point spark / asterisk icon
        <svg className="w-6 h-6 text-[#B78727]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <line x1="12" y1="4" x2="12" y2="20" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="6.34" y1="6.34" x2="17.66" y2="17.66" />
          <line x1="17.66" y1="6.34" x2="6.34" y2="17.66" />
        </svg>
      ),
    },
    {
      title: 'Our Values',
      description:
        'Trust, people-first service, expertise and a long-term perspective.',
      icon: (
        // Club / Clover outline icon
        <svg className="w-6 h-6 text-[#B78727]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 6a3 3 0 0 0-3 3c0 .6.18 1.16.5 1.63A3 3 0 1 0 9 16h6a3 3 0 1 0-.5-5.37c.32-.47.5-1.03.5-1.63a3 3 0 0 0-3-3Z" />
          <path d="M12 16v4" />
          <path d="M9.5 20h5" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Load Exact Fonts from Google Fonts */}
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

      <section
        ref={sectionRef}
        className="font-sans-Body relative w-full bg-[#FFFFFF] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 md:px-16 overflow-hidden"
      >
        <div className="mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            
            {/* ================= LEFT COLUMN: TEXT & PILLARS ================= */}
            <div className="lg:col-span-6 lg:pr-6">
              
              {/* Eyebrow with gold horizontal line */}
              <div className="gsap-about-eyebrow flex items-center gap-3.5 mb-5">
                <span className="h-[1.5px] w-8 bg-[#C89B3C] inline-block" />
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#9E7422]">
                  ABOUT SAM INVESTMENT
                </span>
              </div>

              {/* Main Serif Heading */}
              <h2 className="font-serif-Heading text-[38px] sm:text-[50px] xl:text-[56px] font-bold leading-[1.12] tracking-tight text-[#071A33] mb-6">
                <span className="gsap-about-title block">
                  Building financial
                </span>
                <span className="gsap-about-title block">
                  confidence, together.
                </span>
              </h2>

              {/* Description Paragraph */}
              <p className="gsap-about-desc text-[15px] sm:text-[16px] leading-[1.78] text-[#526071] max-w-[540px] mb-10 font-normal">
                We help individuals and families think through their financial
                goals with a personal, transparent and long-term approach. Every
                conversation begins with listening—so your plan can reflect what
                matters to you.
              </p>

              {/* 4 Bottom Mini Text Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 pt-1">
                {miniPillars.map((pillar, index) => (
                  <div key={index} className="gsap-about-pillar flex flex-col">
                    <span className="text-[13.5px] font-bold text-[#071A33] mb-1">
                      {pillar.title}
                    </span>
                    <span className="text-[12px] text-[#647282] leading-snug">
                      {pillar.subtitle}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= RIGHT COLUMN: 2x2 SPOTLIGHT CARDS ================= */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {cards.map((card, idx) => (
                <SpotlightCard key={idx} className="gsap-about-card">
                  {/* Top Gold Icon */}
                  <div className="mb-5">{card.icon}</div>

                  {/* Card Serif Title */}
                  <h3 className="font-serif-Heading text-[22px] font-bold text-[#071A33] mb-3">
                    {card.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-[14px] leading-[1.7] text-[#5A6777] font-normal">
                    {card.description}
                  </p>
                </SpotlightCard>
              ))}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}