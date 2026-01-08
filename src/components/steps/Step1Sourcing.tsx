'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useDemo } from '@/contexts/DemoContext';
import { linkedInResponses, communityArrivals } from '@/data/mockData';
import { Linkedin, Users, Check, Loader2, ArrowRight, Zap } from 'lucide-react';

export function Step1Sourcing() {
  const { missionName, clientName, stepStates, setStepState, nextStep } = useDemo();
  const [phase, setPhase] = useState<'idle' | 'connecting' | 'messaging' | 'receiving' | 'complete'>('idle');
  const [linkedInNotifs, setLinkedInNotifs] = useState<string[]>([]);
  const [communityNotifs, setCommunityNotifs] = useState<{ name: string; score: number }[]>([]);
  const [progress, setProgress] = useState(0);

  const runAnimation = useCallback(() => {
    if (stepStates.sourcing === 'complete') {
      setPhase('complete');
      setLinkedInNotifs(linkedInResponses.map(r => r.name));
      setCommunityNotifs(communityArrivals.map(c => ({ name: c.name, score: c.score })));
      setProgress(100);
      return;
    }

    setStepState('sourcing', 'running');
    setPhase('connecting');
    setProgress(10);

    const timers: NodeJS.Timeout[] = [];

    timers.push(setTimeout(() => {
      setPhase('messaging');
      setProgress(25);
    }, 1500));

    timers.push(setTimeout(() => {
      setPhase('receiving');
      setProgress(40);
    }, 3000));

    linkedInResponses.forEach(({ name, delay }) => {
      timers.push(setTimeout(() => {
        setLinkedInNotifs(prev => [...prev, name]);
        setProgress(prev => Math.min(prev + 5, 90));
      }, delay + 3000));
    });

    communityArrivals.forEach(({ name, score, delay }) => {
      timers.push(setTimeout(() => {
        setCommunityNotifs(prev => [...prev, { name, score }]);
        setProgress(prev => Math.min(prev + 3, 95));
      }, delay + 2000));
    });

    timers.push(setTimeout(() => {
      setPhase('complete');
      setProgress(100);
      setStepState('sourcing', 'complete');
    }, 16000));

    return () => timers.forEach(t => clearTimeout(t));
  }, [stepStates.sourcing, setStepState]);

  const handleStart = () => {
    if (phase === 'idle') {
      runAnimation();
    }
  };

  const handleSkip = () => {
    setPhase('complete');
    setProgress(100);
    setLinkedInNotifs(linkedInResponses.map(r => r.name));
    setCommunityNotifs(communityArrivals.map(c => ({ name: c.name, score: c.score })));
    setStepState('sourcing', 'complete');
  };

  useEffect(() => {
    if (stepStates.sourcing === 'complete') {
      setPhase('complete');
      setLinkedInNotifs(linkedInResponses.map(r => r.name));
      setCommunityNotifs(communityArrivals.map(c => ({ name: c.name, score: c.score })));
      setProgress(100);
    }
  }, [stepStates.sourcing]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Sourcing Candidats</h2>
          <p className="text-gray-500 mt-1">
            Mission: <span className="font-medium text-gray-700">{missionName}</span> - {clientName}
          </p>
        </div>
        {phase === 'idle' && (
          <Button onClick={handleStart} className="bg-indigo-600 hover:bg-indigo-700 gap-2">
            <Zap className="w-4 h-4" />
            Lancer le sourcing
          </Button>
        )}
        {phase !== 'idle' && phase !== 'complete' && (
          <Button variant="outline" onClick={handleSkip}>
            Passer
          </Button>
        )}
        {phase === 'complete' && (
          <Button onClick={nextStep} className="bg-indigo-600 hover:bg-indigo-700 gap-2">
            Analyser les CVs
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Progress */}
      {phase !== 'idle' && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">
              {phase === 'connecting' && 'Connexion à la communauté...'}
              {phase === 'messaging' && 'Envoi des messages LinkedIn...'}
              {phase === 'receiving' && 'Réception des candidatures...'}
              {phase === 'complete' && 'Sourcing terminé'}
            </span>
            <span className="font-medium text-indigo-600">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      )}

      {/* Two columns */}
      <div className="grid grid-cols-2 gap-6">
        {/* LinkedIn */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Linkedin className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">LinkedIn Outreach</h3>
              <p className="text-sm text-gray-500">3,500 experts dans la communauté</p>
            </div>
          </div>

          <div className="space-y-2 min-h-[200px]">
            {phase === 'connecting' && (
              <div className="flex items-center gap-2 text-gray-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">Connexion en cours...</span>
              </div>
            )}
            {phase === 'messaging' && (
              <div className="flex items-center gap-2 text-blue-600">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">Envoi des messages...</span>
              </div>
            )}
            <AnimatePresence>
              {linkedInNotifs.map((name, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 p-2 bg-green-50 rounded-lg"
                >
                  <Check className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-700">{name} a répondu</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {phase === 'complete' && (
            <div className="mt-4 pt-4 border-t">
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                {linkedInNotifs.length} réponses
              </Badge>
            </div>
          )}
        </Card>

        {/* Community */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Candidatures Communauté</h3>
              <p className="text-sm text-gray-500">CVs reçus avec matching IA</p>
            </div>
          </div>

          <div className="space-y-2 min-h-[200px] max-h-[300px] overflow-y-auto">
            <AnimatePresence>
              {communityNotifs.map(({ name, score }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                >
                  <span className="text-sm text-gray-700">{name}</span>
                  <Badge
                    className={
                      score >= 90
                        ? 'bg-green-100 text-green-700 hover:bg-green-100'
                        : score >= 80
                        ? 'bg-blue-100 text-blue-700 hover:bg-blue-100'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-100'
                    }
                  >
                    {score}% match
                  </Badge>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {phase === 'complete' && (
            <div className="mt-4 pt-4 border-t">
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
                {communityNotifs.length} CVs reçus
              </Badge>
            </div>
          )}
        </Card>
      </div>

      {/* Summary */}
      {phase === 'complete' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Sourcing terminé</h3>
                <p className="text-gray-600">
                  {linkedInNotifs.length + communityNotifs.length} candidats collectés en moins de 30 secondes
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
