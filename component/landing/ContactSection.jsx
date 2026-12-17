'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  Mail,
  MapPin,
  User,
  Smartphone,
  AtSign,
  ArrowUpRight,
  MessageSquare,
  Sparkles,
  Check,
  ShieldCheck,
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const GOAL_TOPICS = [
  'SIP Planning',
  'Mutual Fund Guidance',
  'Lumpsum Investment',
  'Retirement Planning',
  'Portfolio Review',
  'Fixed Deposit',
  'Loan',
  'SIF / PMS / AIF',
  'General Enquiry',
];

export default function ContactSection() {
  const sectionRef = useRef(null);

  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('SIP Planning');
  const [agreed, setAgreed] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // GSAP ScrollTrigger Entrance Animation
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

      tl.fromTo(
        '.gsap-contact-eyebrow',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
        .fromTo(
          '.gsap-contact-title',
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.14 },
          '-=0.4'
        )
        .fromTo(
          '.gsap-contact-desc',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.5'
        )
        .fromTo(
          '.gsap-info-card',
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.14, duration: 0.75 },
          '-=0.45'
        )
        .fromTo(
          '.gsap-whatsapp-card',
          { y: 40, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9 },
          '-=0.75'
        )
        .fromTo(
          '.gsap-form-item',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.6 },
          '-=0.55'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Redirect to WhatsApp (92223 99371) with pre-filled structured message
  const handleWhatsAppRedirect = (e) => {
    e.preventDefault();

    if (!agreed) {
      setErrorMsg('Please agree to the contact terms before continuing.');
      return;
    }

    setErrorMsg('');

    const whatsappNumber = '919222399371';
    const cleanName = fullName.trim() || 'Investor';
    const cleanPhone = phone.trim() || 'Not provided';
    const cleanEmail = email.trim() || 'Not provided';

    const messageLines = [
      `Hello *SAM Financial & Investment Services*,`,
      ``,
      `I would like to request a call back regarding *${selectedTopic}*.`,
      ``,
      `*My Details:*`,
      `• *Name:* ${cleanName}`,
      `• *Phone:* ${cleanPhone}`,
      `• *Email:* ${cleanEmail}`,
      ``,
      `Please let me know a convenient time to connect.`,
    ];

    const encodedText = encodeURIComponent(messageLines.join('\n'));
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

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
        className="font-sans-Body relative w-full bg-[#031022] text-white py-20 sm:py-28 lg:py-32 px-6 sm:px-12 md:px-16 overflow-hidden select-none sm:select-auto"
      >
        {/* ================= INTERESTING LUXURY BACKGROUND ================= */}
        {/* Multi-Point Ambient Radial Spotlights */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 14% 25%, rgba(28, 88, 145, 0.35) 0%, rgba(8, 28, 56, 0.15) 40%, transparent 70%),
              radial-gradient(circle at 84% 55%, rgba(229, 181, 70, 0.14) 0%, rgba(28, 88, 145, 0.12) 42%, transparent 72%),
              linear-gradient(135deg, #020B18 0%, #061A36 50%, #030E1E 100%)
            `,
          }}
        />

        {/* Subtle Architectural Grid Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />

        {/* Decorative Top-Left & Bottom-Right Geometric Gold Arcs */}
        <svg
          className="pointer-events-none absolute -left-36 -bottom-36 w-[520px] h-[520px] opacity-[0.12]"
          viewBox="0 0 500 500"
          fill="none"
        >
          <circle
            cx="250"
            cy="250"
            r="230"
            stroke="#E5B546"
            strokeWidth="1"
            strokeDasharray="8 8"
          />
          <circle cx="250" cy="250" r="170" stroke="#E5B546" strokeWidth="1" />
          <circle cx="250" cy="250" r="110" stroke="#38BDF8" strokeWidth="0.75" />
        </svg>

        {/* Top Gold Horizon Hairline */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E5B546]/30 to-transparent" />

        {/* ================= MAIN CONTENT CONTAINER ================= */}
        <div className="relative z-10 mx-auto max-w-[1220px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            
            {/* ================= LEFT COLUMN: HEADING & INTERACTIVE CONTACT CARDS ================= */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              
              {/* Eyebrow */}
              <div className="gsap-contact-eyebrow flex items-center gap-3.5 mb-5">
                <span className="h-[1.5px] w-8 bg-[#E5B546] inline-block" />
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#E5B546]">
                  GET IN TOUCH
                </span>
              </div>

              {/* 2-Line Serif Heading */}
              <h2 className="font-serif-Heading text-[8.5vw] min-[480px]:text-[40px] sm:text-[44px] lg:text-[38px] xl:text-[46px] whitespace-nowrap font-bold leading-[1.1] tracking-tight text-white mb-5">
                <span className="gsap-contact-title block">
                  Let&apos;s talk about your
                </span>
                <span className="gsap-contact-title block text-[#E5B546]">
                  goals.
                </span>
              </h2>

              {/* Subtitle */}
              <p className="gsap-contact-desc text-[15px] sm:text-[16px] leading-[1.75] text-slate-300/90 mb-9 font-normal">
                Reach out to start a conversation about your financial planning
                needs.
              </p>

              {/* Upgraded Interactive Contact Info Cards */}
              <div className="space-y-4">
                
                {/* Card 1: Phone Numbers */}
                <div className="gsap-info-card group flex items-center gap-4 rounded-[14px] border border-white/10 bg-[#081F3D]/70 backdrop-blur-md p-4 sm:p-5 transition-all duration-300 hover:border-[#E5B546]/50 hover:bg-[#0B274C]/80 hover:translate-x-1">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0D2B52] border border-[#E5B546]/30 text-[#E5B546] shadow-inner transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#E5B546] group-hover:text-[#04142C]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-0.5">
                      Direct Advisory Lines
                    </span>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] sm:text-[15px] font-medium text-white">
                      <a
                        href="tel:+919222399371"
                        className="hover:text-[#E5B546] transition-colors"
                      >
                        +91 92223 99371
                      </a>
                      <span className="text-slate-500">|</span>
                      <a
                        href="tel:+917021152501"
                        className="hover:text-[#E5B546] transition-colors"
                      >
                        +91 70211 52501
                      </a>
                    </div>
                  </div>
                </div>

                {/* Card 2: Emails */}
                <div className="gsap-info-card group flex items-center gap-4 rounded-[14px] border border-white/10 bg-[#081F3D]/70 backdrop-blur-md p-4 sm:p-5 transition-all duration-300 hover:border-[#E5B546]/50 hover:bg-[#0B274C]/80 hover:translate-x-1">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0D2B52] border border-[#E5B546]/30 text-[#E5B546] shadow-inner transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#E5B546] group-hover:text-[#04142C]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-0.5">
                      Email Support
                    </span>
                    <a
                      href="mailto:care@saminvestment.in"
                      className="text-[14px] sm:text-[15px] font-medium text-white hover:text-[#E5B546] transition-colors break-all"
                    >
                      care@saminvestment.in
                    </a>
                    <a
                      href="mailto:saminvestment18@gmail.com"
                      className="text-[13.5px] sm:text-[14px] text-slate-300 hover:text-[#E5B546] transition-colors break-all mt-0.5"
                    >
                      saminvestment18@gmail.com
                    </a>
                  </div>
                </div>

                {/* Card 3: Office Location */}
                <div className="gsap-info-card group flex items-center gap-4 rounded-[14px] border border-white/10 bg-[#081F3D]/70 backdrop-blur-md p-4 sm:p-5 transition-all duration-300 hover:border-[#E5B546]/50 hover:bg-[#0B274C]/80 hover:translate-x-1">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0D2B52] border border-[#E5B546]/30 text-[#E5B546] shadow-inner transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#E5B546] group-hover:text-[#04142C]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-0.5">
                      Office Location
                    </span>
                    <span className="text-[14px] sm:text-[15px] font-medium text-white">
                      Borivali, Mumbai, Maharashtra, India
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* ================= RIGHT COLUMN: MODIFIED WHATSAPP CONCIERGE CARD ================= */}
            <div className="gsap-whatsapp-card lg:col-span-7">
              <div className="relative rounded-[20px] border border-white/15 bg-gradient-to-b from-[#0A2244]/90 to-[#06162E]/95 backdrop-blur-2xl p-6 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.45)] overflow-hidden">
                
                {/* Top-Right Ambient Gold & WhatsApp Green Glow */}
                <div
                  className="pointer-events-none absolute -top-28 -right-28 h-64 w-64 rounded-full opacity-25 blur-3xl"
                  style={{
                    background:
                      'radial-gradient(circle, #E5B546 0%, #25D366 60%, transparent 100%)',
                  }}
                />

                {/* Top Card Badge & Title */}
                <div className="gsap-form-item relative z-10 flex flex-wrap items-center justify-between gap-3 mb-3">
                  <h3 className="font-serif-Heading text-[26px] sm:text-[32px] font-bold text-white">
                    Request a call back
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/35 px-3 py-1 text-[11px] font-semibold text-[#4ADE80]">
                    <span className="h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
                    WhatsApp Direct · 92223 99371
                  </span>
                </div>

                <p className="gsap-form-item relative z-10 text-[13.5px] sm:text-[14.5px] text-slate-300/90 leading-relaxed mb-6">
                  Share your details and we&apos;ll open a WhatsApp message
                  addressed to SAM Financial &amp; Investment Services.
                </p>

                <form onSubmit={handleWhatsAppRedirect} className="relative z-10 space-y-5">
                  
                  {/* Interactive Topic Selector Pills */}
                  <div className="gsap-form-item">
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5B546] mb-2.5">
                      What would you like to discuss?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {GOAL_TOPICS.map((topic) => {
                        const active = selectedTopic === topic;
                        return (
                          <button
                            type="button"
                            key={topic}
                            onClick={() => setSelectedTopic(topic)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                              active
                                ? 'bg-[#E5B546] text-[#04142C] font-semibold shadow-[0_0_15px_rgba(229,181,70,0.35)]'
                                : 'bg-[#041328]/80 text-slate-300 border border-white/10 hover:border-[#E5B546]/40 hover:text-white'
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Input Grid: Full Name & Phone Number */}
                  <div className="gsap-form-item grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-200 mb-2">
                        Full name
                      </label>
                      <div className="relative flex items-center">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                        <input
                          type="text"
                          placeholder="Your name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          required
                          className="w-full rounded-[10px] border border-slate-600/60 bg-[#041226]/90 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-400/80 transition-colors focus:border-[#E5B546] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-200 mb-2">
                        Phone number
                      </label>
                      <div className="relative flex items-center">
                        <Smartphone className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                        <input
                          type="tel"
                          placeholder="e.g. +91 98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                          className="w-full rounded-[10px] border border-slate-600/60 bg-[#041226]/90 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-400/80 transition-colors focus:border-[#E5B546] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="gsap-form-item">
                    <label className="block text-xs font-semibold text-slate-200 mb-2">
                      Email address
                    </label>
                    <div className="relative flex items-center">
                      <AtSign className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-[10px] border border-slate-600/60 bg-[#041226]/90 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-400/80 transition-colors focus:border-[#E5B546] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Consent Checkbox */}
                  <div className="gsap-form-item pt-1">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={agreed}
                        onClick={() => setAgreed(!agreed)}
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          agreed
                            ? 'bg-[#E5B546] border-[#E5B546] text-[#04142C]'
                            : 'bg-[#041226] border-slate-500'
                        }`}
                      >
                        {agreed && <Check className="h-3 w-3 stroke-[3]" />}
                      </button>
                      <span className="text-xs text-slate-300 leading-relaxed">
                        I agree that SAM Investment may use these details to
                        contact me about my enquiry.
                      </span>
                    </label>
                    {errorMsg && (
                      <p className="text-xs text-amber-400 mt-1.5">{errorMsg}</p>
                    )}
                  </div>

                  {/* CTA Action Row */}
                  <div className="gsap-form-item pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-3 rounded-[10px] bg-[#E5B546] px-7 py-4 text-xs sm:text-[13.5px] font-bold text-[#04142C] shadow-[0_10px_25px_rgba(229,181,70,0.28)] transition-all duration-200 hover:bg-[#f2c459] hover:shadow-[0_12px_30px_rgba(229,181,70,0.4)] active:scale-[0.99]"
                    >
                      <MessageSquare className="w-4 h-4 fill-[#04142C]" />
                      <span>Continue to WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <div className="flex items-center gap-2 text-[11.5px] text-slate-300/90">
                      <Sparkles className="w-3.5 h-3.5 text-[#E5B546] shrink-0" />
                      <span>Instant chat with +91 92223 99371</span>
                    </div>
                  </div>

                  {/* Helper Note */}
                  <p className="gsap-form-item text-xs text-slate-300/90 leading-relaxed pt-1">
                    WhatsApp will open with your message ready. Tap{' '}
                    <strong className="text-white font-semibold">Send</strong>{' '}
                    there to share your details with us.
                  </p>

                  {/* Regulatory & General Information Disclaimer Footer inside Card */}
                  <div className="gsap-form-item pt-4 border-t border-white/10 flex items-start gap-2.5 text-[11px] text-slate-400/90 leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-[#E5B546] shrink-0 mt-0.5" />
                    <p>
                      SAM Investment website content is for general information
                      only. The SIP, Lumpsum and FD vs Mutual Fund calculators
                      are illustrations and do not predict or guarantee
                      returns. Mutual fund investments are subject to market
                      risks; read all scheme-related documents carefully.
                    </p>
                  </div>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}