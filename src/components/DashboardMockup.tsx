import React, { useRef, useState, useEffect } from 'react';
import { 
  PanelLeft, ChevronLeft, ChevronRight, RotateCw, Share, Plus, Copy, Monitor, 
  Grid, Compass, Layers, ListTodo, Sparkles
} from 'lucide-react';
import Logo from './Logo';

// ---------------------------------------------------------
// ScaledDashboard: Observer Component to scale contents to parent
// ---------------------------------------------------------
export const ScaledDashboard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const handleResize = () => {
      const containerWidth = container.offsetWidth;
      const designWidth = 896; // Design width
      const nextScale = containerWidth / designWidth;
      setScale(nextScale);
      setHeight(inner.offsetHeight * nextScale);
    };

    // Calculate initial dimensions
    handleResize();

    const observer = new ResizeObserver(handleResize);
    observer.observe(container);
    observer.observe(inner);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full relative overflow-hidden" 
      style={{ height: height !== undefined ? `${height}px` : 'auto' }}
    >
      <div 
        ref={innerRef} 
        className="absolute left-0 top-0 select-none pointer-events-none"
        style={{ 
          width: '896px', 
          transform: `scale(${scale})`, 
          transformOrigin: 'top left',
        }}
      >
        {children}
      </div>
    </div>
  );
};

