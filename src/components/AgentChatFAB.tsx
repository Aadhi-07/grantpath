import React from 'react';
import { MessageSquareText, X, Sparkles } from 'lucide-react';

interface AgentChatFABProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const AgentChatFAB: React.FC<AgentChatFABProps> = ({ isOpen, onToggle }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* 1. Expandable Chat Window */}
      <div 
        className={`w-[380px] h-[520px] mb-4 bg-white/95 backdrop-blur-md rounded-2xl border border-stone-200 shadow-2xl flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right select-none ${
          isOpen ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-0 opacity-0 pointer-events-none absolute bottom-16 right-0'
        }`}
      >
        {/* Header */}
        <div className="p-4 border-b border-stone-200 bg-stone-50 flex flex-col gap-1 shrink-0 relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#0043CE]" />
              <h3 className="font-sans font-bold text-sm text-stone-900 flex items-center gap-1.5">
                GrantPath Agent
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </h3>
            </div>
            <button 
              onClick={onToggle}
              className="p-1 rounded-full text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <p className="font-sans text-[10px] text-stone-500 font-medium tracking-wide leading-normal">
            Profiler · Grant Finder · Eligibility Checker · Proposal Drafter
          </p>
        </div>

        {/* Chat Embed Area */}
        <div className="flex-1 bg-white relative flex flex-col">
          {/* Watson Orchestrate mount target */}
          <div id="root" className="w-full h-full flex flex-col relative pointer-events-auto select-text">
            {/* Fallback while loader initializes */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-stone-50/50 pointer-events-none transition-opacity duration-300">
              <div className="w-6 h-6 rounded-full border-2 border-stone-200 border-t-[#0043CE] animate-spin mb-3" />
              <p className="font-sans font-bold text-xs text-stone-800">Agent Interface Initializing...</p>
              <p className="font-sans text-[10px] text-stone-400 mt-1 max-w-[240px]">
                Setting up compliance checkers and proposal generators.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Floating Action Button */}
      <button
        onClick={onToggle}
        className={`flex items-center gap-2 px-4 py-3 bg-[#0043CE] hover:bg-[#0037ab] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-auto ${
          isOpen ? 'bg-stone-800 hover:bg-stone-900' : ''
        }`}
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <span className="font-sans font-semibold text-xs tracking-wide">
          {isOpen ? 'Minimize Agent' : 'Chat with Agent'}
        </span>
        <MessageSquareText className="w-4 h-4 ml-1" />
      </button>
    </div>
  );
};

export default AgentChatFAB;
