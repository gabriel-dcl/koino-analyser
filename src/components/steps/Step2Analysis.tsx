'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useDemo } from '@/contexts/DemoContext';
import { Sparkles, Send, Loader2, User, MapPin, Calendar, Briefcase, TrendingUp, CheckCircle2, Linkedin, Users } from 'lucide-react';
import { toast } from 'sonner';

export function Step2Analysis() {
  const { allCandidates, selectedCandidates, toggleCandidateSelection, stepStates, setStepState, nextStep, setInterviewedCandidates } = useDemo();
  const [phase, setPhase] = useState<'idle' | 'analyzing' | 'complete'>('idle');
  const [progress, setProgress] = useState(0);
  const [analysisStep, setAnalysisStep] = useState(0);

  const analysisSteps = [
    'Extraction des compétences...',
    'Analyse de l\'expérience...',
    'Calcul du matching score...',
    'Génération des recommandations...',
  ];

  const handleAnalyze = () => {
    setPhase('analyzing');
    setStepState('cvAnalysis', 'running');

    let p = 0;
    let step = 0;
    const interval = setInterval(() => {
      p += Math.random() * 12 + 3;
      step = Math.min(Math.floor(p / 25), 3);
      setAnalysisStep(step);
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setPhase('complete');
        setStepState('cvAnalysis', 'complete');
      }
      setProgress(p);
    }, 250);
  };

  const handleSendInvitations = () => {
    if (selectedCandidates.length === 0) {
      toast.error('Sélectionnez au moins un candidat');
      return;
    }
    setInterviewedCandidates();
    toast.success(`${selectedCandidates.length} invitation(s) envoyée(s)`);
    nextStep();
  };

  useEffect(() => {
    if (stepStates.cvAnalysis === 'complete') {
      setPhase('complete');
      setProgress(100);
    }
  }, [stepStates.cvAnalysis]);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'from-emerald-500 to-green-500';
    if (score >= 80) return 'from-blue-500 to-indigo-500';
    if (score >= 70) return 'from-amber-500 to-orange-500';
    return 'from-gray-400 to-gray-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 90) return 'bg-emerald-50 border-emerald-200';
    if (score >= 80) return 'bg-blue-50 border-blue-200';
    if (score >= 70) return 'bg-amber-50 border-amber-200';
    return 'bg-gray-50 border-gray-200';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Analyse des CVs</h2>
          <p className="text-gray-500 mt-1">{allCandidates.length} candidats à analyser par IA</p>
        </div>
        {phase === 'idle' && (
          <Button onClick={handleAnalyze} className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2 shadow-lg shadow-indigo-200/50">
            <Sparkles className="w-4 h-4" />
            Lancer l'analyse IA
          </Button>
        )}
        {phase === 'complete' && (
          <Button
            onClick={handleSendInvitations}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2 shadow-lg shadow-indigo-200/50"
            disabled={selectedCandidates.length === 0}
          >
            <Send className="w-4 h-4" />
            Inviter {selectedCandidates.length} candidat(s)
          </Button>
        )}
      </div>

      {/* Progress */}
      {phase === 'analyzing' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200/50">
                <Sparkles className="w-7 h-7 text-white animate-pulse" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 text-lg">Analyse IA en cours...</h3>
                <p className="text-sm text-indigo-600 font-medium">{analysisSteps[analysisStep]}</p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {Math.round(progress)}%
                </span>
              </div>
            </div>
            <div className="relative">
              <Progress value={progress} className="h-2" />
              <div className="flex justify-between mt-2">
                {analysisSteps.map((step, i) => (
                  <div
                    key={i}
                    className={`text-xs ${i <= analysisStep ? 'text-indigo-600' : 'text-gray-400'}`}
                  >
                    {i <= analysisStep ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-3 h-3 rounded-full border border-gray-300" />}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Selection info */}
      {phase === 'complete' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl p-4 flex items-center justify-between text-white shadow-lg shadow-indigo-200/50"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <p>
              Sélectionnez jusqu'à <strong>3 candidats</strong> pour les interviews
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
            <span className="text-2xl font-bold">{selectedCandidates.length}</span>
            <span className="text-white/80">/3</span>
          </div>
        </motion.div>
      )}

      {/* Candidates Grid */}
      {phase === 'complete' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          <AnimatePresence>
            {allCandidates.slice(0, 12).map((candidate, i) => {
              const isSelected = selectedCandidates.includes(candidate.id);
              return (
                <motion.div
                  key={candidate.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                >
                  <Card
                    className={`relative overflow-hidden cursor-pointer transition-all duration-300 ${
                      isSelected
                        ? 'ring-2 ring-indigo-500 shadow-xl shadow-indigo-100'
                        : 'hover:shadow-lg hover:shadow-gray-100'
                    }`}
                    onClick={() => toggleCandidateSelection(candidate.id)}
                  >
                    {/* Score badge - top right */}
                    <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-lg border ${getScoreBg(candidate.cvScore)}`}>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className={`w-4 h-4 ${candidate.cvScore >= 90 ? 'text-emerald-600' : candidate.cvScore >= 80 ? 'text-blue-600' : 'text-amber-600'}`} />
                        <span className={`text-lg font-bold bg-gradient-to-r ${getScoreColor(candidate.cvScore)} bg-clip-text text-transparent`}>
                          {candidate.cvScore}%
                        </span>
                      </div>
                    </div>

                    {/* Selected indicator */}
                    {isSelected && (
                      <div className="absolute top-4 left-4 w-6 h-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </div>
                    )}

                    <div className="p-5">
                      {/* Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="relative">
                          <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
                            <User className="w-8 h-8 text-gray-400" />
                          </div>
                          <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center ${
                            candidate.source === 'linkedin' ? 'bg-blue-500' : 'bg-purple-500'
                          }`}>
                            {candidate.source === 'linkedin' ? (
                              <Linkedin className="w-3 h-3 text-white" />
                            ) : (
                              <Users className="w-3 h-3 text-white" />
                            )}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0 pt-1">
                          <h4 className="font-semibold text-gray-900 text-lg truncate">
                            {candidate.firstName} {candidate.lastName}
                          </h4>
                          <p className="text-gray-500 text-sm truncate">{candidate.title}</p>
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {candidate.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="outline"
                            className="text-xs px-2 py-0.5 bg-gray-50 border-gray-200 text-gray-600"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>

                      {/* Meta info */}
                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span>{candidate.availability}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 justify-end">
                          <Briefcase className="w-4 h-4 text-gray-400" />
                          <span>{candidate.tjm}€/j</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom gradient on selection */}
                    {isSelected && (
                      <div className="h-1 bg-gradient-to-r from-indigo-500 to-purple-500" />
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
