'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, IndianRupee, Percent, Calendar, Sparkles, Flame } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Helper to format numbers in Indian Rupee system (e.g., 1,13,217)
const formatINR = (value) => {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
};

export default function SipCalculatorSection() {
  const sectionRef = useRef(null);
  const chartPathRef = useRef(null);

  // Default values matching the exact screenshot state (₹500, 2%, 16 years -> ₹1,13,217)
  const [monthlyInvestment, setMonthlyInvestment] = useState(500);
  const [annualReturn, setAnnualReturn] = useState(2);
  const [years, setYears] = useState(16);
  const [inflation, setInflation] = useState(6);
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // ================= SIP CALCULATION & GRAPH DATA =================
  const { totalInvested, estimatedGains, futureValue, yearlyData, monthlyData, idleRealValue, investedRealValue } = useMemo(() => {
    const P = Number(monthlyInvestment) || 0;
    const r = (Number(annualReturn) || 0) / 100 / 12;
    const totalMonths = (Number(years) || 1) * 12;
    const infl = Number(inflation) || 0;
    // Monthly inflation rate equivalent to the annual rate
    const q = Math.pow(1 + infl / 100, 1 / 12) - 1;

    // Purchasing power of money kept aside (not invested): each monthly amount
    // is discounted for the months it sits idle -> P * sum_{j=1..m} (1+q)^-j
    const idleValueAt = (m) =>
      q === 0 ? P * m : P * ((1 - Math.pow(1 + q, -m)) / q);

    // Compounded SIP value after m monthly instalments (annuity due):
    // each instalment is paid at the start of the month and compounds monthly.
    // FV = P * [((1 + r)^m - 1) / r] * (1 + r)
    const sipValueAt = (m) =>
      m === 0 ? 0 : r === 0 ? P * m : P * ((Math.pow(1 + r, m) - 1) / r) * (1 + r);

    const invested = P * totalMonths;
    const fv = sipValueAt(totalMonths);

    const gains = Math.max(0, fv - invested);

    // Generate year-by-year points for an authentic compounding curve
    const points = [];
    for (let y = 0; y <= years; y++) {
      const m = y * 12;
      const yInvested = P * m;
      const yFv = sipValueAt(m);

      points.push({
        year: y,
        invested: yInvested,
        total: yFv,
        gains: Math.max(0, yFv - yInvested),
        idle: idleValueAt(m),
      });
    }

    // Month-by-month values so the chart traces the true compounding curve
    // (instead of interpolating between yearly points).
    const monthly = [];
    for (let m = 0; m <= totalMonths; m++) {
      monthly.push({
        month: m,
        invested: P * m,
        total: sipValueAt(m),
        idle: idleValueAt(m),
      });
    }

    return {
      totalInvested: invested,
      estimatedGains: gains,
      futureValue: fv,
      yearlyData: points,
      monthlyData: monthly,
      idleRealValue: idleValueAt(totalMonths),
      investedRealValue: fv / Math.pow(1 + infl / 100, Number(years) || 1),
    };
  }, [monthlyInvestment, annualReturn, years, inflation]);

  // ================= SVG CHART COORDINATES =================
  const svgWidth = 580;
  const svgHeight = 200;
  const padLeft = 14;
  const padRight = 14;
  const padTop = 22;
  const padBottom = 26;
  const chartW = svgWidth - padLeft - padRight;
  const chartH = svgHeight - padTop - padBottom;

  const {
    totalLinePath,
    totalAreaPath,
    principalLinePath,
    idleLinePath,
    idleAreaPath,
    chartPoints,
  } = useMemo(() => {
    const maxVal = Math.max(futureValue, totalInvested, 1);
    const totalMonths = Math.max(monthlyData.length - 1, 1);
    const baselineY = padTop + chartH;
    const xAt = (m) => padLeft + (m / totalMonths) * chartW;
    const yAt = (v) => baselineY - (v / maxVal) * chartH;

    // Plot every month with straight segments: dense enough to look smooth,
    // and exactly follows the compound-interest values (no curve fitting).
    const buildPath = (key) =>
      monthlyData
        .map((d, i) => `${i === 0 ? 'M' : 'L'} ${xAt(d.month).toFixed(1)} ${yAt(d[key]).toFixed(1)}`)
        .join(' ');
    const closeArea = (line) =>
      `${line} L ${xAt(totalMonths).toFixed(1)} ${baselineY} L ${xAt(0).toFixed(1)} ${baselineY} Z`;

    const tLine = buildPath('total');
    const pLine = buildPath('invested');
    const iLine = buildPath('idle');

    // Yearly points used for hover readouts / markers
    const pts = yearlyData.map((d) => ({
      ...d,
      x: xAt(d.year * 12),
      yTotal: yAt(d.total),
      yPrincipal: yAt(d.invested),
      yInvested: yAt(d.idle),
    }));

    return {
      totalLinePath: tLine,
      totalAreaPath: closeArea(tLine),
      principalLinePath: pLine,
      idleLinePath: iLine,
      idleAreaPath: closeArea(iLine),
      chartPoints: pts,
    };
  }, [monthlyData, yearlyData, futureValue, totalInvested, chartW, chartH]);

  // ================= GSAP ENTRANCE ANIMATION =================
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
        '.gsap-sip-eyebrow',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
        .fromTo(
          '.gsap-sip-title',
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.4'
        )
        .fromTo(
          '.gsap-sip-desc',
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.5'
        )
        .fromTo(
          '.gsap-sip-card-left',
          { x: -35, y: 20, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.9 },
          '-=0.4'
        )
        .fromTo(
          '.gsap-sip-card-right',
          { x: 35, y: 20, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.9 },
          '-=0.75'
        )
        .fromTo(
          '.gsap-sip-control',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.12, duration: 0.65 },
          '-=0.6'
        )
        .fromTo(
          '.gsap-sip-stat',
          { y: 20, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.65 },
          '-=0.65'
        )
        .fromTo(
          '.gsap-sip-disclaimer',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.3'
        );

      // Animate the SVG line drawing on initial scroll reveal
      if (chartPathRef.current) {
        const length = chartPathRef.current.getTotalLength?.() || 800;
        gsap.fromTo(
          chartPathRef.current,
          { strokeDasharray: length, strokeDashoffset: length },
          {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Slider fill percentages
  const invPercent = ((monthlyInvestment - 500) / (1000000 - 500)) * 100;
  const retPercent = ((annualReturn - 1) / (30 - 1)) * 100;
  const yrPercent = ((years - 1) / (40 - 1)) * 100;
  const inflPercent = (inflation / 15) * 100;

  // Ratio for the visual split bar
  const investedShare =
    futureValue > 0 ? Math.round((totalInvested / futureValue) * 100) : 100;
  const gainsShare = Math.max(0, 100 - investedShare);

  return (
    <>
      {/* Load Exact Fonts + Custom Range Slider Styling */}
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

          /* Custom Gold Range Slider Thumb */
          .sip-range-slider {
            -webkit-appearance: none;
            appearance: none;
            width: 100%;
            height: 7px;
            border-radius: 999px;
            outline: none;
            cursor: pointer;
            transition: box-shadow 0.2s ease;
          }
          .sip-range-slider:focus {
            box-shadow: 0 0 0 2px rgba(229, 181, 70, 0.35);
          }
          .sip-range-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #E5B546;
            border: 3px solid #061A35;
            box-shadow: 0 0 14px rgba(229, 181, 70, 0.75);
            cursor: pointer;
            transition: transform 0.15s ease, background-color 0.15s ease;
          }
          .sip-range-slider::-webkit-slider-thumb:hover {
            transform: scale(1.15);
            background: #F4C85F;
          }
          .sip-range-slider::-moz-range-thumb {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #E5B546;
            border: 3px solid #061A35;
            box-shadow: 0 0 14px rgba(229, 181, 70, 0.75);
            cursor: pointer;
            transition: transform 0.15s ease;
          }
        `,
        }}
      />

      <section
        ref={sectionRef}
        className="font-sans-Body relative w-full bg-[#031126] text-white py-20 sm:py-28 px-6 sm:px-12 md:px-16 overflow-hidden select-none sm:select-auto"
      >
        {/* ================= ENHANCED LUXURY BACKGROUND ================= */}
        {/* Ambient Radial Spotlights (Gold & Deep Sapphire) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 82% 28%, rgba(28, 92, 148, 0.38) 0%, rgba(10, 35, 66, 0.18) 36%, transparent 68%),
              radial-gradient(circle at 18% 78%, rgba(229, 181, 70, 0.11) 0%, transparent 48%),
              radial-gradient(circle at 72% 72%, rgba(229, 181, 70, 0.08) 0%, transparent 45%),
              linear-gradient(135deg, #020C1B 0%, #061B38 52%, #031022 100%)
            `,
          }}
        />

        {/* Subtle Architectural Grid Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '52px 52px',
          }}
        />

        {/* Top & Bottom Subtle Gold Horizon Hairlines */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E5B546]/25 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-700/40 to-transparent" />

        {/* ================= MAIN CONTAINER ================= */}
        <div className="relative z-10 mx-auto max-w-[1200px]">
          
          {/* Header Block */}
          <div className="max-w-2xl mb-12 sm:mb-14">
            <div className="gsap-sip-eyebrow flex items-center gap-3.5 mb-4">
              <span className="h-[1.5px] w-8 bg-[#E5B546] inline-block" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#E5B546]">
                PLAN YOUR SIP
              </span>
            </div>

            <h2 className="gsap-sip-title font-serif-Heading text-[38px] sm:text-[50px] md:text-[56px] font-bold text-white leading-[1.1] tracking-tight mb-4">
              SIP Calculator
            </h2>

            <p className="gsap-sip-desc text-sm sm:text-[15.5px] text-slate-300/90 leading-[1.75] font-normal">
              Estimate the possible future value of monthly investments. Adjust
              the inputs to explore different scenarios.
            </p>
          </div>

          {/* ================= CALCULATOR 2-COLUMN GRID ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            
            {/* LEFT CARD: Interactive Sliders & Inputs */}
            <div className="gsap-sip-card-left lg:col-span-5 rounded-[16px] border border-white/10 bg-[#081F3C]/75 backdrop-blur-xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)] flex flex-col justify-between relative overflow-hidden">
              {/* Subtle top-left card sheen */}
              <div
                className="pointer-events-none absolute -top-24 -left-24 h-48 w-48 rounded-full opacity-20 blur-2xl"
                style={{ background: 'radial-gradient(circle, #E5B546, transparent)' }}
              />

              <div className="space-y-8 my-auto relative z-10">
                
                {/* Control 1: Monthly Investment */}
                <div className="gsap-sip-control">
                  <div className="flex items-center justify-between gap-4 mb-3.5">
                    <label className="text-[14px] sm:text-[15px] font-medium text-slate-100 flex items-center gap-2">
                      <IndianRupee className="w-4 h-4 text-[#E5B546]" />
                      Monthly investment
                    </label>
                    <div className="relative flex items-center rounded-[8px] border border-slate-600/60 bg-[#041226]/90 px-3.5 py-2 focus-within:border-[#E5B546] transition-colors">
                      <span className="text-xs font-semibold text-[#E5B546] mr-1.5">₹</span>
                      <input
                        type="number"
                        min={500}
                        max={1000000}
                        step={500}
                        value={monthlyInvestment}
                        onChange={(e) => {
                          const val = Math.max(0, Math.min(1000000, Number(e.target.value)));
                          setMonthlyInvestment(val);
                        }}
                        className="w-24 sm:w-28 bg-transparent text-right text-sm sm:text-[15px] font-bold text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <input
                    type="range"
                    min={500}
                    max={1000000}
                    step={500}
                    value={monthlyInvestment}
                    onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
                    className="sip-range-slider"
                    style={{
                      background: `linear-gradient(to right, #E5B546 0%, #E5B546 ${invPercent}%, rgba(255,255,255,0.12) ${invPercent}%, rgba(255,255,255,0.12) 100%)`,
                    }}
                  />

                  <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-2">
                    <span>₹500</span>
                    <span>₹10,00,000</span>
                  </div>
                </div>

                {/* Control 2: Expected Annual Return */}
                <div className="gsap-sip-control">
                  <div className="flex items-center justify-between gap-4 mb-3.5">
                    <label className="text-[14px] sm:text-[15px] font-medium text-slate-100 flex items-center gap-2">
                      <Percent className="w-4 h-4 text-[#E5B546]" />
                      Expected annual return
                    </label>
                    <div className="relative flex items-center rounded-[8px] border border-slate-600/60 bg-[#041226]/90 px-3.5 py-2 focus-within:border-[#E5B546] transition-colors">
                      <input
                        type="number"
                        min={1}
                        max={30}
                        step={0.5}
                        value={annualReturn}
                        onChange={(e) => {
                          const val = Math.max(1, Math.min(30, Number(e.target.value)));
                          setAnnualReturn(val);
                        }}
                        className="w-20 sm:w-24 bg-transparent text-right text-sm sm:text-[15px] font-bold text-white focus:outline-none"
                      />
                      <span className="text-xs font-semibold text-[#E5B546] ml-1">%</span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min={1}
                    max={30}
                    step={0.5}
                    value={annualReturn}
                    onChange={(e) => setAnnualReturn(Number(e.target.value))}
                    className="sip-range-slider"
                    style={{
                      background: `linear-gradient(to right, #E5B546 0%, #E5B546 ${retPercent}%, rgba(255,255,255,0.12) ${retPercent}%, rgba(255,255,255,0.12) 100%)`,
                    }}
                  />

                  <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-2">
                    <span>1%</span>
                    <span>30%</span>
                  </div>
                </div>

                {/* Control 3: Investment Period */}
                <div className="gsap-sip-control">
                  <div className="flex items-center justify-between gap-4 mb-3.5">
                    <label className="text-[14px] sm:text-[15px] font-medium text-slate-100 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#E5B546]" />
                      Investment period
                    </label>
                    <div className="relative flex items-center rounded-[8px] border border-slate-600/60 bg-[#041226]/90 px-3.5 py-2 focus-within:border-[#E5B546] transition-colors">
                      <input
                        type="number"
                        min={1}
                        max={40}
                        step={1}
                        value={years}
                        onChange={(e) => {
                          const val = Math.max(1, Math.min(40, Number(e.target.value)));
                          setYears(val);
                        }}
                        className="w-16 sm:w-20 bg-transparent text-right text-sm sm:text-[15px] font-bold text-white focus:outline-none"
                      />
                      <span className="text-xs font-medium text-slate-400 ml-1.5">Yrs</span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min={1}
                    max={40}
                    step={1}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="sip-range-slider"
                    style={{
                      background: `linear-gradient(to right, #E5B546 0%, #E5B546 ${yrPercent}%, rgba(255,255,255,0.12) ${yrPercent}%, rgba(255,255,255,0.12) 100%)`,
                    }}
                  />

                  <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-2">
                    <span>1 year</span>
                    <span>40 years</span>
                  </div>
                </div>

                {/* Control 4: Inflation Rate */}
                <div className="gsap-sip-control">
                  <div className="flex items-center justify-between gap-4 mb-3.5">
                    <label className="text-[14px] sm:text-[15px] font-medium text-slate-100 flex items-center gap-2">
                      <Flame className="w-4 h-4 text-[#E5B546]" />
                      Inflation rate
                    </label>
                    <div className="relative flex items-center rounded-[8px] border border-slate-600/60 bg-[#041226]/90 px-3.5 py-2 focus-within:border-[#E5B546] transition-colors">
                      <input
                        type="number"
                        min={0}
                        max={15}
                        step={0.5}
                        value={inflation}
                        onChange={(e) => {
                          const val = Math.max(0, Math.min(15, Number(e.target.value)));
                          setInflation(val);
                        }}
                        className="w-20 sm:w-24 bg-transparent text-right text-sm sm:text-[15px] font-bold text-white focus:outline-none"
                      />
                      <span className="text-xs font-semibold text-[#E5B546] ml-1">%</span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={15}
                    step={0.5}
                    value={inflation}
                    onChange={(e) => setInflation(Number(e.target.value))}
                    className="sip-range-slider"
                    style={{
                      background: `linear-gradient(to right, #E5B546 0%, #E5B546 ${inflPercent}%, rgba(255,255,255,0.12) ${inflPercent}%, rgba(255,255,255,0.12) 100%)`,
                    }}
                  />

                  <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-2">
                    <span>0%</span>
                    <span>15%</span>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT CARD: Estimated Future Value & Upgraded Interactive Graph */}
            <div className="gsap-sip-card-right lg:col-span-7 rounded-[16px] border border-white/10 bg-[#081F3C]/75 backdrop-blur-xl p-6 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.35)] flex flex-col justify-between relative overflow-hidden">
              {/* Top-Right Golden Ambient Glow inside Card */}
              <div
                className="pointer-events-none absolute -top-28 -right-28 h-64 w-64 rounded-full opacity-20 blur-3xl"
                style={{ background: 'radial-gradient(circle, #E5B546, transparent)' }}
              />

              {/* Top Summary Header */}
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs sm:text-[13px] font-medium text-slate-300">
                    Estimated future value
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5B546]/15 border border-[#E5B546]/30 px-3 py-1 text-[11px] font-semibold text-[#E5B546]">
                    <TrendingUp className="w-3 h-3" />
                    {years} {years === 1 ? 'Year' : 'Years'} @ {annualReturn}% p.a.
                  </span>
                </div>

                {/* Big Serif Future Value */}
                <div className="gsap-sip-stat font-serif-Heading text-[38px] sm:text-[48px] font-bold text-[#E5B546] tracking-tight leading-tight mb-6">
                  ₹{formatINR(futureValue)}
                </div>

                {/* Two Stat Sub-Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div className="gsap-sip-stat rounded-[10px] border border-white/10 bg-[#0D2A4E]/70 p-4 transition-colors hover:border-white/20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-300/90">
                        Total amount invested
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                    </div>
                    <div className="text-lg sm:text-[20px] font-bold text-white">
                      ₹{formatINR(totalInvested)}
                    </div>
                  </div>

                  <div className="gsap-sip-stat rounded-[10px] border border-[#E5B546]/25 bg-[#0D2A4E]/70 p-4 transition-colors hover:border-[#E5B546]/45">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-300/90">
                        Estimated gains
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#E5B546]" />
                    </div>
                    <div className="text-lg sm:text-[20px] font-bold text-[#E5B546]">
                      ₹{formatINR(estimatedGains)}
                    </div>
                  </div>
                </div>

                {/* Inflation Impact Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div className="gsap-sip-stat rounded-[10px] border border-[#38BDF8]/25 bg-[#0D2A4E]/70 p-4 transition-colors hover:border-[#38BDF8]/45">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-300/90">
                        If not invested (after {inflation}% inflation)
                      </span>
                      <span className="h-2 w-2 shrink-0 ml-2 rounded-full bg-[#38BDF8]" />
                    </div>
                    <div className="text-lg sm:text-[20px] font-bold text-white">
                      ₹{formatINR(idleRealValue)}
                    </div>
                  </div>

                  <div className="gsap-sip-stat rounded-[10px] border border-[#E5B546]/25 bg-[#0D2A4E]/70 p-4 transition-colors hover:border-[#E5B546]/45">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-300/90">
                        If invested (in today&apos;s money)
                      </span>
                      <span className="h-2 w-2 shrink-0 ml-2 rounded-full bg-[#E5B546]" />
                    </div>
                    <div className="text-lg sm:text-[20px] font-bold text-[#E5B546]">
                      ₹{formatINR(investedRealValue)}
                    </div>
                  </div>
                </div>

                {/* Visual Wealth Split Bar (Principal vs Compounded Gains) */}
                <div className="mb-6">
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1.5">
                    <span>Principal ({investedShare}%)</span>
                    <span className="text-[#E5B546] font-medium">
                      Wealth Gained ({gainsShare}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#041226] overflow-hidden flex p-[1px] border border-white/10">
                    <div
                      className="h-full bg-[#38BDF8] rounded-l-full transition-all duration-300"
                      style={{ width: `${investedShare}%` }}
                    />
                    <div
                      className="h-full bg-gradient-to-r from-[#C89B3C] to-[#F3CA62] rounded-r-full transition-all duration-300"
                      style={{ width: `${gainsShare}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* ================= UPGRADED INTERACTIVE SVG GRAPH ================= */}
              <div className="relative z-10 mt-auto pt-2">
                {/* Graph Legend & Live Hover Readout */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px]">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <span className="h-2 w-2 rounded-full bg-[#E5B546]" />
                      Total Value
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="h-0.5 w-3 bg-slate-300/70 inline-block" />
                      Amount invested
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="h-0.5 w-3 bg-[#38BDF8] inline-block" />
                      Value if not invested
                    </span>
                  </div>

                  {hoveredPoint ? (
                    <div className="text-[11px] font-medium text-[#E5B546] bg-[#041226]/90 border border-[#E5B546]/30 px-2.5 py-0.5 rounded-md">
                      Year {hoveredPoint.year}: ₹{formatINR(hoveredPoint.total)}{' '}
                      <span className="text-slate-400">
                        (Invested: ₹{formatINR(hoveredPoint.invested)} · Gains: ₹
                        {formatINR(hoveredPoint.gains)} · Not invested: ₹
                        {formatINR(hoveredPoint.idle)})
                      </span>
                    </div>
                  ) : (
                    <span className="text-slate-400 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#E5B546]" />
                      Hover chart to inspect yearly milestones
                    </span>
                  )}
                </div>

                {/* SVG Canvas */}
                <div
                  className="relative w-full overflow-hidden rounded-[12px] bg-[#041328]/70 border border-white/[0.07] p-2 sm:p-3"
                  onMouseLeave={() => setHoveredPoint(null)}
                >
                  <svg
                    viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                    className="w-full h-[165px] sm:h-[185px] overflow-visible"
                  >
                    <defs>
                      {/* Rich Gold Area Fill Gradient */}
                      <linearGradient id="goldAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E5B546" stopOpacity="0.45" />
                        <stop offset="55%" stopColor="#E5B546" stopOpacity="0.12" />
                        <stop offset="100%" stopColor="#E5B546" stopOpacity="0.0" />
                      </linearGradient>

                      {/* Subtle Cyan Area Fill for Invested Principal */}
                      <linearGradient id="cyanAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.0" />
                      </linearGradient>

                      {/* Glow Filter for the Main Gold Curve */}
                      <filter id="goldGlow" x="-10%" y="-20%" width="120%" height="140%">
                        <feDropShadow
                          dx="0"
                          dy="4"
                          stdDeviation="5"
                          floodColor="#E5B546"
                          floodOpacity="0.45"
                        />
                      </filter>
                    </defs>

                    {/* Horizontal Reference Grid Lines */}
                    {[0.2, 0.5, 0.8].map((ratio, idx) => {
                      const y = padTop + chartH * ratio;
                      return (
                        <line
                          key={idx}
                          x1={padLeft}
                          y1={y}
                          x2={svgWidth - padRight}
                          y2={y}
                          stroke="rgba(255,255,255,0.06)"
                          strokeDasharray="4 4"
                          strokeWidth="1"
                        />
                      );
                    })}

                    {/* Baseline Axis */}
                    <line
                      x1={padLeft}
                      y1={padTop + chartH}
                      x2={svgWidth - padRight}
                      y2={padTop + chartH}
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="1"
                    />

                    {/* Invested Amount Area & Dashed Line */}
                    <path d={idleAreaPath} fill="url(#cyanAreaGrad)" />
                    <path
                      d={idleLinePath}
                      fill="none"
                      stroke="#38BDF8"
                      strokeOpacity="0.65"
                      strokeWidth="1.8"
                      strokeDasharray="5 4"
                    />

                    {/* Straight principal line: the gap above it is compound growth */}
                    <path
                      d={principalLinePath}
                      fill="none"
                      stroke="rgba(203, 213, 225, 0.55)"
                      strokeWidth="1.4"
                      strokeDasharray="2 3"
                    />

                    {/* Compounded Total Value Area & Glowing Gold Curve */}
                    <path d={totalAreaPath} fill="url(#goldAreaGrad)" />
                    <path
                      ref={chartPathRef}
                      d={totalLinePath}
                      fill="none"
                      stroke="#E5B546"
                      strokeWidth="3"
                      strokeLinecap="round"
                      filter="url(#goldGlow)"
                    />

                    {/* End Milestone Pulse Dot */}
                    {chartPoints.length > 0 && (
                      <g>
                        <circle
                          cx={chartPoints[chartPoints.length - 1].x}
                          cy={chartPoints[chartPoints.length - 1].yTotal}
                          r="6"
                          fill="#E5B546"
                          fillOpacity="0.28"
                        />
                        <circle
                          cx={chartPoints[chartPoints.length - 1].x}
                          cy={chartPoints[chartPoints.length - 1].yTotal}
                          r="3.5"
                          fill="#E5B546"
                          stroke="#041328"
                          strokeWidth="1.5"
                        />
                      </g>
                    )}

                    {/* Active Hover Crosshair & Highlight Dots */}
                    {hoveredPoint && (
                      <g>
                        <line
                          x1={hoveredPoint.x}
                          y1={padTop}
                          x2={hoveredPoint.x}
                          y2={padTop + chartH}
                          stroke="#E5B546"
                          strokeOpacity="0.5"
                          strokeWidth="1"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx={hoveredPoint.x}
                          cy={hoveredPoint.yPrincipal}
                          r="3.5"
                          fill="#CBD5E1"
                          stroke="#041328"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx={hoveredPoint.x}
                          cy={hoveredPoint.yInvested}
                          r="4"
                          fill="#38BDF8"
                          stroke="#041328"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx={hoveredPoint.x}
                          cy={hoveredPoint.yTotal}
                          r="5.5"
                          fill="#E5B546"
                          stroke="#041328"
                          strokeWidth="2"
                        />
                      </g>
                    )}

                    {/* X-Axis Start & End Labels */}
                    <text
                      x={padLeft}
                      y={svgHeight - 6}
                      fill="rgba(148, 163, 184, 0.75)"
                      fontSize="10"
                    >
                      Year 0
                    </text>
                    <text
                      x={svgWidth / 2}
                      y={svgHeight - 6}
                      textAnchor="middle"
                      fill="rgba(148, 163, 184, 0.75)"
                      fontSize="10"
                    >
                      Year {Math.round(years / 2)}
                    </text>
                    <text
                      x={svgWidth - padRight}
                      y={svgHeight - 6}
                      textAnchor="end"
                      fill="rgba(229, 181, 70, 0.9)"
                      fontSize="10"
                      fontWeight="600"
                    >
                      Year {years}
                    </text>

                    {/* Invisible Interactive Hover Columns for Smooth Scrubbing */}
                    {chartPoints.map((pt, i) => {
                      const colWidth = chartW / Math.max(chartPoints.length, 1);
                      return (
                        <rect
                          key={i}
                          x={pt.x - colWidth / 2}
                          y={0}
                          width={colWidth}
                          height={svgHeight}
                          fill="transparent"
                          className="cursor-crosshair"
                          onMouseEnter={() => setHoveredPoint(pt)}
                          onTouchStart={() => setHoveredPoint(pt)}
                        />
                      );
                    })}
                  </svg>
                </div>

                {/* Caption Below Graph */}
                <p className="text-[11.5px] text-slate-400/90 mt-2.5">
                  Gold curve compounds monthly at {annualReturn}% p.a. — the gap above the dotted invested line is compound growth · Blue line shows the purchasing power of the same money if kept idle at {inflation}% inflation · Illustrative, not a guaranteed return
                </p>
              </div>
            </div>

          </div>

          {/* ================= BOTTOM DISCLAIMER ================= */}
          <p className="gsap-sip-disclaimer text-[11.5px] sm:text-xs text-slate-400/85 leading-relaxed mt-8 max-w-5xl">
            Disclaimer : This calculator provides an illustration based on the assumed return
            rate you enter. Actual returns vary and are not guaranteed. Mutual
            fund investments are subject to market risks. This is not investment
            advice or a recommendation. Inflation is an assumed rate; actual inflation varies and the inflation-adjusted values are estimates.
          </p>

        </div>
      </section>
    </>
  );
}