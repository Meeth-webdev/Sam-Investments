'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { 
  Phone, 
  Mail, 
  MapPin, 
  TrendingUp, 
  Award, 
  Shield, 
  Compass, 
  ArrowRight,
  ExternalLink,
  Smartphone
} from 'lucide-react';

export default function HeroSection() {
  const heroRef = useRef(null);

  // Smooth scroll handler for the two CTA buttons
  const handleScrollToSection = (targetId) => {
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ 
        defaults: { ease: 'power3.out', duration: 0.9 } 
      });

      tl.fromTo(
        '.gsap-subtitle',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
      .fromTo(
        '.gsap-title-line',
        { y: 45, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15 },
        '-=0.4'
      )
      .fromTo(
        '.gsap-desc',
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1 },
        '-=0.5'
      )
      .fromTo(
        '.gsap-buttons',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1 },
        '-=0.6'
      )
      .fromTo(
        '.gsap-contact',
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1 },
        '-=0.5'
      )
      .fromTo(
        '.gsap-feature',
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12 },
        '-=0.5'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@700&display=swap');
          .font-serif-Heading {
            font-family: 'Playfair Display', Georgia, serif;
          }
          .font-sans-Body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          }
        `
      }} />

      <section
        ref={heroRef}
        className="font-sans-Body relative min-h-screen w-full overflow-hidden bg-[#04142C] text-white flex flex-col justify-between select-none md:select-auto"
      >
        {/* ================= BACKGROUND EFFECTS & PATTERNS ================= */}
        <div 
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 76% 42%, rgba(28, 88, 138, 0.45) 0%, rgba(16, 48, 84, 0.25) 32%, rgba(4, 20, 44, 0) 65%),
              radial-gradient(circle at 80% 44%, rgba(232, 180, 74, 0.14) 0%, transparent 40%),
              linear-gradient(135deg, #031024 0%, #071F3E 55%, #041329 100%)
            `
          }}
        />

        <div 
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '48px 48px'
          }}
        />

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg
            className="absolute bottom-0 right-0 h-full w-full"
            viewBox="0 0 1440 900"
            fill="none"
            preserveAspectRatio="none"
          >
            <polygon
              points="900,900 1440,610 1440,900"
              fill="#030D1D"
              fillOpacity="0.85"
            />
            <line
              x1="900"
              y1="900"
              x2="1440"
              y2="610"
              stroke="#E5B546"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* ================= MAIN HERO CONTENT ================= */}
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-12 md:px-16 pt-16 md:pt-24 pb-10 flex-grow flex flex-col justify-between">
          
          <div className="max-w-2xl">
            <p className="gsap-subtitle text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#E5B84B] mb-5">
              WELCOME TO SAM FINANCIAL &amp; INVESTMENT SERVICES
            </p>

            <h1 className="font-serif-Heading text-[44px] sm:text-[62px] md:text-[72px] font-bold leading-[1.08] tracking-tight mb-7">
              <span className="gsap-title-line block text-white">
                Turn Your
              </span>
              <span className="gsap-title-line block text-white">
                Financial Dreams
              </span>
              <span className="gsap-title-line block text-[#E5B546] mt-1">
                Into Reality
              </span>
            </h1>

            <p className="gsap-desc text-sm sm:text-[15.5px] leading-[1.75] text-slate-200/90 max-w-[540px] mb-9 font-normal pr-4 sm:pr-0">
              Welcome! Your financial goals deserve a thoughtful plan. Explore
              investment options, estimate your SIP journey, and take your next step
              with clear, personal guidance. We are here to help you plan with
              purpose, understand your choices, and work toward your long-term
              financial goals.
            </p>

            {/* CTA Buttons - With onClick handlers directing to section IDs */}
            <div className="gsap-buttons flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
              <button
                type="button"
                onClick={() => handleScrollToSection('sip-calculator')}
                className="group w-full sm:w-auto flex justify-center items-center gap-3 rounded-[6px] bg-[#E5B546] px-6 py-3.5 text-xs sm:text-[13px] font-semibold text-[#05152D] shadow-md transition-all duration-200 hover:bg-[#f0c35a] active:scale-[0.99] cursor-pointer"
              >
                <span>Calculate Your SIP</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => handleScrollToSection('services')}
                className="w-full sm:w-auto rounded-[6px] border border-slate-500/40 bg-[#0A2140]/60 backdrop-blur-sm px-6 py-3.5 text-xs sm:text-[13px] font-semibold text-white transition-all duration-200 hover:border-slate-400 hover:bg-[#102C54] cursor-pointer"
              >
                Explore Our Services
              </button>
            </div>

            {/* FundzBazar - Mutual Fund Services (Website + App) */}
            <div className="gsap-buttons mb-14 max-w-[560px] rounded-[10px] border border-[#E5B546]/25 bg-[#0A2140]/50 backdrop-blur-sm p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5B546] mb-3">
                Mutual fund services on FundzBazar
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://fundzbazar.com/Link/R9GAP0BB0d0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto flex justify-center items-center gap-2.5 rounded-[6px] border border-[#E5B546]/50 px-5 py-3 text-xs sm:text-[13px] font-semibold text-white transition-all duration-200 hover:bg-[#E5B546] hover:text-[#05152D] active:scale-[0.99]"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#E5B546] group-hover:text-[#05152D]" />
                  <span>Visit Website</span>
                </a>
                <a
                  href="https://fundzbazar.com/Link/LK7cnLZKw4s"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto flex justify-center items-center gap-2.5 rounded-[6px] border border-[#E5B546]/50 px-5 py-3 text-xs sm:text-[13px] font-semibold text-white transition-all duration-200 hover:bg-[#E5B546] hover:text-[#05152D] active:scale-[0.99]"
                >
                  <Smartphone className="w-3.5 h-3.5 text-[#E5B546] group-hover:text-[#05152D]" />
                  <span>Download the App</span>
                </a>
              </div>
            </div>
          </div>

          {/* ================= BOTTOM CONTACT & FEATURES BAR ================= */}
          <div className="w-full mt-auto">
            {/* Contact Strip - Fixed overflow issue */}
            <div className="gsap-contact border-t border-slate-700/45 pt-4 pb-8 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-y-4 gap-x-6 text-xs text-slate-300/90 w-full">
              
              {/* Phone Numbers */}
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E5B546] fill-[#E5B546] shrink-0" />
                <span>+91 92223 99371</span>
                <span className="text-slate-500">·</span>
                <span>70211 52501</span>
              </div>

              {/* Emails - Stack on mobile, break words if too long */}
              <div className="flex items-start sm:items-center gap-2 max-w-full">
                <Mail className="w-3.5 h-3.5 text-[#E5B546] shrink-0 mt-0.5 sm:mt-0" />
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                  <a href="mailto:care@saminvestment.in" className="hover:text-white transition-colors break-all sm:break-normal">
                    care@saminvestment.in
                  </a>
                  <span className="hidden sm:inline text-slate-500">·</span>
                  <a href="mailto:saminvestment18@gmail.com" className="hover:text-white transition-colors break-all sm:break-normal">
                    saminvestment18@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E5B546] shrink-0" />
                <span className="break-words">Borivali, Mumbai, Maharashtra</span>
              </div>
            </div>

            {/* 4 Pillars / Features Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 max-w-[680px] pt-2">
              <div className="gsap-feature flex flex-col items-center text-center px-4 py-2 border-r border-slate-700/45">
                <TrendingUp className="w-4 h-4 text-[#E5B546] mb-2.5 stroke-[2.2]" />
                <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-slate-200 uppercase leading-relaxed">
                  WEALTH <br /> CREATION
                </span>
              </div>

              <div className="gsap-feature flex flex-col items-center text-center px-4 py-2 sm:border-r border-slate-700/45">
                <Award className="w-4 h-4 text-[#E5B546] mb-2.5 stroke-[2.2]" />
                <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-slate-200 uppercase leading-relaxed">
                  FINANCIAL <br /> PLANNING
                </span>
              </div>

              <div className="gsap-feature flex flex-col items-center text-center px-4 py-2 border-r border-slate-700/45 mt-4 sm:mt-0">
                <Shield className="w-4 h-4 text-[#E5B546] mb-2.5 stroke-[2.2]" />
                <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-slate-200 uppercase leading-relaxed">
                  RISK <br /> AWARENESS
                </span>
              </div>

              <div className="gsap-feature flex flex-col items-center text-center px-4 py-2 mt-4 sm:mt-0">
                <Compass className="w-4 h-4 text-[#E5B546] mb-2.5 stroke-[2.2]" />
                <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-slate-200 uppercase leading-relaxed">
                  LONG-TERM <br /> FOCUS
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}