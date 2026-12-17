'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, IndianRupee, Percent, Calendar, Sparkles, Flame } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Helper to format numbers in Indian Rupee system (e.g., 3,10,585)
const formatINR = (value) => {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
};

export default function LumpsumCalculatorSection() {
  const sectionRef = useRef(null);
  const chartPathRef = useRef(null);

  // Default values matching the screenshot state (₹1,00,000, 12%, 10 years -> ₹3,10,585)
  const [oneTimeInvestment, setOneTimeInvestment] = useState(100000);
  const [annualReturn, setAnnualReturn] = useState(12);
  const [years, setYears] = useState(10);
  const [inflation, setInflation] = useState(6);
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // ================= LUMPSUM CALCULATION & GRAPH DATA =================
  const { initialInvestment, estimatedGains, futureValue, yearlyData, idleRealValue, investedRealValue } = useMemo(() => {
    const P = Number(oneTimeInvestment) || 0;
    const r = (Number(annualReturn) || 0) / 100;
    const t = Number(years) || 1;
    const infl = (Number(inflation) || 0) / 100;

    // Annual compounding formula: A = P * (1 + r)^t
    const fv = P * Math.pow(1 + r, t);
    const gains = Math.max(0, fv - P);

    // Generate year-by-year points for the exponential compounding curve
    const points = [];
    for (let y = 0; y <= t; y++) {
      const yFv = P * Math.pow(1 + r, y);
      points.push({
        year: y,
        invested: P,
        total: yFv,
        gains: Math.max(0, yFv - P),
        // Purchasing power of the same amount if it is NOT invested
        idle: P / Math.pow(1 + infl, y),
      });
    }

    return {
      initialInvestment: P,
      estimatedGains: gains,
      futureValue: fv,
      yearlyData: points,
      idleRealValue: P / Math.pow(1 + infl, t),
      investedRealValue: fv / Math.pow(1 + infl, t),
    };
  }, [oneTimeInvestment, annualReturn, years, inflation]);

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
    investedLinePath,
    investedAreaPath,
    chartPoints,
  } = useMemo(() => {
    const P = Number(oneTimeInvestment) || 0;
    const r = (Number(annualReturn) || 0) / 100;
    const infl = (Number(inflation) || 0) / 100;
    const totalMonths = Math.max((yearlyData.length - 1) * 12, 1);
    const maxVal = Math.max(futureValue, P, 1);
    const baselineY = padTop + chartH;
    const xAt = (m) => padLeft + (m / totalMonths) * chartW;
    const yAt = (v) => baselineY - (v / maxVal) * chartH;

    // Sample every month (fractional years) so the gold line traces the
    // exact compound curve P * (1 + r)^t rather than a curve-fit between years.
    const buildPath = (fn) => {
      let d = '';
      for (let m = 0; m <= totalMonths; m++) {
        d += `${m === 0 ? 'M' : ' L'} ${xAt(m).toFixed(1)} ${yAt(fn(m / 12)).toFixed(1)}`;
      }
      return d;
    };
    const closeArea = (line) =>
      `${line} L ${xAt(totalMonths).toFixed(1)} ${baselineY} L ${xAt(0).toFixed(1)} ${baselineY} Z`;

    const tLine = buildPath((t) => P * Math.pow(1 + r, t));
    // Blue line: purchasing power of the money if it is NOT invested
    const iLine = buildPath((t) => P / Math.pow(1 + infl, t));
    const pLine = `M ${xAt(0).toFixed(1)} ${yAt(P).toFixed(1)} L ${xAt(totalMonths).toFixed(1)} ${yAt(P).toFixed(1)}`;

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
      investedLinePath: iLine,
      investedAreaPath: closeArea(iLine),
      chartPoints: pts,
    };
  }, [yearlyData, futureValue, oneTimeInvestment, annualReturn, inflation, chartW, chartH]);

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
        '.gsap-lump-eyebrow',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
        .fromTo(
          '.gsap-lump-title',
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.4'
        )
        .fromTo(
          '.gsap-lump-desc',
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1 },
          '-=0.5'
        )
        .fromTo(
          '.gsap-lump-card-left',
          { x: -35, y: 20, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.9 },
          '-=0.4'
        )
        .fromTo(
          '.gsap-lump-card-right',
          { x: 35, y: 20, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.9 },
          '-=0.75'
        )
        .fromTo(
          '.gsap-lump-control',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.12, duration: 0.65 },
          '-=0.6'
        )
        .fromTo(
          '.gsap-lump-stat',
          { y: 20, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.65 },
          '-=0.65'
        )
        .fromTo(
          '.gsap-lump-disclaimer',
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

  // Slider fill percentages (₹1,000 to ₹1,00,00,000)
  const invPercent = ((oneTimeInvestment - 1000) / (10000000 - 1000)) * 100;
  const retPercent = ((annualReturn - 1) / (30 - 1)) * 100;
  const yrPercent = ((years - 1) / (40 - 1)) * 100;
  const inflPercent = (inflation / 15) * 100;

  // Ratio for the visual split bar
  const investedShare =
    futureValue > 0 ? Math.round((initialInvestment / futureValue) * 100) : 100;
  const gainsShare = Math.max(0, 100 - investedShare);
  const wealthMultiplier =
    initialInvestment > 0 ? (futureValue / initialInvestment).toFixed(2) : '1.00';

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
          .lump-range-slider {
            -webkit-appearance: none;
            appearance: none;
            width: 100%;
            height: 7px;
            border-radius: 999px;
            outline: none;
            cursor: pointer;
            transition: box-shadow 0.2s ease;
          }
          .lump-range-slider:focus {
            box-shadow: 0 0 0 2px rgba(229, 181, 70, 0.35);
          }
          .lump-range-slider::-webkit-slider-thumb {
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
          .lump-range-slider::-webkit-slider-thumb:hover {
            transform: scale(1.15);
            background: #F4C85F;
          }
          .lump-range-slider::-moz-range-thumb {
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
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 18% 24%, rgba(28, 92, 148, 0.36) 0%, rgba(10, 35, 66, 0.18) 38%, transparent 68%),
              radial-gradient(circle at 82% 76%, rgba(229, 181, 70, 0.12) 0%, transparent 48%),
              radial-gradient(circle at 28% 72%, rgba(229, 181, 70, 0.07) 0%, transparent 45%),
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
            <div className="gsap-lump-eyebrow flex items-center gap-3.5 mb-4">
              <span className="h-[1.5px] w-8 bg-[#E5B546] inline-block" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#E5B546]">
                PLAN A ONE-TIME INVESTMENT
              </span>
            </div>

            <h2 className="gsap-lump-title font-serif-Heading text-[38px] sm:text-[50px] md:text-[56px] font-bold text-white leading-[1.1] tracking-tight mb-4">
              Lumpsum Calculator
            </h2>

            <p className="gsap-lump-desc text-sm sm:text-[15.5px] text-slate-300/90 leading-[1.75] font-normal">
              Estimate how a one-time investment could grow over a selected
              period at an assumed annual return. This is an illustration, not a
              promise of performance.
            </p>
          </div>

          {/* ================= CALCULATOR 2-COLUMN GRID ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            
            {/* LEFT CARD: Interactive Sliders & Inputs */}
            <div className="gsap-lump-card-left lg:col-span-5 rounded-[16px] border border-white/10 bg-[#081F3C]/75 backdrop-blur-xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)] flex flex-col justify-between relative overflow-hidden">
              <div
                className="pointer-events-none absolute -top-24 -left-24 h-48 w-48 rounded-full opacity-20 blur-2xl"
                style={{ background: 'radial-gradient(circle, #E5B546, transparent)' }}
              />

              <div className="space-y-8 my-auto relative z-10">
                
                {/* Control 1: One-time investment */}
                <div className="gsap-lump-control">
                  <div className="flex items-center justify-between gap-4 mb-3.5">
                    <label className="text-[14px] sm:text-[15px] font-medium text-slate-100 flex items-center gap-2">
                      <IndianRupee className="w-4 h-4 text-[#E5B546]" />
                      One-time investment
                    </label>
                    <div className="relative flex items-center rounded-[8px] border border-slate-600/60 bg-[#041226]/90 px-3.5 py-2 focus-within:border-[#E5B546] transition-colors">
                      <span className="text-xs font-semibold text-[#E5B546] mr-1.5">₹</span>
                      <input
                        type="number"
                        min={1000}
                        max={10000000}
                        step={1000}
                        value={oneTimeInvestment}
                        onChange={(e) => {
                          const val = Math.max(0, Math.min(10000000, Number(e.target.value)));
                          setOneTimeInvestment(val);
                        }}
                        className="w-24 sm:w-28 bg-transparent text-right text-sm sm:text-[15px] font-bold text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <input
                    type="range"
                    min={1000}
                    max={10000000}
                    step={1000}
                    value={oneTimeInvestment}
                    onChange={(e) => setOneTimeInvestment(Number(e.target.value))}
                    className="lump-range-slider"
                    style={{
                      background: `linear-gradient(to right, #E5B546 0%, #E5B546 ${invPercent}%, rgba(255,255,255,0.12) ${invPercent}%, rgba(255,255,255,0.12) 100%)`,
                    }}
                  />

                  <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-2">
                    <span>₹1,000</span>
                    <span>₹1,00,00,000</span>
                  </div>
                </div>

                {/* Control 2: Expected annual return */}
                <div className="gsap-lump-control">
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
                    className="lump-range-slider"
                    style={{
                      background: `linear-gradient(to right, #E5B546 0%, #E5B546 ${retPercent}%, rgba(255,255,255,0.12) ${retPercent}%, rgba(255,255,255,0.12) 100%)`,
                    }}
                  />

                  <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-2">
                    <span>1%</span>
                    <span>30%</span>
                  </div>
                </div>

                {/* Control 3: Investment period */}
                <div className="gsap-lump-control">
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
                    className="lump-range-slider"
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
                <div className="gsap-lump-control">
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
                    className="lump-range-slider"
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
            <div className="gsap-lump-card-right lg:col-span-7 rounded-[16px] border border-white/10 bg-[#081F3C]/75 backdrop-blur-xl p-6 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.35)] flex flex-col justify-between relative overflow-hidden">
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
                    {wealthMultiplier}x Growth in {years} {years === 1 ? 'Year' : 'Years'}
                  </span>
                </div>

                {/* Big Serif Future Value */}
                <div className="gsap-lump-stat font-serif-Heading text-[38px] sm:text-[48px] font-bold text-[#E5B546] tracking-tight leading-tight mb-6">
                  ₹{formatINR(futureValue)}
                </div>

                {/* Two Stat Sub-Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                  <div className="gsap-lump-stat rounded-[10px] border border-white/10 bg-[#0D2A4E]/70 p-4 transition-colors hover:border-white/20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-300/90">
                        Initial investment
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                    </div>
                    <div className="text-lg sm:text-[20px] font-bold text-white">
                      ₹{formatINR(initialInvestment)}
                    </div>
                  </div>

                  <div className="gsap-lump-stat rounded-[10px] border border-[#E5B546]/25 bg-[#0D2A4E]/70 p-4 transition-colors hover:border-[#E5B546]/45">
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
                  <div className="gsap-lump-stat rounded-[10px] border border-[#38BDF8]/25 bg-[#0D2A4E]/70 p-4 transition-colors hover:border-[#38BDF8]/45">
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

                  <div className="gsap-lump-stat rounded-[10px] border border-[#E5B546]/25 bg-[#0D2A4E]/70 p-4 transition-colors hover:border-[#E5B546]/45">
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

                {/* Visual Wealth Split Bar (Initial Principal vs Compounded Gains) */}
                <div className="mb-6">
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1.5">
                    <span>Initial Investment ({investedShare}%)</span>
                    <span className="text-[#E5B546] font-medium">
                      Estimated Gains ({gainsShare}%)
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
                      Compounded Value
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
                      Hover chart to inspect yearly compounding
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
                      <linearGradient id="lumpGoldAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E5B546" stopOpacity="0.45" />
                        <stop offset="55%" stopColor="#E5B546" stopOpacity="0.12" />
                        <stop offset="100%" stopColor="#E5B546" stopOpacity="0.0" />
                      </linearGradient>

                      <linearGradient id="lumpCyanAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.14" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.0" />
                      </linearGradient>

                      <filter id="lumpGoldGlow" x="-10%" y="-20%" width="120%" height="140%">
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

                    {/* Constant Initial Principal Area & Dashed Line */}
                    <path d={investedAreaPath} fill="url(#lumpCyanAreaGrad)" />
                    <path
                      d={investedLinePath}
                      fill="none"
                      stroke="#38BDF8"
                      strokeOpacity="0.65"
                      strokeWidth="1.8"
                      strokeDasharray="5 4"
                    />

                    {/* Flat principal line: the gap above it is compound growth */}
                    <path
                      d={principalLinePath}
                      fill="none"
                      stroke="rgba(203, 213, 225, 0.55)"
                      strokeWidth="1.4"
                      strokeDasharray="2 3"
                    />

                    {/* Compounded Total Value Area & Glowing Gold Curve */}
                    <path d={totalAreaPath} fill="url(#lumpGoldAreaGrad)" />
                    <path
                      ref={chartPathRef}
                      d={totalLinePath}
                      fill="none"
                      stroke="#E5B546"
                      strokeWidth="3"
                      strokeLinecap="round"
                      filter="url(#lumpGoldGlow)"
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

                    {/* X-Axis Start, Mid & End Labels */}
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
                  Gold curve compounds annually at {annualReturn}% p.a. — the gap above the dotted invested line is compound growth · Blue line shows the purchasing power of the same money if kept idle at {inflation}% inflation · Illustrative, not a guaranteed return
                </p>
              </div>
            </div>

          </div>

          {/* ================= BOTTOM DISCLAIMER ================= */}
          <p className="gsap-lump-disclaimer text-[11.5px] sm:text-xs text-slate-400/85 leading-relaxed mt-8 max-w-5xl">
            Disclaimer : The estimate uses annual compounding at the assumed rate. Actual
            investment returns can be volatile and may be lower or higher.
            Mutual fund investments are subject to market risks. This calculator
            is for educational illustration only and is not investment advice. Inflation is an assumed rate; actual inflation varies and the inflation-adjusted values are estimates.
          </p>

        </div>
      </section>
    </>
  );
}