'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { Candidate, DemoState } from '@/types';
import { generateCandidates, getInterviewedCandidates } from '@/data/mockData';

interface DemoContextType extends DemoState {
  completeSetup: (missionName: string, clientName: string) => void;
  resetDemo: () => void;
  goToStep: (step: number) => void;
  nextStep: () => void;
  setStepState: (step: keyof DemoState['stepStates'], state: 'idle' | 'running' | 'complete') => void;
  toggleCandidateSelection: (id: string) => void;
  setInterviewedCandidates: () => void;
  getSelectedCandidatesData: () => Candidate[];
  getInterviewedCandidatesData: () => Candidate[];
}

const initialState: DemoState = {
  currentStep: 1,
  missionName: '',
  clientName: '',
  isSetupComplete: false,
  stepStates: { sourcing: 'idle', cvAnalysis: 'idle', interviews: 'idle', detailedAnalysis: 'idle', report: 'idle' },
  allCandidates: [],
  selectedCandidates: [],
  interviewedCandidates: [],
};

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(initialState);

  const completeSetup = useCallback((missionName: string, clientName: string) => {
    setState(prev => ({ ...prev, missionName, clientName, isSetupComplete: true, allCandidates: generateCandidates(20) }));
  }, []);

  const resetDemo = useCallback(() => setState(initialState), []);

  const goToStep = useCallback((step: number) => {
    if (step >= 1 && step <= 5) setState(prev => ({ ...prev, currentStep: step }));
  }, []);

  const nextStep = useCallback(() => {
    setState(prev => ({ ...prev, currentStep: Math.min(prev.currentStep + 1, 5) }));
  }, []);

  const setStepState = useCallback((step: keyof DemoState['stepStates'], stepState: 'idle' | 'running' | 'complete') => {
    setState(prev => ({ ...prev, stepStates: { ...prev.stepStates, [step]: stepState } }));
  }, []);

  const toggleCandidateSelection = useCallback((id: string) => {
    setState(prev => {
      if (prev.selectedCandidates.includes(id)) {
        return { ...prev, selectedCandidates: prev.selectedCandidates.filter(cid => cid !== id) };
      }
      if (prev.selectedCandidates.length >= 3) return prev;
      return { ...prev, selectedCandidates: [...prev.selectedCandidates, id] };
    });
  }, []);

  const setInterviewedCandidates = useCallback(() => {
    setState(prev => {
      const selectedData = prev.allCandidates.filter(c => prev.selectedCandidates.includes(c.id));
      const withInterviewData = getInterviewedCandidates(selectedData);
      return {
        ...prev,
        interviewedCandidates: prev.selectedCandidates,
        allCandidates: prev.allCandidates.map(c => withInterviewData.find(ic => ic.id === c.id) || c),
      };
    });
  }, []);

  const getSelectedCandidatesData = useCallback(() => state.allCandidates.filter(c => state.selectedCandidates.includes(c.id)), [state.allCandidates, state.selectedCandidates]);
  const getInterviewedCandidatesData = useCallback(() => state.allCandidates.filter(c => state.interviewedCandidates.includes(c.id)), [state.allCandidates, state.interviewedCandidates]);

  const value = useMemo(() => ({
    ...state, completeSetup, resetDemo, goToStep, nextStep, setStepState, toggleCandidateSelection, setInterviewedCandidates, getSelectedCandidatesData, getInterviewedCandidatesData,
  }), [state, completeSetup, resetDemo, goToStep, nextStep, setStepState, toggleCandidateSelection, setInterviewedCandidates, getSelectedCandidatesData, getInterviewedCandidatesData]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error('useDemo must be used within a DemoProvider');
  return context;
}
