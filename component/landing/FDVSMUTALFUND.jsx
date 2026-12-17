'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  TrendingUp,
  ShieldCheck,
  IndianRupee,
  Percent,
  Calendar,
  Sparkles,
  Landmark,
  Layers,
  Droplets,
  Receipt,
  Wallet,
  Scale,
  ExternalLink,
  Check,
  Minus,
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/*
  Colour scheme for this section (extends the navy + gold brand palette):
    Deep Teal base ..... #03181F / #052630 / #073340
    Emerald (Mutual Fund) #34D3A1  -> pairs with the brand gold
    Gold (Fixed Deposit)  #E5B546  -> existing brand accent
    Mint tint .......... #A7F3D0 for soft highlights
*/

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(
    Math.round(value)
  );

const ADVANTAGES = [
  {
    icon: TrendingUp,
    title: 'Higher growth potential',
    text: 'Equity-oriented funds have historically had the potential to grow faster than FD interest over long periods, though returns are not guaranteed.',
  },
  {
    icon: ShieldCheck,
    title: 'A chance to beat inflation',
    text: 'FD interest can struggle to keep pace with rising prices. Market-linked funds aim for returns that may stay ahead of inflation over the long term.',
  },
  {
    icon: Wallet,
    title: 'Start small with SIPs',
    text: 'Invest from as little as ₹500 a month and build the habit gradually, instead of locking a large sum at once.',
  },
  {
    icon: Layers,
    title: 'Built-in diversification',
    text: 'A single fund spreads your money across many companies or instruments, reducing dependence on any one of them.',
  },
  {
    icon: Droplets,
    title: 'Flexible liquidity',
    text: 'Most open-ended funds can be redeemed on any business day, with no fixed lock-in or premature-withdrawal penalty like an FD.',
  },
  {
    icon: Receipt,
    title: 'Potentially tax-efficient',
    text: 'FD interest is taxed at your slab rate every year. Fund gains are taxed when you redeem, which may help with planning. Tax rules change, so check the latest.',
  },
];

const COMPARISON_ROWS = [
  { label: 'Returns', fd: 'Fixed at booking', mf: 'Market-linked, can vary' },
  { label: 'Risk', fd: 'Low', mf: 'Low to high, by fund type' },
  { label: 'Inflation-beating', fd: 'Often limited', mf: 'Greater potential over long terms' },
  { label: 'Liquidity', fd: 'Penalty on early exit', mf: 'Redeem on business days*' },
  { label: 'Minimum amount', fd: 'Usually ₹1,000+', mf: 'SIP from ₹500' },
  { label: 'Taxation', fd: 'Interest taxed yearly at slab', mf: 'Taxed on redemption' },
];

const ARTICLES = [
  {
    source: 'Scripbox',
    title: 'Mutual Fund vs Fixed Deposit',
    url: 'https://scripbox.com/mutual-fund/mutual-funds-vs-fixed-deposit',
  },
  {
    source: 'INDmoney',
    title: 'Mutual Funds vs Fixed Deposits: Which is a better investment?',
    url: 'https://www.indmoney.com/articles/personal-finance/mutual-funds-vs-fixed-deposits-which-is-a-better-investment',
  },
  {
    source: 'Choice India',
    title: 'FD vs Mutual Fund: key differences explained',
    url: 'https://choiceindia.com/blog/fd-vs-mutual-fund',
  },
  {
    source: 'Tata AIA',
    title: 'Fixed Deposit vs Mutual Funds',
    url: 'https://www.tataaia.com/blogs/financial-planning/fixed-deposit-vs-mutual-funds.html',
  },
];

// Slider/input config per investing mode
const MODES = {
  lumpsum: {
    label: 'Lumpsum',
    amountLabel: 'One-time investment',
    min: 10000,
    max: 10000000,
    step: 10000,
    initial: 100000,
    minText: '₹10,000',
    maxText: '₹1,00,00,000',
  },
  sip: {
    label: 'Monthly SIP',
    amountLabel: 'Monthly investment',
    min: 500,
    max: 200000,
    step: 500,
    initial: 10000,
    minText: '₹500',
    maxText: '₹2,00,000',
  },
};

