import React from 'react';
import {
  Home,
  Network,
  SlidersHorizontal,
  Sparkles,
  Table2,
  Users,
} from 'lucide-react';
import { PageRoute } from '../types';

interface AppHeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onRunAllocation: () => void;
  isRunning?: boolean;
}

const NAV_ITEMS: {
  id: PageRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'allocations', label: 'Allocations', icon: Table2 },
  { id: 'faculty', label: 'Faculty Workload', icon: Users },
  { id: 'weights', label: 'Fairness & Weights', icon: SlidersHorizontal },
];

export const AppHeader: React.FC<AppHeaderProps> = ({
  currentPage,
  onNavigate,
  onRunAllocation,
  isRunning = false,
}) => {
  return (
    <header className="bg-white border-b border-[#BDC9C6] sticky top-0 z-20">
      <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005C55] rounded cursor-pointer"
        >
          <div className="w-8 h-8 rounded bg-[#005C55] text-white flex items-center justify-center shrink-0">
            <Network className="w-[18px] h-[18px]" aria-hidden="true" />
          </div>
          <span className="font-[family-name:var(--font-headline)] text-[19px] leading-[24px] font-bold tracking-tight text-[#181C1C]">
            AcadLink
          </span>
        </button>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 h-full"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-2 h-full border-b-2 text-[13px] leading-[18px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-100 cursor-pointer ${
                  isActive
                    ? 'border-[#005C55] text-[#005C55]'
                    : 'border-transparent text-[#3E4947] hover:text-[#181C1C]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onRunAllocation}
            disabled={isRunning}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-[#005C55] text-white border border-[#005C55] hover:bg-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005C55] transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span className="text-[13px] leading-[18px] font-semibold">
              {isRunning ? 'Running...' : 'Run AI Allocation'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Strip */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center gap-5 px-6 border-t border-[#BDC9C6]/60 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`py-2.5 border-b-2 text-[13px] leading-[18px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'border-[#005C55] text-[#005C55]'
                  : 'border-transparent text-[#3E4947]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
