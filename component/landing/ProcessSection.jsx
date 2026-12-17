'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, Sparkles, CheckCircle2 } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Set clear goals',
    description:
      'Define what you are planning for and when you may need the money.',
  },
  {
    number: '02',
    title: 'Assess your finances',
    description:
      'Review income, savings, commitments and your current financial picture.',
  },
  {
    number: '03',
    title: 'Know your risk profile',
    description:
      'Consider your comfort with investment ups and downs and your time horizon.',
  },
  {
    number: '04',
    title: 'Build an investment mix',
    description:
      'Explore suitable options that align with your goals and risk comfort.',
  },
  {
    number: '05',
    title: 'Plan for contingencies',
    description:
      'Keep protection needs and unexpected expenses in view.',
  },
  {
    number: '06',
    title: 'Review and rebalance',
    description:
      'Revisit your plan as your life, goals and circumstances change.',
  },
];

export default function ProcessSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: 'power3.out', duration: 0.85 },
      });

      // Header Entrance
      tl.fromTo(
        '.gsap-process-eyebrow',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
        .fromTo(
          '.gsap-process-title-line',
          { y: 38, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.14 },
          '-=0.4'
        )
        .fromTo(
          '.gsap-process-desc',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.5'
        )
        // 6 Step Cards Staggered Entrance
        .fromTo(
          '.gsap-process-card',
          { y: 35, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.1,
            duration: 0.75,
          },
          '-=0.45'
        )
        // Stylish Quote Box Entrance
        .fromTo(
          '.gsap-process-quote',
          { x: 40, y: 20, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.95 },
          '-=0.8'
        )
        .fromTo(
          '.gsap-quote-bar',
          { scaleY: 0 },
          { scaleY: 1, duration: 0.7, ease: 'power2.out' },
          '-=0.6'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Load Exact Fonts from Google Fonts */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,700;1,600&display=swap');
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
        className="font-sans-Body relative w-full bg-[#FCFBF8] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 md:px-16 overflow-hidden select-none sm:select-auto"
      >
        {/* ================= COOL ARCHITECTURAL BACKGROUND ================= */}
        {/* Soft Warm Ambient Radial Glows */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 12% 18%, rgba(200, 155, 60, 0.08) 0%, transparent 45%),
              radial-gradient(circle at 85% 60%, rgba(200, 155, 60, 0.12) 0%, rgba(7, 26, 51, 0.02) 45%, transparent 70%),
              linear-gradient(180deg, #FFFFFF 0%, #FAF7F0 55%, #FFFFFF 100%)
            `,
          }}
        />

        {/* Subtle Architectural Dot-Grid Matrix */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: `radial-gradient(#D5C7A9 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />

        {/* Decorative Geometric rings on the right side */}
        <svg
          className="pointer-events-none absolute -right-32 top-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-[0.18]"
          viewBox="0 0 500 500"
          fill="none"
        >
          <circle
            cx="250"
            cy="250"
            r="220"
            stroke="#C89B3C"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <circle
            cx="250"
            cy="250"
            r="165"
            stroke="#071A33"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <circle cx="250" cy="250" r="110" stroke="#C89B3C" strokeWidth="1" />
        </svg>

        {/* ================= MAIN CONTENT CONTAINER ================= */}
        <div className="relative z-10 mx-auto max-w-[1220px]">
          
          {/* TOP HEADER SECTION */}
          <div className="max-w-2xl mb-14">
            {/* Eyebrow */}
            <div className="gsap-process-eyebrow flex items-center gap-3.5 mb-5">
              <span className="h-[1.5px] w-8 bg-[#C89B3C] inline-block" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7422]">
                A DISCIPLINED PROCESS
              </span>
            </div>

            {/* 3-Line Main Serif Heading */}
            <h2 className="font-serif-Heading text-[8.8vw] min-[480px]:text-[38px] sm:text-[50px] md:text-[56px] max-sm:whitespace-nowrap font-bold leading-[1.1] tracking-tight text-[#071A33] mb-6">
              <span className="gsap-process-title-line block">
                Progress is built one
              </span>
              <span className="gsap-process-title-line block">
                thoughtful step at a
              </span>
              <span className="gsap-process-title-line block">time.</span>
            </h2>

            {/* Description Paragraph */}
            <p className="gsap-process-desc text-[15px] sm:text-[16px] leading-[1.78] text-[#526071] max-w-[560px] font-normal">
              A good planning conversation helps connect your goals with
              practical next steps. Your situation is unique, and any investment
              decision should reflect your needs and risk comfort.
            </p>
          </div>

          {/* ================= BOTTOM 2-COLUMN GRID (CARDS + QUOTE BOX) ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-9 items-start">
            
            {/* LEFT 7 COLUMNS: 3x2 Step Cards Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              {PROCESS_STEPS.map((step, index) => (
                <div
                  key={step.number}
                  className="gsap-process-card group relative rounded-[12px] border border-[#EAE3D2] bg-white/95 backdrop-blur-sm p-6 shadow-[0_4px_20px_rgba(7,26,51,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C89B3C] hover:shadow-[0_14px_34px_rgba(183,135,39,0.12)] flex flex-col justify-between overflow-hidden"
                >
                  {/* Top Subtle Hover Gradient Wash */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#C89B3C] via-[#E5B546] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div>
                    {/* Step Number */}
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="font-serif-Heading text-[22px] font-bold text-[#B78727] transition-transform duration-300 group-hover:scale-105">
                        {step.number}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#EAE3D2] transition-colors duration-300 group-hover:bg-[#C89B3C]" />
                    </div>

                    {/* Step Title */}
                    <h3 className="font-serif-Heading text-[18px] sm:text-[19px] font-bold text-[#071A33] leading-[1.3] mb-2.5">
                      {step.title}
                    </h3>

                    {/* Step Description */}
                    <p className="text-[13px] sm:text-[13.5px] leading-[1.68] text-[#5A6777] font-normal">
                      {step.description}
                    </p>
                  </div>

                  {/* Subtle Bottom Progress Line */}
                  <div className="mt-5 pt-3 border-t border-[#F5F1E8] flex items-center justify-between text-[11px] text-[#9E7422] opacity-80 group-hover:opacity-100 transition-opacity">
                    <span className="font-medium">Step {index + 1} of 6</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C89B3C]" />
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT 5 COLUMNS: STYLISH EDITORIAL QUOTE BOX */}
            <div className="gsap-process-quote lg:col-span-5 lg:mt-1 w-full">
              <div className="group relative overflow-hidden rounded-[16px] bg-gradient-to-br from-[#F1EBDD] via-[#EDE5D2] to-[#E5DAC1] p-8 sm:p-10 shadow-[0_20px_50px_rgba(7,26,51,0.08)] border border-[#DFD2B5] transition-all duration-300 hover:shadow-[0_24px_60px_rgba(158,116,34,0.16)]">
                
                {/* Thick Metallic Gold Left Accent Bar */}
                <div
                  className="gsap-quote-bar absolute left-0 top-0 bottom-0 w-[5px] origin-top"
                  style={{
                    background:
                      'linear-gradient(180deg, #B78727 0%, #E5B546 50%, #9E7422 100%)',
                  }}
                />

                {/* Soft Inner Radial Spotlight */}
                <div
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-50 blur-2xl transition-transform duration-500 group-hover:scale-110"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,255,255,0.85) 0%, transparent 70%)',
                  }}
                />

                {/* Oversized Decorative Watermark Quote Icon */}
                <Quote className="pointer-events-none absolute right-6 top-6 h-24 w-24 text-[#C89B3C]/15 rotate-12 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105" />

                {/* Top Decorative Pill */}
                <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-white/75 backdrop-blur-md border border-[#D8C8A6] px-3.5 py-1 mb-6 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-[#B78727]" />
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#8C6618]">
                    Guiding Principle
                  </span>
                </div>

                {/* Main Quote Text */}
                <blockquote className="relative z-10 font-serif-Heading text-[22px] sm:text-[25px] font-bold leading-[1.42] text-[#071A33] mb-6">
                  “A clearer view of the goal can make the next financial step
                  easier to understand.”
                </blockquote>

                {/* Divider with Gold Diamond */}
                <div className="relative z-10 flex items-center gap-3 mb-4">
                  <div className="h-[1px] w-10 bg-[#C89B3C]" />
                  <div className="h-1.5 w-1.5 rotate-45 bg-[#B78727]" />
                  <div className="h-[1px] flex-grow bg-[#D8C8A6]/60" />
                </div>

                {/* Quote Attribution / Subtitle */}
                <div className="relative z-10 flex items-center justify-between text-[12.5px] sm:text-[13px] text-[#526071] font-medium">
                  <span>
                    Our planning philosophy · General illustrative statement
                  </span>
                </div>

                {/* Subtle Bottom-Right Corner Gold Accent Bracket */}
                <div className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-[#C89B3C]/40 rounded-br-[4px]" />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}