const sliderFill = (value, min, max) => ((value - min) / (max - min)) * 100;
const trackBg = (pct) =>
  `linear-gradient(to right, #34D3A1 0%, #34D3A1 ${pct}%, rgba(255,255,255,0.12) ${pct}%, rgba(255,255,255,0.12) 100%)`;

export default function FdVsMutualFundSection() {
  const sectionRef = useRef(null);
  const mfPathRef = useRef(null);

  const [mode, setMode] = useState('lumpsum');
  const [amount, setAmount] = useState(MODES.lumpsum.initial);
  const [fdRate, setFdRate] = useState(7);
  const [mfRate, setMfRate] = useState(12);
  const [years, setYears] = useState(10);
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const cfg = MODES[mode];

  const switchMode = (next) => {
    if (next === mode) return;
    setMode(next);
    setAmount(MODES[next].initial);
    setHoveredPoint(null);
  };

  // ================= CALCULATION =================
  const { yearlyData, monthlyData, invested, fdValue, mfValue, difference } = useMemo(() => {
    const P = Number(amount) || 0;
    const t = Number(years) || 1;
    const fdAnnual = (Number(fdRate) || 0) / 100;
    const mfAnnual = (Number(mfRate) || 0) / 100;

    // FD: interest compounded quarterly (standard bank FD / RD practice)
    const fdQuarterly = fdAnnual / 4;
    const fdMonthly = Math.pow(1 + fdQuarterly, 1 / 3) - 1;
    // Mutual fund: monthly compounding of the assumed annual return
    const mfMonthly = mfAnnual / 12;

    // Compounded value after m months
    const valueAtMonth = (m) => {
      if (mode === 'lumpsum') {
        return {
          invested: P,
          fd: P * Math.pow(1 + fdQuarterly, (4 * m) / 12),
          mf: P * Math.pow(1 + mfAnnual, m / 12),
        };
      }
      const annuityDue = (rate) =>
        m === 0
          ? 0
          : rate === 0
          ? P * m
          : P * ((Math.pow(1 + rate, m) - 1) / rate) * (1 + rate);
      return { invested: P * m, fd: annuityDue(fdMonthly), mf: annuityDue(mfMonthly) };
    };

    const points = [];
    for (let y = 0; y <= t; y++) {
      points.push({ year: y, ...valueAtMonth(y * 12) });
    }
    // Month-by-month values so the chart follows the true compounding curves
    const monthly = [];
    for (let m = 0; m <= t * 12; m++) {
      monthly.push({ month: m, ...valueAtMonth(m) });
    }
    const end = points[points.length - 1];

    return {
      yearlyData: points,
      monthlyData: monthly,
      invested: end.invested,
      fdValue: end.fd,
      mfValue: end.mf,
      difference: end.mf - end.fd,
    };
  }, [amount, fdRate, mfRate, years, mode]);

  // ================= SVG CHART =================
  const svgWidth = 580;
  const svgHeight = 200;
  const padLeft = 14;
  const padRight = 14;
  const padTop = 22;
  const padBottom = 26;
  const chartW = svgWidth - padLeft - padRight;
  const chartH = svgHeight - padTop - padBottom;

  const { mfLine, mfArea, fdLine, investedLine, chartPoints } = useMemo(() => {
    const maxVal = Math.max(...monthlyData.map((d) => Math.max(d.mf, d.fd, d.invested)), 1);
    const totalMonths = Math.max(monthlyData.length - 1, 1);
    const baseY = padTop + chartH;
    const xAt = (m) => padLeft + (m / totalMonths) * chartW;
    const yAt = (v) => baseY - (v / maxVal) * chartH;

    // Straight segments through every month: exact compound values, no curve fitting
    const buildPath = (key) =>
      monthlyData
        .map((d, i) => `${i === 0 ? 'M' : 'L'} ${xAt(d.month).toFixed(1)} ${yAt(d[key]).toFixed(1)}`)
        .join(' ');

    const pts = yearlyData.map((d) => ({
      ...d,
      x: xAt(d.year * 12),
      yMf: yAt(d.mf),
      yFd: yAt(d.fd),
      yInvested: yAt(d.invested),
    }));

    const mf = buildPath('mf');
    return {
      mfLine: mf,
      mfArea: `${mf} L ${xAt(totalMonths).toFixed(1)} ${baseY} L ${xAt(0).toFixed(1)} ${baseY} Z`,
      fdLine: buildPath('fd'),
      investedLine: buildPath('invested'),
      chartPoints: pts,
    };
  }, [monthlyData, yearlyData, chartW, chartH]);

  // ================= GSAP ENTRANCE =================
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

      tl.fromTo('.gsap-fdmf-eyebrow', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
        .fromTo('.gsap-fdmf-title', { y: 35, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.4')
        .fromTo('.gsap-fdmf-desc', { y: 25, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.5')
        .fromTo(
          '.gsap-fdmf-adv',
          { y: 40, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.09, duration: 0.7 },
          '-=0.4'
        );

      gsap.fromTo(
        '.gsap-fdmf-table',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.gsap-fdmf-table', start: 'top 85%' },
        }
      );
      gsap.fromTo(
        '.gsap-fdmf-row',
        { x: -24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.gsap-fdmf-table', start: 'top 82%' },
        }
      );

      gsap.fromTo(
        '.gsap-fdmf-card-left',
        { x: -35, y: 20, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.gsap-fdmf-calc', start: 'top 82%' },
        }
      );
      gsap.fromTo(
        '.gsap-fdmf-card-right',
        { x: 35, y: 20, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.gsap-fdmf-calc', start: 'top 82%' },
        }
      );
      gsap.fromTo(
        '.gsap-fdmf-control',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.gsap-fdmf-calc', start: 'top 78%' },
        }
      );
      gsap.fromTo(
        '.gsap-fdmf-stat',
        { y: 20, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.gsap-fdmf-calc', start: 'top 75%' },
        }
      );

      if (mfPathRef.current) {
        const length = mfPathRef.current.getTotalLength?.() || 800;
        gsap.fromTo(
          mfPathRef.current,
          { strokeDasharray: length, strokeDashoffset: length },
          {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.gsap-fdmf-calc', start: 'top 70%' },
          }
        );
      }

      gsap.fromTo(
        '.gsap-fdmf-article',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.gsap-fdmf-articles', start: 'top 88%' },
        }
      );
      gsap.fromTo(
        '.gsap-fdmf-disclaimer',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: { trigger: '.gsap-fdmf-disclaimer', start: 'top 95%' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const amountPct = sliderFill(amount, cfg.min, cfg.max);
  const fdPct = sliderFill(fdRate, 1, 12);
  const mfPct = sliderFill(mfRate, 1, 30);
  const yrPct = sliderFill(years, 1, 40);

  const mfWins = difference >= 0;

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');
          .font-serif-Heading { font-family: 'Playfair Display', Georgia, serif; }
          .font-sans-Body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }

          .fdmf-range {
            -webkit-appearance: none;
            appearance: none;
            width: 100%;
            height: 7px;
            border-radius: 999px;
            outline: none;
            cursor: pointer;
            transition: box-shadow 0.2s ease;
          }
          .fdmf-range:focus { box-shadow: 0 0 0 2px rgba(52, 211, 161, 0.35); }
          .fdmf-range::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #34D3A1;
            border: 3px solid #04202A;
            box-shadow: 0 0 14px rgba(52, 211, 161, 0.7);
            cursor: pointer;
            transition: transform 0.15s ease, background-color 0.15s ease;
          }
          .fdmf-range::-webkit-slider-thumb:hover { transform: scale(1.15); background: #5CE6BA; }
          .fdmf-range::-moz-range-thumb {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #34D3A1;
            border: 3px solid #04202A;
            box-shadow: 0 0 14px rgba(52, 211, 161, 0.7);
            cursor: pointer;
            transition: transform 0.15s ease;
          }
        `,
        }}
      />

      <section
        ref={sectionRef}
        className="font-sans-Body relative w-full bg-[#03181F] text-white py-20 sm:py-28 px-6 sm:px-12 md:px-16 overflow-hidden select-none sm:select-auto"
      >
        {/* Deep-teal luxury background with emerald + gold glows */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 15% 18%, rgba(52, 211, 161, 0.16) 0%, rgba(7, 51, 64, 0.2) 38%, transparent 66%),
              radial-gradient(circle at 88% 70%, rgba(229, 181, 70, 0.10) 0%, transparent 48%),
              linear-gradient(135deg, #02110F 0%, #052630 52%, #031A22 100%)
            `,
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '52px 52px',
          }}
        />
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#34D3A1]/30 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-700/40 to-transparent" />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          {/* ================= HEADER ================= */}
          <div className="max-w-2xl mb-12 sm:mb-14">
            <div className="gsap-fdmf-eyebrow flex items-center gap-3.5 mb-4">
              <span className="h-[1.5px] w-8 bg-[#34D3A1] inline-block" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#34D3A1]">
                SMARTER SAVING
              </span>
            </div>

            <h2 className="gsap-fdmf-title font-serif-Heading text-[34px] sm:text-[48px] md:text-[54px] font-bold text-white leading-[1.1] tracking-tight mb-4">
              Fixed Deposit vs{' '}
              <span className="text-[#34D3A1]">Mutual Fund</span>
            </h2>

            <p className="gsap-fdmf-desc text-sm sm:text-[15.5px] text-slate-300/90 leading-[1.75] font-normal">
              Both have a place in a plan. See where mutual funds may offer an
              edge over fixed deposits, then compare the two with your own
              numbers.
            </p>
          </div>

          {/* ================= ADVANTAGES ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-14 sm:mb-16">
            {ADVANTAGES.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="gsap-fdmf-adv group rounded-[14px] border border-white/10 bg-[#073340]/55 backdrop-blur-xl p-5 sm:p-6 transition-all duration-300 hover:border-[#34D3A1]/45 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(52,211,161,0.12)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#04202A] border border-[#34D3A1]/50 mb-4">
                  <Icon className="w-5 h-5 text-[#34D3A1]" strokeWidth={1.8} />
                </div>
                <h3 className="font-serif-Heading text-[19px] sm:text-[20px] font-bold text-white mb-2 leading-snug">
                  {title}
                </h3>
                <p className="text-[13.5px] sm:text-sm leading-[1.7] text-slate-300/90">
                  {text}
                </p>
              </div>
            ))}
          </div>

          {/* ================= COMPARISON TABLE ================= */}
          <div className="gsap-fdmf-table rounded-[16px] border border-white/10 bg-[#073340]/45 backdrop-blur-xl overflow-hidden mb-14 sm:mb-16 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <div className="grid grid-cols-[1fr_1fr_1fr] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em]">
              <div className="px-3 sm:px-6 py-3.5 text-slate-400">At a glance</div>
              <div className="px-3 sm:px-6 py-3.5 text-[#E5B546] bg-[#E5B546]/[0.06] flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5 hidden sm:block" />
                Fixed Deposit
              </div>
              <div className="px-3 sm:px-6 py-3.5 text-[#34D3A1] bg-[#34D3A1]/[0.08] flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 hidden sm:block" />
                Mutual Fund
              </div>
            </div>
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.label}
                className="gsap-fdmf-row grid grid-cols-[1fr_1fr_1fr] border-t border-white/[0.07] text-[12.5px] sm:text-[14px]"
              >
                <div className="px-3 sm:px-6 py-3.5 font-medium text-slate-100">
                  {row.label}
                </div>
                <div className="px-3 sm:px-6 py-3.5 text-slate-300 bg-[#E5B546]/[0.03] flex items-start gap-1.5">
                  <Minus className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#E5B546]/70 hidden sm:block" />
                  <span>{row.fd}</span>
                </div>
                <div className="px-3 sm:px-6 py-3.5 text-slate-100 bg-[#34D3A1]/[0.05] flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#34D3A1] hidden sm:block" />
                  <span>{row.mf}</span>
                </div>
              </div>
            ))}
          </div>

          {/* ================= CALCULATOR ================= */}
          <div className="mb-6">
            <h3 className="font-serif-Heading text-[26px] sm:text-[34px] font-bold text-white mb-2 flex items-center gap-3">
              <Scale className="w-6 h-6 sm:w-7 sm:h-7 text-[#34D3A1]" strokeWidth={1.8} />
              FD vs Mutual Fund Calculator
            </h3>
            <p className="text-sm sm:text-[15px] text-slate-300/90 leading-[1.7] max-w-2xl">
              Enter an assumed FD rate and an assumed mutual fund return to see
              how the same money could grow in each.
            </p>
          </div>

          <div className="gsap-fdmf-calc grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* LEFT: Inputs */}
            <div className="gsap-fdmf-card-left lg:col-span-5 rounded-[16px] border border-white/10 bg-[#052630]/80 backdrop-blur-xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)] relative overflow-hidden">
              <div
                className="pointer-events-none absolute -top-24 -left-24 h-48 w-48 rounded-full opacity-20 blur-2xl"
                style={{ background: 'radial-gradient(circle, #34D3A1, transparent)' }}
              />

              <div className="space-y-8 relative z-10">
                {/* Mode toggle */}
                <div className="gsap-fdmf-control grid grid-cols-2 gap-1 p-1 rounded-[10px] bg-[#03141A]/90 border border-white/10">
                  {Object.entries(MODES).map(([key, m]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => switchMode(key)}
                      className={`rounded-[8px] py-2 text-[13px] font-semibold transition-all duration-200 ${
                        mode === key
                          ? 'bg-[#34D3A1] text-[#03181F] shadow-[0_4px_14px_rgba(52,211,161,0.35)]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {/* Amount */}
                <div className="gsap-fdmf-control">
                  <div className="flex items-center justify-between gap-4 mb-3.5">
                    <label className="text-[14px] sm:text-[15px] font-medium text-slate-100 flex items-center gap-2">
                      <IndianRupee className="w-4 h-4 text-[#34D3A1]" />
                      {cfg.amountLabel}
                    </label>
                    <div className="relative flex items-center rounded-[8px] border border-slate-600/60 bg-[#03141A]/90 px-3.5 py-2 focus-within:border-[#34D3A1] transition-colors">
                      <span className="text-xs font-semibold text-[#34D3A1] mr-1.5">₹</span>
                      <input
                        type="number"
                        min={cfg.min}
                        max={cfg.max}
                        step={cfg.step}
                        value={amount}
                        onChange={(e) =>
                          setAmount(Math.max(0, Math.min(cfg.max, Number(e.target.value))))
                        }
                        className="w-24 sm:w-28 bg-transparent text-right text-sm sm:text-[15px] font-bold text-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    min={cfg.min}
                    max={cfg.max}
                    step={cfg.step}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="fdmf-range"
                    style={{ background: trackBg(amountPct) }}
                  />
                  <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-2">
                    <span>{cfg.minText}</span>
                    <span>{cfg.maxText}</span>
                  </div>
                </div>

                {/* FD rate */}
                <div className="gsap-fdmf-control">
                  <div className="flex items-center justify-between gap-4 mb-3.5">
                    <label className="text-[14px] sm:text-[15px] font-medium text-slate-100 flex items-center gap-2">
                      <Landmark className="w-4 h-4 text-[#E5B546]" />
                      FD interest rate
                    </label>
                    <div className="relative flex items-center rounded-[8px] border border-slate-600/60 bg-[#03141A]/90 px-3.5 py-2 focus-within:border-[#34D3A1] transition-colors">
                      <input
                        type="number"
                        min={1}
                        max={12}
                        step={0.1}
                        value={fdRate}
                        onChange={(e) =>
                          setFdRate(Math.max(1, Math.min(12, Number(e.target.value))))
                        }
                        className="w-20 sm:w-24 bg-transparent text-right text-sm sm:text-[15px] font-bold text-white focus:outline-none"
                      />
                      <span className="text-xs font-semibold text-[#E5B546] ml-1">%</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={12}
                    step={0.1}
                    value={fdRate}
                    onChange={(e) => setFdRate(Number(e.target.value))}
                    className="fdmf-range"
                    style={{ background: trackBg(fdPct) }}
                  />
                  <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-2">
                    <span>1%</span>
                    <span>12%</span>
                  </div>
                </div>

                {/* MF return */}
                <div className="gsap-fdmf-control">
                  <div className="flex items-center justify-between gap-4 mb-3.5">
                    <label className="text-[14px] sm:text-[15px] font-medium text-slate-100 flex items-center gap-2">
                      <Percent className="w-4 h-4 text-[#34D3A1]" />
                      Mutual fund return
                    </label>
                    <div className="relative flex items-center rounded-[8px] border border-slate-600/60 bg-[#03141A]/90 px-3.5 py-2 focus-within:border-[#34D3A1] transition-colors">
                      <input
                        type="number"
                        min={1}
                        max={30}
                        step={0.5}
                        value={mfRate}
                        onChange={(e) =>
                          setMfRate(Math.max(1, Math.min(30, Number(e.target.value))))
                        }
                        className="w-20 sm:w-24 bg-transparent text-right text-sm sm:text-[15px] font-bold text-white focus:outline-none"
                      />
                      <span className="text-xs font-semibold text-[#34D3A1] ml-1">%</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    step={0.5}
                    value={mfRate}
                    onChange={(e) => setMfRate(Number(e.target.value))}
                    className="fdmf-range"
                    style={{ background: trackBg(mfPct) }}
                  />
                  <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-2">
                    <span>1%</span>
                    <span>30%</span>
                  </div>
                </div>

                {/* Period */}
                <div className="gsap-fdmf-control">
                  <div className="flex items-center justify-between gap-4 mb-3.5">
                    <label className="text-[14px] sm:text-[15px] font-medium text-slate-100 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#34D3A1]" />
                      Investment period
                    </label>
                    <div className="relative flex items-center rounded-[8px] border border-slate-600/60 bg-[#03141A]/90 px-3.5 py-2 focus-within:border-[#34D3A1] transition-colors">
                      <input
                        type="number"
                        min={1}
                        max={40}
                        step={1}
                        value={years}
                        onChange={(e) =>
                          setYears(Math.max(1, Math.min(40, Number(e.target.value))))
                        }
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
                    className="fdmf-range"
                    style={{ background: trackBg(yrPct) }}
                  />
                  <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-2">
                    <span>1 year</span>
                    <span>40 years</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Results + chart */}
            <div className="gsap-fdmf-card-right lg:col-span-7 rounded-[16px] border border-white/10 bg-[#052630]/80 backdrop-blur-xl p-6 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.35)] flex flex-col justify-between relative overflow-hidden">
              <div
                className="pointer-events-none absolute -top-28 -right-28 h-64 w-64 rounded-full opacity-20 blur-3xl"
                style={{ background: 'radial-gradient(circle, #34D3A1, transparent)' }}
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs sm:text-[13px] font-medium text-slate-300">
                    Mutual fund estimated value
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#34D3A1]/15 border border-[#34D3A1]/35 px-3 py-1 text-[11px] font-semibold text-[#34D3A1]">
                    <TrendingUp className="w-3 h-3" />
                    {years} {years === 1 ? 'Year' : 'Years'} · {cfg.label}
                  </span>
                </div>

                <div className="gsap-fdmf-stat font-serif-Heading text-[38px] sm:text-[48px] font-bold text-[#34D3A1] tracking-tight leading-tight mb-6">
                  ₹{formatINR(mfValue)}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div className="gsap-fdmf-stat rounded-[10px] border border-[#E5B546]/25 bg-[#073340]/70 p-4 transition-colors hover:border-[#E5B546]/45">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-300/90">FD maturity value</span>
                      <span className="h-2 w-2 rounded-full bg-[#E5B546]" />
                    </div>
                    <div className="text-lg sm:text-[20px] font-bold text-[#E5B546]">
                      ₹{formatINR(fdValue)}
                    </div>
                  </div>
                  <div className="gsap-fdmf-stat rounded-[10px] border border-white/10 bg-[#073340]/70 p-4 transition-colors hover:border-white/20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-300/90">Total amount invested</span>
                      <span className="h-2 w-2 rounded-full bg-slate-300" />
                    </div>
                    <div className="text-lg sm:text-[20px] font-bold text-white">
                      ₹{formatINR(invested)}
                    </div>
                  </div>
                </div>

                <div
                  className={`gsap-fdmf-stat rounded-[10px] border p-4 mb-6 flex items-center justify-between gap-3 ${
                    mfWins
                      ? 'border-[#34D3A1]/35 bg-[#34D3A1]/[0.08]'
                      : 'border-[#E5B546]/35 bg-[#E5B546]/[0.08]'
                  }`}
                >
                  <span className="text-xs sm:text-[13px] text-slate-200 leading-snug">
                    {mfWins
                      ? 'Mutual fund could be ahead by'
                      : 'FD could be ahead by'}
                  </span>
                  <span
                    className={`text-lg sm:text-[22px] font-bold whitespace-nowrap ${
                      mfWins ? 'text-[#34D3A1]' : 'text-[#E5B546]'
                    }`}
                  >
                    ₹{formatINR(Math.abs(difference))}
                  </span>
                </div>
              </div>

              <div className="relative z-10 mt-auto pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px]">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <span className="h-2 w-2 rounded-full bg-[#34D3A1]" />
                      Mutual Fund
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <span className="h-0.5 w-3 bg-[#E5B546] inline-block" />
                      Fixed Deposit
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="h-0.5 w-3 bg-slate-300/70 inline-block" />
                      Amount invested
                    </span>
                  </div>

                  {hoveredPoint ? (
                    <div className="text-[11px] font-medium text-[#34D3A1] bg-[#03141A]/90 border border-[#34D3A1]/30 px-2.5 py-0.5 rounded-md">
                      Year {hoveredPoint.year}: ₹{formatINR(hoveredPoint.mf)}{' '}
                      <span className="text-[#E5B546]">
                        (FD: ₹{formatINR(hoveredPoint.fd)}
                        <span className="text-slate-400"> · Invested: ₹{formatINR(hoveredPoint.invested)}</span>)
                      </span>
                    </div>
                  ) : (
                    <span className="text-slate-400 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#34D3A1]" />
                      Hover chart to compare each year
                    </span>
                  )}
                </div>

                <div
                  className="relative w-full overflow-hidden rounded-[12px] bg-[#03141A]/70 border border-white/[0.07] p-2 sm:p-3"
                  onMouseLeave={() => setHoveredPoint(null)}
                >
                  <svg
                    viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                    className="w-full h-[165px] sm:h-[185px] overflow-visible"
                  >
                    <defs>
                      <linearGradient id="fdmfEmeraldArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34D3A1" stopOpacity="0.42" />
                        <stop offset="55%" stopColor="#34D3A1" stopOpacity="0.12" />
                        <stop offset="100%" stopColor="#34D3A1" stopOpacity="0" />
                      </linearGradient>
                      <filter id="fdmfGlow" x="-10%" y="-20%" width="120%" height="140%">
                        <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#34D3A1" floodOpacity="0.45" />
                      </filter>
                    </defs>

                    {[0.2, 0.5, 0.8].map((ratio, idx) => (
                      <line
                        key={idx}
                        x1={padLeft}
                        y1={padTop + chartH * ratio}
                        x2={svgWidth - padRight}
                        y2={padTop + chartH * ratio}
                        stroke="rgba(255,255,255,0.06)"
                        strokeDasharray="4 4"
                        strokeWidth="1"
                      />
                    ))}
                    <line
                      x1={padLeft}
                      y1={padTop + chartH}
                      x2={svgWidth - padRight}
                      y2={padTop + chartH}
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="1"
                    />

                    <path d={mfArea} fill="url(#fdmfEmeraldArea)" />
                    {/* Invested principal: the gap above it is compound growth */}
                    <path
                      d={investedLine}
                      fill="none"
                      stroke="rgba(203, 213, 225, 0.55)"
                      strokeWidth="1.4"
                      strokeDasharray="2 3"
                    />
                    <path
                      d={fdLine}
                      fill="none"
                      stroke="#E5B546"
                      strokeWidth="2.2"
                      strokeDasharray="5 4"
                      strokeLinecap="round"
                    />
                    <path
                      ref={mfPathRef}
                      d={mfLine}
                      fill="none"
                      stroke="#34D3A1"
                      strokeWidth="3"
                      strokeLinecap="round"
                      filter="url(#fdmfGlow)"
                    />

                    {chartPoints.length > 0 && (
                      <g>
                        <circle
                          cx={chartPoints[chartPoints.length - 1].x}
                          cy={chartPoints[chartPoints.length - 1].yMf}
                          r="6"
                          fill="#34D3A1"
                          fillOpacity="0.28"
                        />
                        <circle
                          cx={chartPoints[chartPoints.length - 1].x}
                          cy={chartPoints[chartPoints.length - 1].yMf}
                          r="3.5"
                          fill="#34D3A1"
                          stroke="#03141A"
                          strokeWidth="1.5"
                        />
                      </g>
                    )}

                    {hoveredPoint && (
                      <g>
                        <line
                          x1={hoveredPoint.x}
                          y1={padTop}
                          x2={hoveredPoint.x}
                          y2={padTop + chartH}
                          stroke="#34D3A1"
                          strokeOpacity="0.5"
                          strokeWidth="1"
                          strokeDasharray="3 3"
                        />
                        <circle cx={hoveredPoint.x} cy={hoveredPoint.yInvested} r="3.5" fill="#CBD5E1" stroke="#03141A" strokeWidth="1.5" />
                        <circle cx={hoveredPoint.x} cy={hoveredPoint.yFd} r="4" fill="#E5B546" stroke="#03141A" strokeWidth="1.5" />
                        <circle cx={hoveredPoint.x} cy={hoveredPoint.yMf} r="5.5" fill="#34D3A1" stroke="#03141A" strokeWidth="2" />
                      </g>
                    )}

                    <text x={padLeft} y={svgHeight - 6} fill="rgba(148, 163, 184, 0.75)" fontSize="10">
                      Year 0
                    </text>
                    <text x={svgWidth / 2} y={svgHeight - 6} textAnchor="middle" fill="rgba(148, 163, 184, 0.75)" fontSize="10">
                      Year {Math.round(years / 2)}
                    </text>
                    <text x={svgWidth - padRight} y={svgHeight - 6} textAnchor="end" fill="rgba(52, 211, 161, 0.95)" fontSize="10" fontWeight="600">
                      Year {years}
                    </text>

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

                <p className="text-[11.5px] text-slate-400/90 mt-2.5">
                  FD compounded quarterly · Mutual fund compounded at the assumed return · Dotted line is the amount invested · Illustration only
                </p>
              </div>
            </div>
          </div>

          {/* ================= ARTICLES ================= */}
          <div className="gsap-fdmf-articles mt-14 sm:mt-16">
            <h3 className="font-serif-Heading text-[24px] sm:text-[30px] font-bold text-white mb-5">
              Keep reading
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ARTICLES.map((a) => (
                <a
                  key={a.url}
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gsap-fdmf-article group flex items-start justify-between gap-4 rounded-[12px] border border-white/10 bg-[#073340]/45 p-4 sm:p-5 transition-all duration-300 hover:border-[#34D3A1]/50 hover:bg-[#073340]/80"
                >
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#34D3A1]">
                      {a.source}
                    </span>
                    <p className="mt-1.5 text-[14px] sm:text-[15px] font-medium text-slate-100 leading-snug">
                      {a.title}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 mt-1 shrink-0 text-slate-400 transition-colors group-hover:text-[#34D3A1]" />
                </a>
              ))}
            </div>
          </div>

          <p className="gsap-fdmf-disclaimer text-[11.5px] sm:text-xs text-slate-400/85 leading-relaxed mt-8 max-w-5xl">
            Disclaimer : This comparison uses the rates you enter and is for illustration
            only. FD returns are fixed at booking, while mutual fund returns are
            market-linked, can be lower than FDs and may result in loss of
            capital. Mutual fund investments are subject to market risks; read
            all scheme-related documents carefully. *Some funds have exit loads
            or lock-ins. Taxes are not included. External articles are from
            third parties and are shared for information, not as advice or a
            recommendation.
          </p>
        </div>
      </section>
    </>
  );
}
