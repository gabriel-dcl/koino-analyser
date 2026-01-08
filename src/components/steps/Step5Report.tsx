'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useDemo } from '@/contexts/DemoContext';
import { Download, Send, Link2, Star, CheckCircle2, Calendar, Users, FileText } from 'lucide-react';
import { toast } from 'sonner';

export function Step5Report() {
  const { missionName, clientName, getInterviewedCandidatesData, allCandidates, setStepState, stepStates } = useDemo();
  const candidates = getInterviewedCandidatesData();
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  const [email, setEmail] = useState(`contact@${clientName.toLowerCase().replace(/\s/g, '')}.fr`);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (stepStates.report !== 'complete') {
      setStepState('report', 'complete');
    }
  }, [stepStates.report, setStepState]);

  const handleDownloadPDF = async () => {
    if (typeof window !== 'undefined' && reportRef.current) {
      const html2pdf = (await import('html2pdf.js')).default;
      const opt = {
        margin: 10,
        filename: `rapport-${clientName.toLowerCase()}-${missionName.toLowerCase().replace(/\s/g, '-')}.pdf`,
        image: { type: 'jpeg' as const, quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const }
      };
      html2pdf().set(opt).from(reportRef.current).save();
      toast.success('PDF téléchargé');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://koino.app/reports/${Date.now()}`);
    toast.success('Lien copié dans le presse-papier');
  };

  const handleSendEmail = () => {
    setEmailDialogOpen(false);
    toast.success(`Rapport envoyé à ${email}`);
  };

  const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Rapport Client</h2>
          <p className="text-gray-500 mt-1">Synthèse pour {clientName}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleCopyLink} className="gap-2">
            <Link2 className="w-4 h-4" />
            Copier le lien
          </Button>
          <Button variant="outline" onClick={handleDownloadPDF} className="gap-2">
            <Download className="w-4 h-4" />
            Télécharger PDF
          </Button>
          <Button onClick={() => setEmailDialogOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 gap-2">
            <Send className="w-4 h-4" />
            Envoyer au client
          </Button>
        </div>
      </div>

      {/* Report Card */}
      <Card className="overflow-hidden" ref={reportRef}>
        {/* Report Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl font-bold">K</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Rapport de Sourcing</h3>
                <p className="text-indigo-100">{missionName} - {clientName}</p>
              </div>
            </div>
            <div className="text-right text-indigo-100">
              <p className="flex items-center gap-2 justify-end">
                <Calendar className="w-4 h-4" />
                {today}
              </p>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="p-8 border-b">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Executive Summary</h4>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <Users className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gray-900">{allCandidates.length}</p>
              <p className="text-sm text-gray-500">Profils sourcés</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <FileText className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gray-900">{candidates.length}</p>
              <p className="text-sm text-gray-500">Candidats évalués</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gray-900">
                {candidates.filter(c => c.recommendation === 'highly_recommended').length}
              </p>
              <p className="text-sm text-gray-500">Fortement recommandés</p>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="p-8">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Comparatif des Candidats</h4>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Candidat</TableHead>
                <TableHead className="text-center">Score Tech</TableHead>
                <TableHead className="text-center">Soft Skills</TableHead>
                <TableHead className="text-center">Disponibilité</TableHead>
                <TableHead className="text-center">TJM</TableHead>
                <TableHead className="text-center">Recommandation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {candidates.map((candidate) => {
                const softSkillAvg = Math.round(
                  ((candidate.communicationScore || 0) + (candidate.problemSolvingScore || 0) + (candidate.leadershipScore || 0)) / 3
                );
                return (
                  <TableRow key={candidate.id}>
                    <TableCell className="font-medium">
                      {candidate.firstName} {candidate.lastName}
                      <p className="text-sm text-gray-500">{candidate.title}</p>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                        {candidate.techScore}/100
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
                        {softSkillAvg}/100
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center text-gray-600">
                      {candidate.availability}
                    </TableCell>
                    <TableCell className="text-center font-medium">
                      {candidate.tjm}€/j
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex justify-center">
                        {Array.from({ length: candidate.stars || 0 }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-8 py-4 text-center text-sm text-gray-500">
          Généré par Koïno - Talent Platform | {today}
        </div>
      </Card>

      {/* Email Dialog */}
      <Dialog open={emailDialogOpen} onOpenChange={setEmailDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Envoyer le rapport</DialogTitle>
            <DialogDescription>
              Le rapport sera envoyé par email avec un lien de téléchargement
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email du destinataire</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@client.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message (optionnel)</Label>
              <textarea
                id="message"
                className="w-full h-24 px-3 py-2 border rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Bonjour, veuillez trouver ci-joint le rapport de sourcing..."
                defaultValue={`Bonjour,\n\nVeuillez trouver ci-joint le rapport de sourcing pour la mission ${missionName}.\n\nCordialement,\nL'équipe Koïno`}
              />
            </div>
            <Button onClick={handleSendEmail} className="w-full bg-indigo-600 hover:bg-indigo-700">
              Envoyer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
