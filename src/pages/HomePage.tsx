import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  SlidersHorizontal,
  Table2,
  Users,
} from 'lucide-react';
import {
  CgpaMatchScatterPlot,
  ChoiceDistributionChart,
  DomainSupplyDemandChart,
} from '../components/AnalyticsPlots';
import { KpiScorecardStrip } from '../components/KpiScorecardStrip';
import {
  AllocationFilter,
  AllocationRecord,
  CohortKPIs,
  DomainDemandSummary,
  PageRoute,
} from '../types';

interface HomePageProps {
  kpis: CohortKPIs;
  allocations: AllocationRecord[];
  domainDemand: DomainDemandSummary[];
  totalFaculty: number;
  onNavigate: (page: PageRoute) => void;
  onInspectFlagged: () => void;
  onFilterFromHome: (filter: AllocationFilter) => void;
  onInspectStudentFromPlot: (studentName: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  kpis,
  allocations,
  domainDemand,
  totalFaculty,
  onNavigate,
  onInspectFlagged,
  onFilterFromHome,
  onInspectStudentFromPlot,
}) => {
  return (
    <div className="flex flex-col gap-6">
      {/* Proper Homepage Split Hero */}
      <section
        aria-label="AcadLink Overview"
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
      >
        <div className="lg:col-span-6 bg-white border border-[#BDC9C6] rounded p-7 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="text-[12px] leading-[16px] font-semibold text-[#005C55]">
              AcadLink · Academic Advisor Allocation
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-[30px] sm:text-[38px] leading-[36px] sm:leading-[44px] tracking-[-0.5px] font-bold text-[#181C1C] text-balance">
              Fair, explainable faculty guide matching
            </h1>
            <p className="text-[15px] leading-[23px] text-[#3E4947] text-pretty max-w-xl">
              AcadLink pairs final-year students with research advisors by balancing topic similarity, ranked preferences, and strict faculty capacity caps—with plain-English reasoning behind every placement.
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-2 border-t border-[#BDC9C6]/70">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('allocations')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#005C55] text-white text-[13px] leading-[18px] font-semibold hover:bg-[#0F766E] transition-colors duration-100 whitespace-nowrap cursor-pointer"
              >
                <span>Open Allocations</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('weights')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#F1F4F3] text-[#181C1C] border border-[#BDC9C6] text-[13px] leading-[18px] font-semibold hover:bg-[#EBEFED] transition-colors duration-100 whitespace-nowrap cursor-pointer"
              >
                <span>Configure Fairness Weights</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[12px] leading-[16px] text-[#3E4947] tabular-nums">
              <span>{kpis.totalStudents} Students</span>
              <span aria-hidden="true">·</span>
              <span>{totalFaculty} Faculty Guides</span>
              <span aria-hidden="true">·</span>
              <span>{kpis.totalSlotsAvailable} Advisor Slots</span>
              <span aria-hidden="true">·</span>
              <span>Zero-overflow capacity enforcement</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ChoiceDistributionChart
            allocations={allocations}
            onFilterTier={onFilterFromHome}
          />
        </div>
      </section>

      {/* 4-KPI Fairness Scorecard Strip */}
      <KpiScorecardStrip kpis={kpis} onClickFlagged={onInspectFlagged} />

      {/* Interactive Analytics & Plots */}
      <section
        aria-label="Allocation Analytics and Plots"
        className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch"
      >
        <DomainSupplyDemandChart domainDemand={domainDemand} />
        <CgpaMatchScatterPlot
          allocations={allocations}
          onSelectStudent={onInspectStudentFromPlot}
        />
      </section>

      {/* 3 Core Workspace Destinations */}
      <section aria-label="Workspace Modules" className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-[family-name:var(--font-headline)] text-[18px] leading-[24px] font-semibold text-[#181C1C]">
            Allocation Workspace
          </h2>
          <span className="text-[13px] leading-[18px] text-[#3E4947]">
            Jump directly to audit matches, manage faculty loads, or tune weights
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('allocations')}
            className="h-full text-left bg-white border border-[#BDC9C6] rounded p-5 hover:bg-[#F1F4F3] transition-colors duration-100 flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="flex flex-col gap-2">
              <Table2 className="w-6 h-6 text-[#005C55]" aria-hidden="true" />
              <h3 className="text-[15px] leading-[22px] font-semibold text-[#181C1C]">
                Allocations &amp; Explanations
              </h3>
              <p className="text-[13px] leading-[18px] text-[#3E4947]">
                Inspect every student-guide match, plain-English AI reason, choice audit trail, manual overrides, and bottleneck resolver.
              </p>
            </div>
            <span className="text-[13px] leading-[18px] font-semibold text-[#005C55] inline-flex items-center gap-1">
              Open allocations <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('faculty')}
            className="h-full text-left bg-white border border-[#BDC9C6] rounded p-5 hover:bg-[#F1F4F3] transition-colors duration-100 flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="flex flex-col gap-2">
              <Users className="w-6 h-6 text-[#005C55]" aria-hidden="true" />
              <h3 className="text-[15px] leading-[22px] font-semibold text-[#181C1C]">
                Faculty Workload
              </h3>
              <p className="text-[13px] leading-[18px] text-[#3E4947]">
                Monitor capacity utilization plots across all {totalFaculty} advisors, research coverage, and assigned student rosters.
              </p>
            </div>
            <span className="text-[13px] leading-[18px] font-semibold text-[#005C55] inline-flex items-center gap-1">
              View faculty load <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('weights')}
            className="h-full text-left bg-white border border-[#BDC9C6] rounded p-5 hover:bg-[#F1F4F3] transition-colors duration-100 flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="flex flex-col gap-2">
              <SlidersHorizontal className="w-6 h-6 text-[#005C55]" aria-hidden="true" />
              <h3 className="text-[15px] leading-[22px] font-semibold text-[#181C1C]">
                Fairness &amp; Weights
              </h3>
              <p className="text-[13px] leading-[18px] text-[#3E4947]">
                Tune interest overlap, preference rank, and workload balance sliders with live projected tradeoff plots.
              </p>
            </div>
            <span className="text-[13px] leading-[18px] font-semibold text-[#005C55] inline-flex items-center gap-1">
              Adjust weights <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </section>
    </div>
  );
};
