'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { useDemo } from '@/contexts/DemoContext';
import { Mic, ArrowRight, Loader2, Check, User, FileText, Brain, Heart, Link2, ExternalLink, Sparkles } from 'lucide-react';

const analysisSteps = [
  { label: 'Extraction du transcript', icon: FileText, duration: 1500 },
  { label: 'Analyse des réponses techniques', icon: Brain, duration: 1500 },
  { label: 'Évaluation des soft skills', icon: Heart, duration: 1500 },
];

export function Step3Interviews() {
  const { getInterviewedCandidatesData, stepStates, setStepState, nextStep } = useDemo();
  const candidates = getInterviewedCandidatesData();
  const [phase, setPhase] = useState<'linking' | 'ready' | 'analyzing' | 'complete'>('linking');
  const [currentCandidate, setCurrentCandidate] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [analyzedCandidates, setAnalyzedCandidates] = useState<string[]>([]);
  const [nootaLinks, setNootaLinks] = useState<Record<string, string>>({});

  const allLinksProvided = candidates.length > 0 && candidates.every(c => nootaLinks[c.id]?.trim());

  const handleLinkChange = (candidateId: string, link: string) => {
    setNootaLinks(prev => ({ ...prev, [candidateId]: link }));
  };

  const handleValidateLinks = () => {
    setPhase('ready');
  };

  const runAnalysis = () => {
    if (candidates.length === 0) return;

    setPhase('analyzing');
    setStepState('interviews', 'running');

    const candidateIds = candidates.map(c => c.id);
    let candidateIndex = 0;
    let stepIndex = 0;

    const runStep = () => {
      if (candidateIndex >= candidateIds.length) {
        setPhase('complete');
        setStepState('interviews', 'complete');
        return;
      }

      setCurrentCandidate(candidateIndex);
      setCurrentStep(stepIndex);

      setTimeout(() => {
        stepIndex++;
        if (stepIndex >= analysisSteps.length) {
          setAnalyzedCandidates(prev => [...prev, candidateIds[candidateIndex]]);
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
    if (stepStates.interviews === 'complete' && candidates.length > 0 && phase !== 'complete') {
      setPhase('complete');
      setAnalyzedCandidates(candidates.map(c => c.id));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepStates.interviews, candidates.length]);

  // Waveform SVG
  const Waveform = () => (
    <svg viewBox="0 0 100 30" className="w-full h-8 text-indigo-300">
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
          <p className="text-gray-500 mt-1">
            {phase === 'linking'
              ? `Ajoutez les liens Noota pour ${candidates.length} candidat(s)`
              : `${candidates.length} interviews à analyser`
            }
          </p>
        </div>
        {phase === 'linking' && (
          <Button
            onClick={handleValidateLinks}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2"
            disabled={!allLinksProvided}
          >
            <Check className="w-4 h-4" />
            Valider les liens
          </Button>
        )}
        {phase === 'ready' && (
          <Button onClick={runAnalysis} className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2 shadow-lg shadow-indigo-200/50">
            <Sparkles className="w-4 h-4" />
            Extraire et analyser
          </Button>
        )}
        {phase === 'analyzing' && (
          <Button variant="outline" onClick={handleSkip}>
            Passer
          </Button>
        )}
        {phase === 'complete' && (
          <Button onClick={nextStep} className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2 shadow-lg shadow-indigo-200/50">
            Voir l'analyse détaillée
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Noota info banner */}
      {phase === 'linking' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-4 flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-200/50">
            <Link2 className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">Connectez vos interviews Noota</h3>
            <p className="text-sm text-gray-600">
              Collez le lien de chaque interview Noota pour extraire automatiquement les transcripts
            </p>
          </div>
          <a
            href="https://noota.io"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-orange-600 hover:text-orange-700 font-medium"
          >
            noota.io
            <ExternalLink className="w-3 h-3" />
          </a>
        </motion.div>
      )}

      {/* Progress indicator */}
      {phase === 'analyzing' && (
        <Card className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-100">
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
          const hasLink = nootaLinks[candidate.id]?.trim();

          return (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`overflow-hidden transition-all duration-300 ${
                isAnalyzing ? 'ring-2 ring-indigo-500 shadow-lg shadow-indigo-100' : ''
              } ${hasLink && phase === 'linking' ? 'ring-2 ring-green-500' : ''}`}>
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
                      <User className="w-7 h-7 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-lg">
                        {candidate.firstName} {candidate.lastName}
                      </h3>
                      <p className="text-sm text-gray-500">{candidate.title}</p>
                    </div>
                    {hasLink && phase === 'linking' && (
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Noota link input */}
                  {phase === 'linking' && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Lien Noota</label>
                      <div className="relative">
                        <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          type="url"
                          placeholder="https://app.noota.io/meeting/..."
                          value={nootaLinks[candidate.id] || ''}
                          onChange={(e) => handleLinkChange(candidate.id, e.target.value)}
                          className="pl-10 h-11"
                        />
                      </div>
                    </div>
                  )}

                  {/* Interview info (after linking) */}
                  {phase !== 'linking' && (
                    <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 mb-4">
                      <div className="flex items-center justify-between text-sm mb-3">
                        <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-100 gap-1">
                          <Mic className="w-3 h-3" />
                          Interview {candidate.interviewDate}
                        </Badge>
                        <span className="text-gray-500 font-medium">{candidate.interviewDuration} min</span>
                      </div>
                      <Waveform />
                    </div>
                  )}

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
                            className={`flex items-center gap-2 p-2.5 rounded-lg text-sm transition-all ${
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
                            <span className="font-medium">{step.label}</span>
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
                      <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                        <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">{candidate.techScore}</p>
                        <p className="text-xs text-gray-500 font-medium">Tech Score</p>
                      </div>
                      <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
                        <p className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{candidate.communicationScore}</p>
                        <p className="text-xs text-gray-500 font-medium">Communication</p>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Bottom status bar */}
                {(hasLink && phase === 'linking') && (
                  <div className="h-1 bg-gradient-to-r from-green-400 to-emerald-500" />
                )}
                {isAnalyzed && (
                  <div className="h-1 bg-gradient-to-r from-indigo-500 to-purple-500" />
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
