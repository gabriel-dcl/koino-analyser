'use client';

import { cn } from '@/lib/utils';
import { useDemo } from '@/contexts/DemoContext';
import { STEPS } from '@/types';
import { Search, FileText, Mic, BarChart3, FileCheck, Check, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  Search,
  FileText,
  Mic,
  BarChart3,
  FileCheck,
};

export function Stepper() {
  const { currentStep, goToStep, stepStates } = useDemo();

  const getStepStatus = (stepId: number) => {
    const stateMap: Record<number, keyof typeof stepStates> = {
      1: 'sourcing',
      2: 'cvAnalysis',
      3: 'interviews',
      4: 'detailedAnalysis',
      5: 'report',
    };
    return stepStates[stateMap[stepId]];
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm border-b border-gray-100 px-6 py-3 sticky top-0 z-10">
      <div className="flex items-center justify-center gap-1">
        {STEPS.map((step, index) => {
          const Icon = iconMap[step.icon as keyof typeof iconMap];
          const status = getStepStatus(step.id);
          const isActive = currentStep === step.id;
          const isComplete = status === 'complete';
          const isPast = step.id < currentStep || isComplete;

          return (
            <div key={step.id} className="flex items-center">
              <motion.button
                onClick={() => goToStep(step.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  'relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl transition-all duration-200',
                  isActive && 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-200/50',
                  !isActive && isComplete && 'bg-green-50 text-green-700 hover:bg-green-100',
                  !isActive && !isComplete && 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'
                )}
              >
                {/* Step number / check */}
                <div
                  className={cn(
                    'w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all',
                    isActive && 'bg-white/20 text-white',
                    !isActive && isComplete && 'bg-green-500 text-white',
                    !isActive && !isComplete && 'bg-gray-100 text-gray-400'
                  )}
                >
                  {isComplete && !isActive ? (
                    <Check className="w-4 h-4" strokeWidth={3} />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>

                {/* Icon + Label */}
                <div className="flex items-center gap-2">
                  <Icon className={cn('w-4 h-4', isActive && 'text-white/80')} />
                  <span className="font-medium text-sm whitespace-nowrap">{step.name}</span>
                </div>

                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeStep"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 -z-10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.button>

              {/* Connector */}
              {index < STEPS.length - 1 && (
                <div className="flex items-center mx-1">
                  <div
                    className={cn(
                      'w-8 h-0.5 rounded-full transition-colors duration-300',
                      isPast ? 'bg-gradient-to-r from-green-400 to-green-300' : 'bg-gray-200'
                    )}
                  />
                  <ChevronRight
                    className={cn(
                      'w-4 h-4 -ml-1 transition-colors duration-300',
                      isPast ? 'text-green-400' : 'text-gray-300'
                    )}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