// ---------------------------------------------------------
// DashboardMockup: High-fidelity layout mockup for GrantPath AI
// ---------------------------------------------------------
export const DashboardMockup: React.FC = () => {
  return (
    <div className="rounded-t-2xl overflow-hidden bg-[#1a1a1c] shadow-[0_-20px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/10 text-left font-sans select-none">
      {/* 1. Title bar */}
      <div className="bg-[#242427] border-b border-white/5 px-4 py-2.5 flex items-center justify-between">
        {/* Left: traffic lights & control buttons */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-2 text-white/40">
            <PanelLeft className="w-3.5 h-3.5 cursor-pointer hover:text-white/60 transition-colors" />
            <div className="flex items-center gap-0.5">
              <ChevronLeft className="w-3.5 h-3.5 cursor-pointer hover:text-white/60 transition-colors" />
              <ChevronRight className="w-3.5 h-3.5 text-white/25" />
            </div>
          </div>
        </div>

        {/* Center: Search/URL bar */}
        <div className="flex-1 max-w-[400px] bg-[#1a1a1c] rounded-md px-6 py-1 text-[10px] text-white/60 flex items-center justify-center gap-1.5 border border-white/[0.03]">
          <Monitor className="w-3 h-3 text-white/40" />
          <span>grantpath.ai/console</span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3.5 text-white/40">
          <RotateCw className="w-3.5 h-3.5 cursor-pointer hover:text-white/60 transition-colors" />
          <Share className="w-3.5 h-3.5 cursor-pointer hover:text-white/60 transition-colors" />
          <Plus className="w-3.5 h-3.5 cursor-pointer hover:text-white/60 transition-colors" />
          <Copy className="w-3.5 h-3.5 cursor-pointer hover:text-white/60 transition-colors" />
        </div>
      </div>

      {/* 2. Main content container */}
      <div className="flex flex-row min-h-[500px]">
        {/* Sidebar (22% width) */}
        <aside className="w-[22%] border-r border-white/5 bg-[#1e1e21] px-3 py-3.5 flex flex-col gap-5 shrink-0">
          {/* Logo element */}
          <div className="flex items-center gap-1.5 text-white/70 px-1">
            <Logo className="w-4 h-4 text-white/95" />
            <span className="text-[11px] font-bold text-white tracking-tight">GrantPath AI</span>
            <Grid className="w-3.5 h-3.5 text-white/30 ml-auto cursor-pointer" />
          </div>

          {/* Workspace badge */}
          <div className="flex items-center gap-2 p-1.5 rounded-lg bg-white/[0.02] border border-white/5">
            <div className="w-4 h-4 rounded bg-[#e8553f] flex items-center justify-center text-[10px] font-bold text-white shrink-0">
              C
            </div>
            <span className="text-[10px] text-white/80 font-medium truncate">CareNest</span>
            <span className="ml-auto text-[8px] text-white/35 font-bold">PRO</span>
          </div>

          {/* Nav Items */}
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[10px] text-white font-medium bg-white/[0.04]">
              <Compass className="w-3.5 h-3.5 text-white/80" />
              <span>Grant Finder</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[10px] text-white/60 hover:text-white hover:bg-white/[0.02] transition-colors cursor-pointer">
              <Layers className="w-3.5 h-3.5 text-white/40" />
              <span>Eligibility Status</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[10px] text-white/60 hover:text-white hover:bg-white/[0.02] transition-colors cursor-pointer">
              <ListTodo className="w-3.5 h-3.5 text-white/40" />
              <span>Proposals</span>
              <span className="ml-auto w-3.5 h-3.5 rounded-full bg-white/10 text-white/75 text-[8px] flex items-center justify-center font-bold">5</span>
            </div>
          </div>

          {/* Recent articles */}
          <div className="mt-2 flex flex-col gap-1.5">
            <div className="text-[8px] font-bold text-white/35 tracking-wider uppercase px-2.5">
              Draft Proposals
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded text-[9px] text-white/70 hover:text-white transition-colors cursor-pointer">
              <span className="w-1.5 h-1.5 rounded-full bg-[#28c840]/70 shrink-0" />
              <span className="truncate">SISFS Proposal Draft</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded text-[9px] text-white/70 hover:text-white transition-colors cursor-pointer">
              <span className="w-1.5 h-1.5 rounded-full bg-[#28c840]/70 shrink-0" />
              <span className="truncate">BIRAC BIG Proposal</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded text-[9px] text-white/70 hover:text-white transition-colors cursor-pointer">
              <span className="w-1.5 h-1.5 rounded-full bg-[#28c840]/70 shrink-0" />
              <span className="truncate">SAMRIDH Pitch Draft</span>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 bg-[#1a1a1c] p-6 flex flex-col gap-5 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#e8553f] flex items-center justify-center text-sm font-bold text-white">
                C
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white tracking-tight leading-none">CareNest</h3>
                <span className="text-[10px] text-white/45 mt-1 block">CareNest Healthtech Pvt Ltd</span>
              </div>
            </div>
            <button className="bg-white text-gray-900 text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 hover:bg-white/90 active:scale-95 transition-all">
              <Sparkles className="w-3 h-3 text-gray-900 fill-gray-900" />
              Draft Proposal
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 divide-x divide-white/5 rounded-xl bg-white/[0.02] ring-1 ring-white/5 py-3.5">
            <div className="flex flex-col items-center justify-center px-1">
              <span className="text-[8px] font-bold tracking-wider text-white/35 uppercase">SCHEMES MATCHED</span>
              <span className="text-lg font-bold text-white mt-1 leading-none">9+</span>
              <span className="text-[7px] text-white/45 mt-1 font-medium">In database</span>
            </div>
            <div className="flex flex-col items-center justify-center px-1">
              <span className="text-[8px] font-bold tracking-wider text-white/35 uppercase">MAX FUNDING</span>
              <span className="text-lg font-bold text-white mt-1 leading-none">₹50L</span>
              <span className="text-[7px] text-white/45 mt-1 font-medium">Ceiling grant</span>
            </div>
            <div className="flex flex-col items-center justify-center px-1">
              <span className="text-[8px] font-bold tracking-wider text-white/35 uppercase">AI AGENTS</span>
              <span className="text-lg font-bold text-white mt-1 leading-none">4</span>
              <span className="text-[7px] text-white/45 mt-1 font-medium">Running checks</span>
            </div>
            <div className="flex flex-col items-center justify-center px-1">
              <span className="text-[8px] font-bold tracking-wider text-white/35 uppercase">EST. TIME</span>
              <span className="text-lg font-bold text-white mt-1 leading-none">~3M</span>
              <span className="text-[7px] text-white/45 mt-1 font-medium">Draft complete</span>
            </div>
          </div>

          {/* AI Agents Grid */}
          <div>
            <div className="text-[10px] font-bold text-white/40 uppercase tracking-wider mb-2">Agent Execution States</div>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-white/[0.02] ring-1 ring-white/5 p-3 flex flex-col gap-1 hover:bg-white/[0.04] transition-all cursor-pointer">
                <span className="text-[10px] font-semibold text-white truncate">Profile Parser</span>
                <div className="w-full bg-white/10 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-[#e8553f] h-full w-[100%]" />
                </div>
                <span className="text-[8px] text-white/40 mt-1">Location, stage parsed</span>
              </div>
              <div className="rounded-lg bg-white/[0.02] ring-1 ring-white/5 p-3 flex flex-col gap-1 hover:bg-white/[0.04] transition-all cursor-pointer">
                <span className="text-[10px] font-semibold text-white truncate">Grant Finder (RAG)</span>
                <div className="w-full bg-white/10 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-[#febc2e] h-full w-[85%]" />
                </div>
                <span className="text-[8px] text-white/40 mt-1">9 schemes cross-referenced</span>
              </div>
              <div className="rounded-lg bg-white/[0.02] ring-1 ring-white/5 p-3 flex flex-col gap-1 hover:bg-white/[0.04] transition-all cursor-pointer">
                <span className="text-[10px] font-semibold text-white truncate">Eligibility Checker</span>
                <div className="w-full bg-white/10 h-1 rounded-full mt-1.5 overflow-hidden">
                  <div className="bg-[#28c840] h-full w-[60%]" />
                </div>
                <span className="text-[8px] text-white/40 mt-1">Compliance checklist ok</span>
              </div>
            </div>
          </div>

          {/* Matched Schemes Directory */}
          <div>
            <div className="text-[10px] font-bold text-white/40 uppercase tracking-wider mb-2">Matched Schemes Directory</div>
            <div className="rounded-lg border border-white/5 overflow-hidden bg-white/[0.01]">
              <table className="w-full text-left border-collapse text-[9px]">
                <thead>
                  <tr className="bg-white/[0.03] border-b border-white/5 text-white/35 font-semibold">
                    <th className="p-2 pl-3">Matched Scheme</th>
                    <th className="p-2">Max Funding</th>
                    <th className="p-2">Authority</th>
                    <th className="p-2 pr-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/70">
                  <tr>
                    <td className="p-2 pl-3 text-white truncate max-w-[200px]">Startup India Seed Fund (SISFS)</td>
                    <td className="p-2">₹50 Lakhs</td>
                    <td className="p-2 text-[#28c840]">DPIIT</td>
                    <td className="p-2 pr-3 text-right text-[#febc2e]/80 font-medium">Drafting</td>
                  </tr>
                  <tr>
                    <td className="p-2 pl-3 text-white truncate max-w-[200px]">BIRAC Biotech Ignition Grant (BIG)</td>
                    <td className="p-2">₹50 Lakhs</td>
                    <td className="p-2 text-[#28c840]">BIRAC</td>
                    <td className="p-2 pr-3 text-right text-[#febc2e]/80 font-medium">Drafting</td>
                  </tr>
                  <tr>
                    <td className="p-2 pl-3 text-white truncate max-w-[200px]">MeitY SAMRIDH Scheme</td>
                    <td className="p-2">₹40 Lakhs</td>
                    <td className="p-2 text-[#febc2e]">MeitY</td>
                    <td className="p-2 pr-3 text-right text-[#28c840]/90 font-medium">Ready</td>
                  </tr>
                  <tr>
                    <td className="p-2 pl-3 text-white truncate max-w-[200px]">NIDHI PRAYAS Program</td>
                    <td className="p-2">₹10 Lakhs</td>
                    <td className="p-2 text-[#28c840]">DST</td>
                    <td className="p-2 pr-3 text-right text-[#28c840]/90 font-medium">Ready</td>
                  </tr>
                  <tr>
                    <td className="p-2 pl-3 text-white truncate max-w-[200px]">MeitY TIDE 2.0 Grant</td>
                    <td className="p-2">₹7 Lakhs</td>
                    <td className="p-2 text-[#febc2e]">MeitY</td>
                    <td className="p-2 pr-3 text-right text-[#febc2e]/80 font-medium">Drafting</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
