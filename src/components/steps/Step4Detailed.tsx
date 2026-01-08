'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useDemo } from '@/contexts/DemoContext';
import { ArrowRight, User, Star, AlertTriangle, Quote, CheckCircle2 } from 'lucide-react';
import { RadarChart } from '@/components/charts/RadarChart';

export function Step4Detailed() {
  const { getInterviewedCandidatesData, stepStates, setStepState, nextStep } = useDemo();
  const candidates = getInterviewedCandidatesData();

  useEffect(() => {
    if (stepStates.detailedAnalysis !== 'complete') {
      setStepState('detailedAnalysis', 'complete');
    }
  }, [stepStates.detailedAnalysis, setStepState]);

  const getRecommendationBadge = (rec?: string) => {
    if (rec === 'highly_recommended') {
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 gap-1"><CheckCircle2 className="w-3 h-3" /> Fortement recommandé</Badge>;
    }
    if (rec === 'recommended') {
      return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 gap-1"><CheckCircle2 className="w-3 h-3" /> Recommandé</Badge>;
    }
    return <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Avec réserves</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Analyse Détaillée</h2>
          <p className="text-gray-500 mt-1">Résultats complets des {candidates.length} candidats</p>
        </div>
        <Button onClick={nextStep} className="bg-indigo-600 hover:bg-indigo-700 gap-2">
          Générer le rapport
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Accordion */}
      <Accordion type="single" collapsible className="space-y-4" defaultValue="item-0">
        {candidates.map((candidate, index) => {
          const globalScore = Math.round(
            ((candidate.techScore || 0) + (candidate.communicationScore || 0) + (candidate.problemSolvingScore || 0)) / 3
          );

          return (
            <AccordionItem key={candidate.id} value={`item-${index}`} className="border rounded-xl overflow-hidden">
              <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-gray-50">
                <div className="flex items-center gap-4 w-full">
                  <div className="w-14 h-14 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
                    <User className="w-7 h-7 text-gray-500" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold text-gray-900">
                      {candidate.firstName} {candidate.lastName}
                    </h3>
                    <p className="text-sm text-gray-500">{candidate.title}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-3xl font-bold text-indigo-600">{globalScore}</p>
                      <p className="text-xs text-gray-500">Score global</p>
                    </div>
                    {getRecommendationBadge(candidate.recommendation)}
                    <div className="flex">
                      {Array.from({ length: candidate.stars || 0 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </AccordionTrigger>

              <AccordionContent className="px-6 pb-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4"
                >
                  {/* Left: Radar Chart */}
                  <Card className="p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Compétences Techniques</h4>
                    {candidate.radarData && <RadarChart data={candidate.radarData} />}
                  </Card>

                  {/* Right: Soft Skills */}
                  <Card className="p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Soft Skills</h4>
                    <div className="space-y-4">
                      {[
                        { label: 'Communication', value: candidate.communicationScore || 0 },
                        { label: 'Problem Solving', value: candidate.problemSolvingScore || 0 },
                        { label: 'Leadership', value: candidate.leadershipScore || 0 },
                      ].map((skill) => (
                        <div key={skill.label}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600">{skill.label}</span>
                            <span className="font-medium text-gray-900">{skill.value}%</span>
                          </div>
                          <Progress value={skill.value} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* AI Insights */}
                  <Card className="p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Analyse IA</h4>
                    <ul className="space-y-2">
                      {candidate.aiInsights?.map((insight, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                          {insight}
                        </li>
                      ))}
                    </ul>

                    {candidate.vigilancePoint && (
                      <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
                        <p className="text-sm text-amber-800">{candidate.vigilancePoint}</p>
                      </div>
                    )}
                  </Card>

                  {/* Verbatims */}
                  <Card className="p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Verbatims Clés</h4>
                    <div className="space-y-3">
                      {candidate.verbatims?.map((verbatim, i) => (
                        <div key={i} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-start gap-2">
                            <Quote className="w-4 h-4 text-indigo-400 mt-1 shrink-0" />
                            <div>
                              <p className="text-sm text-gray-700 italic">"{verbatim.text}"</p>
                              <p className="text-xs text-gray-400 mt-1">À {verbatim.timestamp}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
