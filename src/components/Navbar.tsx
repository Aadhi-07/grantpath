import React, { useState } from 'react';
import Logo from './Logo';
import { ChevronDown, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="animate-fade-down relative z-20 flex items-center justify-between px-5 sm:px-8 lg:px-10 py-4 sm:py-5">
      {/* Logo Left */}
      <div className="flex items-center gap-2 text-gray-900 font-bold select-none cursor-pointer">
        <Logo className="w-5 h-5 sm:w-6 sm:h-6" />
        <span className="text-[16px] sm:text-[18px] tracking-tight font-sans">GrantPath AI</span>
      </div>

      {/* Desktop Nav Links Center */}
      <div className="hidden md:flex items-center gap-8">
        <a 
          href="#toolkit" 
          className="flex items-center gap-1 text-[13px] text-gray-700 hover:text-gray-900 transition-colors font-medium font-sans"
        >
          Toolkit
          <ChevronDown className="w-3.5 h-3.5" />
        </a>
        <a 
          href="#plans" 
          className="text-[13px] text-gray-700 hover:text-gray-900 transition-colors font-medium font-sans"
        >
          Plans
        </a>
        <a 
          href="#news" 
          className="text-[13px] text-gray-700 hover:text-gray-900 transition-colors font-medium font-sans"
        >
          News
        </a>
      </div>

      {/* CTA + Hamburger Right */}
      <div className="flex items-center gap-3">
        <button className="bg-gray-900 text-white text-[13px] font-medium px-4 sm:px-5 py-2 rounded-full hover:bg-gray-800 transition-colors font-sans">
          Try It Free
        </button>
        
        {/* Hamburger (md:hidden) */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-full text-gray-900 hover:bg-gray-900/10 active:scale-95 transition-all"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute left-4 right-4 top-full rounded-2xl bg-white/80 backdrop-blur-xl ring-1 ring-gray-200 px-5 py-3 animate-fade-up z-30 shadow-lg">
          <div className="flex flex-col">
            <a 
              href="#toolkit" 
              onClick={() => setIsOpen(false)}
              className="text-[15px] font-medium text-gray-700 hover:text-gray-900 py-3 border-b border-gray-200 flex justify-between items-center font-sans"
            >
              Toolkit
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </a>
            <a 
              href="#plans" 
              onClick={() => setIsOpen(false)}
              className="text-[15px] font-medium text-gray-700 hover:text-gray-900 py-3 border-b border-gray-200 font-sans"
            >
              Plans
            </a>
            <a 
              href="#news" 
              onClick={() => setIsOpen(false)}
              className="text-[15px] font-medium text-gray-700 hover:text-gray-900 py-3 font-sans"
            >
              News
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
