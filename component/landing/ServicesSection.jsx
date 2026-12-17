'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Shuffle, Sparkles, Briefcase, Landmark, HandCoins } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SERVICES_DATA = [
  {
    id: 0,
    number: '01',
    title: 'Mutual Fund Guidance',
    description:
      'Understand mutual fund options and how they may fit into a diversified, goal-based plan.',
    tag: 'Goal-Based Diversification',
    icon: (
      <svg className="w-6 h-6 text-[#E5B546]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 4h12" />
        <path d="M6 9h12" />
        <path d="M14.5 4c0 3.5-2.5 6-6.5 6h2.5l6.5 10" />
      </svg>
    ),
  },
  {
    id: 1,
    number: '02',
    title: 'SIP Planning',
    description:
      'Explore regular investing and estimate how monthly contributions could grow over time.',
    tag: 'Systematic Compounding',
    icon: (
      <svg className="w-6 h-6 text-[#E5B546]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="7" y1="17" x2="17" y2="7" />
        <polyline points="9 7 17 7 17 15" />
      </svg>
    ),
  },
  {
    id: 2,
    number: '03',
    title: 'Retirement Planning',
    description:
      'Bring your future income needs, time horizon and savings approach into one conversation.',
    tag: 'Long-Term Security',
    icon: (
      <svg className="w-6 h-6 text-[#E5B546]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9z" />
      </svg>
    ),
  },
  {
    id: 3,
    number: '04',
    title: 'Equity Investments',
    description:
      'Understand the role, risks and time horizon of equity investing before making decisions.',
    tag: 'Market Growth & Risk',
    icon: (
      <svg className="w-6 h-6 text-[#E5B546]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="7" y1="17" x2="17" y2="7" />
        <polyline points="9 7 17 7 17 15" />
      </svg>
    ),
  },
  {
    id: 4,
    number: '05',
    title: 'Portfolio Review',
    description:
      'Review your existing investments and check whether they still match your stated goals.',
    tag: 'Performance Alignment',
    icon: (
      <svg className="w-6 h-6 text-[#E5B546]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15.5 12" />
      </svg>
    ),
  },
  {
    id: 5,
    number: '06',
    title: 'Wealth Management',
    description:
      'Think through financial priorities across different life stages and family needs.',
    tag: 'Holistic Family Wealth',
    icon: (
      <svg className="w-6 h-6 text-[#E5B546]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5a3 3 0 0 0-3 3c0 .6.18 1.16.5 1.63A3 3 0 1 0 9 15h6a3 3 0 1 0-.5-5.37c.32-.47.5-1.03.5-1.63a3 3 0 0 0-3-3Z" />
        <path d="M12 15v4" />
        <path d="M9.5 19h5" />
      </svg>
    ),
  },
  {
    id: 6,
    number: '07',
    title: 'SIF / PMS / AIF',
    description:
      'Learn how specialised investment funds, portfolio management and alternative funds work, who they suit and what risks and minimums apply.',
    tag: 'Specialised Investments',
    icon: <Briefcase className="w-6 h-6 text-[#E5B546]" strokeWidth={1.8} />,
  },
  {
    id: 7,
    number: '08',
    title: 'Fixed Deposit',
    description:
      'Compare fixed deposit tenures and interest rates to add stability to the safer part of your portfolio.',
    tag: 'Stability & Capital Safety',
    icon: <Landmark className="w-6 h-6 text-[#E5B546]" strokeWidth={1.8} />,
  },
  {
    id: 8,
    number: '09',
    title: 'Loan',
    description:
      'Understand your borrowing options, eligibility and repayment commitments so credit supports your goals instead of straining them.',
    tag: 'Smart Borrowing',
    icon: <HandCoins className="w-6 h-6 text-[#E5B546]" strokeWidth={1.8} />,
  },
];

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const isAnimatingRef = useRef(false);

  // Position all cards in a 3D stacked fan based on the activeIndex
  const arrangeDeck = useCallback((newActiveIndex, direction = 'next') => {
    const total = SERVICES_DATA.length;

    SERVICES_DATA.forEach((_, idx) => {
      const cardEl = cardsRef.current[idx];
      if (!cardEl) return;

      const offset = (idx - newActiveIndex + total) % total;

      // Front card (offset === 0)
      if (offset === 0) {
        gsap.fromTo(
          cardEl,
          {
            x: direction === 'next' ? 40 : -90,
            y: direction === 'next' ? 20 : -15,
            rotation: direction === 'next' ? 4 : -6,
            scale: 0.92,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            zIndex: 30,
            duration: 0.65,
            ease: 'back.out(1.4)',
            overwrite: 'auto',
            onComplete: () => {
              isAnimatingRef.current = false;
            },
          }
        );
      } 
      // Next 3 visible stacked cards behind the front card
      else if (offset <= 3) {
        gsap.to(cardEl, {
          x: offset * 18,
          y: offset * 14,
          rotation: offset * 2.2,
          scale: 1 - offset * 0.045,
          opacity: 1 - offset * 0.22,
          zIndex: 30 - offset * 5,
          duration: 0.6,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      } 
      // Deep background cards
      else {
        gsap.to(cardEl, {
          x: 54,
          y: 42,
          rotation: 7,
          scale: 0.82,
          opacity: 0,
          zIndex: 5,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });
  }, []);

  // Trigger a visual shuffle out before updating deck order
  const handleShuffle = useCallback(
    (targetIndex, direction = 'next') => {
      if (isAnimatingRef.current || targetIndex === activeIndex) return;
      isAnimatingRef.current = true;

      const currentTopCard = cardsRef.current[activeIndex];

      if (currentTopCard) {
        gsap.to(currentTopCard, {
          x: direction === 'next' ? -140 : 140,
          y: -25,
          rotation: direction === 'next' ? -10 : 10,
          scale: 0.9,
          opacity: 0.4,
          duration: 0.26,
          ease: 'power2.in',
          onComplete: () => {
            setActiveIndex(targetIndex);
            arrangeDeck(targetIndex, direction);
          },
        });
      } else {
        setActiveIndex(targetIndex);
        arrangeDeck(targetIndex, direction);
      }
    },
    [activeIndex, arrangeDeck]
  );

  const handleNext = useCallback(() => {
    const nextIndex = (activeIndex + 1) % SERVICES_DATA.length;
    handleShuffle(nextIndex, 'next');
  }, [activeIndex, handleShuffle]);

  const handlePrev = useCallback(() => {
    const prevIndex =
      (activeIndex - 1 + SERVICES_DATA.length) % SERVICES_DATA.length;
    handleShuffle(prevIndex, 'prev');
  }, [activeIndex, handleShuffle]);

  // Initial Stack Positioning & GSAP Scroll Entrance Animation
  useEffect(() => {
    arrangeDeck(0, 'next');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'power3.out', duration: 0.85 },
      });

      tl.fromTo(
        '.gsap-services-eyebrow',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
        .fromTo(
          '.gsap-services-title',
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.4'
        )
        .fromTo(
          '.gsap-services-subtitle',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.5'
        )
        .fromTo(
          '.gsap-service-pill',
          { x: -25, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.08, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          '.gsap-deck-container',
          { y: 45, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9 },
          '-=0.6'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [arrangeDeck]);

  // Auto-shuffle timer
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4200);
    return () => clearInterval(interval);
  }, [isAutoPlaying, handleNext]);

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
        className="font-sans-Body relative w-full bg-[#FAF8F3] py-20 sm:py-28 px-6 sm:px-12 md:px-16 overflow-hidden select-none sm:select-auto"
      >
        {/* Subtle Warm Radial Glow Behind the Deck */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 70% 55%, rgba(200, 155, 60, 0.08) 0%, transparent 55%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          
          {/* ================= HEADER SECTION ================= */}
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
            <div className="gsap-services-eyebrow flex items-center justify-center gap-3.5 mb-4">
              <span className="h-[1.5px] w-8 bg-[#C89B3C] inline-block" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7422]">
                OUR SERVICES
              </span>
            </div>

            <h2 className="gsap-services-title font-serif-Heading text-[36px] sm:text-[48px] md:text-[54px] font-bold text-[#071A33] leading-[1.12] tracking-tight mb-4">
              Financial solutions for your life goals
            </h2>

            <p className="gsap-services-subtitle text-[14.5px] sm:text-[16px] text-[#5A6777] leading-[1.7] font-normal">
              Explore options with guidance that starts with your needs, timeline
              and comfort with risk.
            </p>
          </div>

          {/* ================= SHUFFLE SHOWCASE AREA ================= */}
          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            {/* LEFT COLUMN: Quick-Jump Service Navigator (Hidden on Mobile, Visible on Desktop lg+) */}
            <div className="hidden lg:flex lg:col-span-5 flex-col gap-2.5">
              <div className="flex items-center justify-between mb-2 px-1">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6D23]">
                  Select a Service to Shuffle
                </span>
                <span className="text-xs font-semibold text-[#5A6777]">
                  0{activeIndex + 1} / 0{SERVICES_DATA.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {SERVICES_DATA.map((service, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={service.id}
                      onClick={() =>
                        handleShuffle(
                          idx,
                          idx > activeIndex ? 'next' : 'prev'
                        )
                      }
                      className={`gsap-service-pill group flex items-center justify-between w-full text-left px-4 py-3.5 rounded-[10px] border transition-all duration-300 ${
                        isActive
                          ? 'bg-[#071A33] text-white border-[#071A33] shadow-md translate-x-1'
                          : 'bg-white/80 text-[#071A33] border-[#EAE3D2] hover:border-[#C89B3C] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`text-xs font-bold tracking-wider px-2 py-1 rounded ${
                            isActive
                              ? 'bg-[#E5B546] text-[#071A33]'
                              : 'bg-[#F5F0E6] text-[#9E7422] group-hover:bg-[#E5B546]/20'
                          }`}
                        >
                          {service.number}
                        </span>
                        <span className="font-serif-Heading text-[16px] sm:text-[17px] font-bold">
                          {service.title}
                        </span>
                      </div>

                      <div
                        className={`h-2 w-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'bg-[#E5B546] scale-125'
                            : 'bg-transparent group-hover:bg-[#C89B3C]/50'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: 3D GSAP Card Shuffle Stack (Full Width on Mobile, 7 Cols on Desktop) */}
            <div className="gsap-deck-container col-span-1 lg:col-span-7 flex flex-col items-center justify-center">
              
              {/* Stack Wrapper */}
              <div className="relative w-full max-w-[460px] h-[340px] sm:h-[360px] flex items-center justify-center pr-6 sm:pr-10 pb-8">
                {SERVICES_DATA.map((card, index) => (
                  <div
                    key={card.id}
                    ref={(el) => (cardsRef.current[index] = el)}
                    onClick={handleNext}
                    className="absolute inset-0 right-6 sm:right-10 bottom-8 rounded-[16px] bg-white border border-[#EAE3D2] p-7 sm:p-10 shadow-[0_18px_45px_rgba(7,26,51,0.07)] flex flex-col justify-between cursor-pointer transition-shadow hover:shadow-[0_22px_55px_rgba(183,135,39,0.14)]"
                    style={{
                      transformOrigin: 'bottom right',
                      willChange: 'transform, opacity',
                    }}
                  >
                    {/* Top Row: Original Navy & Gold Circle Icon + Card Tag */}
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#071A33] border-[1.5px] border-[#C89B3C] shadow-sm">
                        {card.icon}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#9E7422] bg-[#FAF6EC] border border-[#EAE3D2] px-3 py-1 rounded-full">
                          {card.tag}
                        </span>
                      </div>
                    </div>

                    {/* Middle Row: Exact Title & Description */}
                    <div className="my-auto pt-4">
                      <h3 className="font-serif-Heading text-[25px] sm:text-[28px] font-bold text-[#071A33] mb-3 leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-[14.5px] sm:text-[15.5px] leading-[1.72] text-[#5A6777] font-normal">
                        {card.description}
                      </p>
                    </div>

                    {/* Bottom Subtle Card Footer */}
                    <div className="pt-4 border-t border-[#F2ECE1] flex items-center justify-between text-xs text-[#8C97A4]">
                      <span className="font-medium text-[#071A33]">
                        SAM Financial Advisory
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Deck Shuffle Controls */}
              <div className="mt-4 flex items-center gap-4">
                <button
                  onClick={handlePrev}
                  aria-label="Previous Service Card"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD5C0] bg-white text-[#071A33] shadow-sm transition-all hover:border-[#C89B3C] hover:bg-[#071A33] hover:text-[#E5B546] active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  onClick={handleNext}
                  className="flex items-center gap-2.5 rounded-full bg-[#071A33] px-6 py-3 text-xs sm:text-[13px] font-semibold text-white shadow-md transition-all hover:bg-[#0d274c] active:scale-95"
                >
                  <Shuffle className="h-3.5 w-3.5 text-[#E5B546]" />
                  <span>Shuffle Next Card</span>
                </button>

                <button
                  onClick={handleNext}
                  aria-label="Next Service Card"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD5C0] bg-white text-[#071A33] shadow-sm transition-all hover:border-[#C89B3C] hover:bg-[#071A33] hover:text-[#E5B546] active:scale-95"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

            </div>
          </div>

          <p className="mt-12 sm:mt-16 text-[11.5px] sm:text-xs text-[#5A6777] leading-relaxed max-w-4xl mx-auto text-center">
            Services are described for general information and are not an offer
            or recommendation. Mutual fund investments are subject to market
            risks; read all scheme related documents carefully. SIF, PMS and AIF
            carry higher risk, have eligibility and minimum investment
            requirements, and may not suit every investor. Fixed deposit returns
            depend on the issuer and terms. Past performance is not indicative
            of future results.
          </p>

        </div>
      </section>
    </>
  );
}