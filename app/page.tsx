import HeroSection from '@/component/landing/HeroSection';
import AboutSection from '@/component/landing/AboutSection';
import ServicesSection from '@/component/landing/ServicesSection';
import SipSection from '@/component/landing/SipCalculatorSection';
import LumpSumSection from '@/component/landing/LumpSumpCalculator';
import FdVsMutualFundSection from '@/component/landing/FDVSMUTALFUND';
import ProcessSection from '@/component/landing/ProcessSection';
import ContactSection from '@/component/landing/ContactSection';
import Footer from '@/component/Footer'

export default function Home() {
  return (
    <>
      <div id="home" className="scroll-mt-[84px]">
        <HeroSection />
      </div>

      <div id="about" className="scroll-mt-[84px]">
        <AboutSection />
      </div>

      <div id="services" className="scroll-mt-[84px]">
        <ServicesSection />
      </div>

      <div id="sip-calculator" className="scroll-mt-[84px]">
        <SipSection />
      </div>

      <div id="lumpsum-calculator" className="scroll-mt-[84px]">
        <LumpSumSection />
      </div>

      <div id="fd-vs-mutual-fund" className="scroll-mt-[84px]">
        <FdVsMutualFundSection />
      </div>

      <div id="our-approach" className="scroll-mt-[84px]">
        <ProcessSection />
      </div>

      <div id="contact" className="scroll-mt-[84px]">
        <ContactSection />
      </div>
      <Footer/>
    </>
  );
}