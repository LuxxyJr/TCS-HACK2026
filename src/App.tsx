/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { BottleneckResolverModal } from './components/BottleneckResolverModal';
import {
  INITIAL_ALLOCATIONS,
  INITIAL_FACULTY,
  INITIAL_STUDENTS,
} from './data/cohortData';
import { AllocationsPage } from './pages/AllocationsPage';
import { FacultyWorkloadPage } from './pages/FacultyWorkloadPage';
import { FairnessWeightsPage } from './pages/FairnessWeightsPage';
import { HomePage } from './pages/HomePage';
import {
  AllocationFilter,
  AllocationRecord,
  FacultyGuide,
  FairnessWeights,
  PageRoute,
} from './types';
import {
  computeDomainDemand,
  computeKPIs,
  runWeightedAllocation,
} from './utils/allocator';

const DEFAULT_WEIGHTS: FairnessWeights = {
  interest: 45,
  preference: 35,
  balance: 20,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [faculty, setFaculty] = useState<FacultyGuide[]>(INITIAL_FACULTY);
  const [allocations, setAllocations] = useState<AllocationRecord[]>(INITIAL_ALLOCATIONS);
  const [weights, setWeights] = useState<FairnessWeights>(DEFAULT_WEIGHTS);
  const [lastRunLabel, setLastRunLabel] = useState<string>('0.42s · Optimal');
  const [isRunning, setIsRunning] = useState(false);

  const [activeFilter, setActiveFilter] = useState<AllocationFilter>('all');
  const [activeFacultyFilter, setActiveFacultyFilter] = useState<string | null>(null);
  const [allocationSearch, setAllocationSearch] = useState<string>('');
  const [isResolverOpen, setIsResolverOpen] = useState(false);

  const kpis = useMemo(
    () => computeKPIs(allocations, faculty),
    [allocations, faculty]
  );

  const domainDemand = useMemo(
    () => computeDomainDemand(allocations, faculty),
    [allocations, faculty]
  );

  const weakItems = useMemo(
    () => allocations.filter((a) => a.status === 'weak'),
    [allocations]
  );

  const hasTemporarySlots = useMemo(
    () => faculty.some((f) => f.maxCapacity > f.baseMaxCapacity),
    [faculty]
  );

  const refreshSlotLabels = (
    updatedAllocations: AllocationRecord[],
    updatedFaculty: FacultyGuide[]
  ): AllocationRecord[] => {
    const loadMap = new Map<string, number>();
    updatedFaculty.forEach((f) => loadMap.set(f.name, 0));
    updatedAllocations.forEach((a) => {
      if (a.status !== 'weak' && a.assignedGuideName) {
        loadMap.set(a.assignedGuideName, (loadMap.get(a.assignedGuideName) ?? 0) + 1);
      }
    });

    return updatedAllocations.map((item) => {
      if (item.status === 'weak' || !item.assignedGuideName) return item;
      const g = updatedFaculty.find((f) => f.name === item.assignedGuideName);
      if (!g) return item;
      const load = loadMap.get(g.name) ?? 0;
      return {
        ...item,
        guideSlots: `${load}/${g.maxCapacity} slots`,
      };
    });
  };

  const handleRunAllocation = (navigateToAllocations = true) => {
    setIsRunning(true);
    const { allocations: nextAllocations, durationSec } = runWeightedAllocation(
      INITIAL_STUDENTS,
      faculty,
      weights,
      allocations
    );
    setAllocations(nextAllocations);
    setLastRunLabel(`${durationSec} · Optimal`);
    setIsRunning(false);
    if (navigateToAllocations) {
      setCurrentPage('allocations');
    }
  };

  const handleManualOverride = (studentId: number, newGuideName: string) => {
    const next = allocations.map((item) => {
      if (item.id !== studentId) return item;
      const choiceIdx = item.breakdown.choices.indexOf(newGuideName);
      const choiceLabel =
        choiceIdx === 0
          ? '1st Choice (Override)'
          : choiceIdx === 1
          ? '2nd Choice (Override)'
          : choiceIdx === 2
          ? '3rd Choice (Override)'
          : 'Manual Override';

      return {
        ...item,
        guide: newGuideName,
        assignedGuideName: newGuideName,
        status: 'top' as const,
        choiceRank: choiceLabel,
        score: Math.max(item.score, 88),
        isManualOverride: true,
        reason: `Manually assigned to ${newGuideName} by coordinator.`,
      };
    });

    setAllocations(refreshSlotLabels(next, faculty));
  };

  const handleGrantSlot = (studentId: number, targetGuideName: string) => {
    const updatedFaculty = faculty.map((f) =>
      f.name === targetGuideName
        ? { ...f, maxCapacity: f.maxCapacity + 1 }
        : f
    );

    const updatedAllocations = allocations.map((item) => {
      if (item.id !== studentId) return item;
      return {
        ...item,
        guide: targetGuideName,
        assignedGuideName: targetGuideName,
        status: 'top' as const,
        choiceRank: '1st Choice (+1 Slot)',
        score: 93,
        isSlotResolved: true,
        isManualOverride: true,
        reason: `Resolved via +1 temporary slot with ${targetGuideName} (1st choice + domain match).`,
      };
    });

    setFaculty(updatedFaculty);
    setAllocations(refreshSlotLabels(updatedAllocations, updatedFaculty));
  };

  const handleResetTemporarySlots = () => {
    const resetFaculty = INITIAL_FACULTY.map((f) => ({ ...f }));
    setFaculty(resetFaculty);
    setAllocations(INITIAL_ALLOCATIONS);
    setWeights(DEFAULT_WEIGHTS);
    setLastRunLabel('0.42s · Optimal');
  };

  const handleSelectFaculty = (guideName: string) => {
    setActiveFacultyFilter((prev) => (prev === guideName ? null : guideName));
    setActiveFilter('all');
    setAllocationSearch('');
    setCurrentPage('allocations');
  };

  const handleInspectFlagged = () => {
    setActiveFacultyFilter(null);
    setAllocationSearch('');
    setActiveFilter('weak');
    setCurrentPage('allocations');
  };

  const handleFilterFromHome = (filter: AllocationFilter) => {
    setActiveFacultyFilter(null);
    setAllocationSearch('');
    setActiveFilter(filter);
    setCurrentPage('allocations');
  };

  const handleInspectStudentFromPlot = (studentName: string) => {
    setActiveFacultyFilter(null);
    setActiveFilter('all');
    setAllocationSearch(studentName);
    setCurrentPage('allocations');
  };

  return (
    <div className="min-h-screen bg-[#F4F7F9] text-[#181C1C]">
      <AppHeader
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onRunAllocation={() => handleRunAllocation(true)}
        isRunning={isRunning}
      />

      <main className="max-w-[1440px] mx-auto px-6 py-6">
        {currentPage === 'home' && (
          <HomePage
            kpis={kpis}
            allocations={allocations}
            domainDemand={domainDemand}
            totalFaculty={faculty.length}
            onNavigate={setCurrentPage}
            onInspectFlagged={handleInspectFlagged}
            onFilterFromHome={handleFilterFromHome}
            onInspectStudentFromPlot={handleInspectStudentFromPlot}
          />
        )}

        {currentPage === 'allocations' && (
          <AllocationsPage
            allocations={allocations}
            faculty={faculty}
            kpis={kpis}
            activeFilter={activeFilter}
            onChangeFilter={setActiveFilter}
            activeFacultyFilter={activeFacultyFilter}
            onClearFacultyFilter={() => setActiveFacultyFilter(null)}
            searchQuery={allocationSearch}
            onChangeSearchQuery={setAllocationSearch}
            onManualOverride={handleManualOverride}
            onOpenResolver={() => setIsResolverOpen(true)}
          />
        )}

        {currentPage === 'faculty' && (
          <FacultyWorkloadPage
            faculty={faculty}
            allocations={allocations}
            kpis={kpis}
            onSelectFaculty={handleSelectFaculty}
          />
        )}

        {currentPage === 'weights' && (
          <FairnessWeightsPage
            weights={weights}
            onChangeWeights={setWeights}
            onResetWeights={() => setWeights(DEFAULT_WEIGHTS)}
            onApplyAndView={() => handleRunAllocation(true)}
            lastRunLabel={lastRunLabel}
          />
        )}
      </main>

      <BottleneckResolverModal
        isOpen={isResolverOpen}
        onClose={() => setIsResolverOpen(false)}
        weakItems={weakItems}
        onGrantSlot={handleGrantSlot}
        hasTemporarySlots={hasTemporarySlots}
        onResetTemporarySlots={handleResetTemporarySlots}
      />
    </div>
  );
}
