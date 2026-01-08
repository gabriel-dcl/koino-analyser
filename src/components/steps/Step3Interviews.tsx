'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useDemo } from '@/contexts/DemoContext';
import { Mic, ArrowRight, Loader2, Check, User, FileText, Brain, Heart } from 'lucide-react';

const analysisSteps = [
  { label: 'Extraction du transcript', icon: FileText, duration: 1500 },
  { label: 'Analyse des réponses techniques', icon: Brain, duration: 1500 },
  { label: 'Évaluation des soft skills', icon: Heart, duration: 1500 },
];

export function Step3Interviews() {
  const { getInterviewedCandidatesData, stepStates, setStepState, nextStep } = useDemo();
  const candidates = getInterviewedCandidatesData();
  const [phase, setPhase] = useState<'idle' | 'analyzing' | 'complete'>('idle');
  const [currentCandidate, setCurrentCandidate] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [analyzedCandidates, setAnalyzedCandidates] = useState<string[]>([]);

  const runAnalysis = () => {
    setPhase('analyzing');
    setStepState('interviews', 'running');

    let candidateIndex = 0;
    let stepIndex = 0;

    const runStep = () => {
      if (candidateIndex >= candidates.length) {
        setPhase('complete');
        setStepState('interviews', 'complete');
        return;
      }

      setCurrentCandidate(candidateIndex);
      setCurrentStep(stepIndex);

      setTimeout(() => {
        stepIndex++;
        if (stepIndex >= analysisSteps.length) {
          setAnalyzedCandidates(prev => [...prev, candidates[candidateIndex].id]);
          candidateIndex++;
          stepIndex = 0;
        }
        runStep();
      }, analysisSteps[stepIndex]?.duration || 1500);
    };

    runStep();
  };

  const handleSkip = () => {
    setPhase('complete');
    setAnalyzedCandidates(candidates.map(c => c.id));
    setStepState('interviews', 'complete');
  };

  useEffect(() => {
    if (stepStates.interviews === 'complete') {
      setPhase('complete');
      setAnalyzedCandidates(candidates.map(c => c.id));
    }
  }, [stepStates.interviews, candidates]);

  // Waveform SVG
  const Waveform = () => (
    <svg viewBox="0 0 100 30" className="w-full h-8 text-indigo-200">
      {Array.from({ length: 40 }).map((_, i) => (
        <rect
          key={i}
          x={i * 2.5}
          y={15 - Math.random() * 10}
          width="1.5"
          height={Math.random() * 20 + 5}
          fill="currentColor"
          rx="0.5"
        />
      ))}
    </svg>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Extraction des Interviews</h2>
          <p className="text-gray-500 mt-1">{candidates.length} interviews à analyser</p>
        </div>
        {phase === 'idle' && (
          <Button onClick={runAnalysis} className="bg-indigo-600 hover:bg-indigo-700 gap-2">
            <Mic className="w-4 h-4" />
            Extraire et analyser
          </Button>
        )}
        {phase === 'analyzing' && (
          <Button variant="outline" onClick={handleSkip}>
            Passer
          </Button>
        )}
        {phase === 'complete' && (
          <Button onClick={nextStep} className="bg-indigo-600 hover:bg-indigo-700 gap-2">
            Voir l'analyse détaillée
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Progress indicator */}
      {phase === 'analyzing' && (
        <Card className="p-4 bg-indigo-50 border-indigo-100">
          <div className="flex items-center gap-3">
            <Loader2 className="w-5 h-5 text-indigo-600 animate-spin" />
            <span className="font-medium text-indigo-700">
              Analyse {currentCandidate + 1}/{candidates.length} - {analysisSteps[currentStep]?.label}
            </span>
          </div>
          <Progress value={(currentCandidate * 100 + (currentStep + 1) * 33) / candidates.length} className="h-2 mt-3" />
        </Card>
      )}

      {/* Candidate cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {candidates.map((candidate, index) => {
          const isAnalyzed = analyzedCandidates.includes(candidate.id);
          const isAnalyzing = phase === 'analyzing' && currentCandidate === index;

          return (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`p-6 ${isAnalyzing ? 'ring-2 ring-indigo-500' : ''}`}>
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-gray-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {candidate.firstName} {candidate.lastName.charAt(0)}.
                    </h3>
                    <p className="text-sm text-gray-500">{candidate.title}</p>
                  </div>
                </div>

                {/* Interview info */}
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <Badge variant="outline" className="gap-1">
                      <Mic className="w-3 h-3" />
                      Interview {candidate.interviewDate}
                    </Badge>
                    <span className="text-gray-500">{candidate.interviewDuration} min</span>
                  </div>
                  <div className="mt-3">
                    <Waveform />
                  </div>
                </div>

                {/* Analysis steps */}
                {(isAnalyzing || isAnalyzed) && (
                  <div className="space-y-2">
                    {analysisSteps.map((step, stepIdx) => {
                      const StepIcon = step.icon;
                      const isStepComplete = isAnalyzed || (isAnalyzing && stepIdx < currentStep);
                      const isStepActive = isAnalyzing && stepIdx === currentStep;

                      return (
                        <div
                          key={step.label}
                          className={`flex items-center gap-2 p-2 rounded-lg text-sm ${
                            isStepComplete
                              ? 'bg-green-50 text-green-700'
                              : isStepActive
                              ? 'bg-indigo-50 text-indigo-700'
                              : 'text-gray-400'
                          }`}
                        >
                          {isStepComplete ? (
                            <Check className="w-4 h-4" />
                          ) : isStepActive ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <StepIcon className="w-4 h-4" />
                          )}
                          <span>{step.label}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Scores */}
                {isAnalyzed && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t"
                  >
                    <div className="text-center p-2 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{candidate.techScore}</p>
                      <p className="text-xs text-blue-600">Tech Score</p>
                    </div>
                    <div className="text-center p-2 bg-purple-50 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">{candidate.communicationScore}</p>
                      <p className="text-xs text-purple-600">Communication</p>
                    </div>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
