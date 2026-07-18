import React from 'react';
import Navbar from './Navbar';
import { ArrowUp } from 'lucide-react';
import { ScaledDashboard, DashboardMockup } from './DashboardMockup';

interface HeroProps {
  onStartProfile: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartProfile }) => {
  const bgImageUrl = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260611_133301_d5f2a94a-b22e-4e4a-a6b6-eacdddf1f5b0.png&w=1280&q=85";
  const grassImageUrl = "https://res.cloudinary.com/dy5er7kv5/image/upload/q_auto/f_auto/v1781191264/grass_eam204.png";

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartProfile();
  };

  return (
    <section 
      style={{ backgroundImage: `url(${bgImageUrl})` }} 
      className="relative min-h-[100svh] overflow-hidden bg-cover bg-center flex flex-col select-none"
    >
      {/* 1. Navbar */}
      <Navbar />

      {/* Flex spacer 1 */}
      <div className="flex-1 min-h-8 sm:min-h-12 lg:min-h-16 shrink-0" />

      {/* 2. Hero Content */}
      <div className="flex flex-col items-center text-center px-4 sm:px-6 relative z-10">
        {/* Headline */}
        <h1 className="text-gray-900 font-normal leading-[1.05] tracking-tight text-[40px] min-[400px]:text-[44px] sm:text-6xl lg:text-7xl xl:text-[80px] flex flex-col items-center">
          <span className="animate-fade-up">Find grants.</span>
          <span className="animate-fade-up" style={{ animationDelay: '100ms' }}>Effortlessly.</span>
        </h1>

        {/* Search Bar (form) */}
        <form 
          onSubmit={handleSearchSubmit}
          className="animate-fade-up mt-5 sm:mt-6 w-full max-w-xl px-2"
          style={{ animationDelay: '220ms' }}
        >
          <div className="flex items-center gap-3 rounded-full bg-white/60 backdrop-blur-md ring-1 ring-gray-200 pl-5 pr-1.5 py-1.5 shadow-sm hover:shadow-md transition-shadow">
            <input 
              type="text" 
              placeholder="Search active government grants..."
              className="flex-1 bg-transparent text-sm sm:text-base text-gray-900 placeholder-gray-500 outline-none py-2 font-sans"
            />
            <button 
              type="submit" 
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-900 text-white hover:scale-105 active:scale-95 transition-transform shrink-0 flex items-center justify-center"
            >
              <ArrowUp className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
          </div>
        </form>

        {/* Description */}
        <p 
          className="animate-fade-up mt-4 sm:mt-5 text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-md font-sans"
          style={{ animationDelay: '340ms' }}
        >
          Match your startup with Indian government funding schemes 
          <br />
          — and check eligibility automatically.
        </p>

        {/* CTA Buttons */}
        <div 
          className="animate-fade-up mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: '460ms' }}
        >
          <button 
            onClick={onStartProfile}
            className="bg-gray-900 text-white text-sm font-medium px-6 py-2.5 rounded-full hover:bg-gray-800 hover:shadow-lg transition-all font-sans active:scale-98"
          >
            Profile My Startup
          </button>
          <button 
            onClick={onStartProfile}
            className="text-gray-700 text-sm font-medium px-6 py-2.5 rounded-full ring-1 ring-gray-300 hover:bg-gray-100 transition-colors font-sans active:scale-98"
          >
            See How It Works
          </button>
        </div>
      </div>

      {/* Flex spacer 2 */}
      <div className="flex-1 min-h-10 sm:min-h-12 lg:min-h-16 shrink-0" />

      {/* 3. Dashboard Mockup */}
      <div 
        className="animate-hero-rise relative z-0 w-[92%] sm:w-[84%] lg:w-[72%] max-w-4xl mx-auto shrink-0 -mb-10 sm:-mb-20 lg:-mb-32 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)]"
        style={{ animationDelay: '620ms' }}
      >
        <ScaledDashboard>
          <DashboardMockup />
        </ScaledDashboard>
      </div>

      {/* 4. Grass Overlay */}
      <img 
        src={grassImageUrl} 
        alt="Grass footer landscape decoration" 
        className="pointer-events-none absolute bottom-0 left-0 z-10 w-full select-none"
      />
    </section>
  );
};

export default Hero;
