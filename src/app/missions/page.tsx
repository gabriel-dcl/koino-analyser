'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sidebar } from '@/components/layout/Sidebar';
import { Search, Filter, Building2, Users, Calendar, Clock, CheckCircle2, Loader2, AlertCircle, MoreHorizontal, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

const missions = [
  {
    id: 1,
    title: 'Data Engineer Senior',
    client: 'Cofidis',
    status: 'in_progress',
    step: 3,
    candidates: { sourced: 18, selected: 3, placed: 0 },
    createdAt: "Aujourd'hui",
    deadline: '15 Jan 2025',
    tjmRange: '600-750€',
  },
  {
    id: 2,
    title: 'Lead Data Engineer',
    client: 'BNP Paribas',
    status: 'completed',
    step: 5,
    candidates: { sourced: 24, selected: 4, placed: 1 },
    createdAt: '5 Jan 2025',
    deadline: '20 Jan 2025',
    tjmRange: '750-900€',
  },
  {
    id: 3,
    title: 'Data Architect',
    client: 'Société Générale',
    status: 'completed',
    step: 5,
    candidates: { sourced: 15, selected: 3, placed: 1 },
    createdAt: '28 Déc 2024',
    deadline: '10 Jan 2025',
    tjmRange: '800-950€',
  },
  {
    id: 4,
    title: 'ML Engineer',
    client: 'AXA',
    status: 'paused',
    step: 2,
    candidates: { sourced: 12, selected: 0, placed: 0 },
    createdAt: '20 Déc 2024',
    deadline: '30 Jan 2025',
    tjmRange: '700-850€',
  },
  {
    id: 5,
    title: 'Staff Data Engineer',
    client: 'Carrefour',
    status: 'completed',
    step: 5,
    candidates: { sourced: 22, selected: 5, placed: 2 },
    createdAt: '15 Déc 2024',
    deadline: '5 Jan 2025',
    tjmRange: '750-900€',
  },
  {
    id: 6,
    title: 'Data Engineer',
    client: 'LVMH',
    status: 'completed',
    step: 5,
    candidates: { sourced: 30, selected: 4, placed: 1 },
    createdAt: '10 Déc 2024',
    deadline: '28 Déc 2024',
    tjmRange: '550-700€',
  },
];

const statusConfig = {
  in_progress: { label: 'En cours', color: 'bg-blue-100 text-blue-700', icon: Loader2 },
  completed: { label: 'Terminée', color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  paused: { label: 'En pause', color: 'bg-amber-100 text-amber-700', icon: AlertCircle },
};

const stepNames = ['Sourcing', 'Analyse CV', 'Interviews', 'Analyse', 'Rapport'];

export default function MissionsPage() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto p-8 bg-gray-50">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">Missions</h1>
                <p className="text-gray-500 mt-1">{missions.length} missions au total</p>
              </div>
              <Link href="/">
                <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2">
                  <Plus className="w-4 h-4" />
                  Nouvelle mission
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
                <p className="text-sm text-blue-600 font-medium">En cours</p>
                <p className="text-2xl font-bold text-blue-700 mt-1">1</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 border-green-100">
                <p className="text-sm text-green-600 font-medium">Terminées</p>
                <p className="text-2xl font-bold text-green-700 mt-1">4</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100">
                <p className="text-sm text-amber-600 font-medium">En pause</p>
                <p className="text-2xl font-bold text-amber-700 mt-1">1</p>
              </Card>
              <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-100">
                <p className="text-sm text-purple-600 font-medium">Candidats placés</p>
                <p className="text-2xl font-bold text-purple-700 mt-1">5</p>
              </Card>
            </div>

            {/* Search */}
            <Card className="p-4">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input placeholder="Rechercher une mission..." className="pl-10" />
                </div>
                <Button variant="outline" className="gap-2">
                  <Filter className="w-4 h-4" />
                  Filtres
                </Button>
              </div>
            </Card>

            {/* Missions List */}
            <div className="space-y-4">
              {missions.map((mission, i) => {
                const status = statusConfig[mission.status as keyof typeof statusConfig];
                const StatusIcon = status.icon;
                const progressPercent = (mission.step / 5) * 100;

                return (
                  <motion.div
                    key={mission.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className="p-5 hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="flex items-start gap-5">
                        {/* Client Icon */}
                        <div className="w-14 h-14 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center shrink-0">
                          <Building2 className="w-7 h-7 text-indigo-600" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-semibold text-gray-900 text-lg">{mission.title}</h3>
                              <p className="text-gray-500">{mission.client}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={status.color}>
                                <StatusIcon className={`w-3 h-3 mr-1 ${mission.status === 'in_progress' ? 'animate-spin' : ''}`} />
                                {status.label}
                              </Badge>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          {/* Progress */}
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className="text-gray-500">Étape {mission.step}/5 - {stepNames[mission.step - 1]}</span>
                              <span className="font-medium text-indigo-600">{progressPercent}%</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all"
                                style={{ width: `${progressPercent}%` }}
                              />
                            </div>
                          </div>

                          {/* Stats */}
                          <div className="flex items-center gap-6 text-sm">
                            <div className="flex items-center gap-2 text-gray-500">
                              <Users className="w-4 h-4 text-gray-400" />
                              <span>{mission.candidates.sourced} sourcés</span>
                              <span className="text-gray-300">•</span>
                              <span>{mission.candidates.selected} sélectionnés</span>
                              <span className="text-gray-300">•</span>
                              <span className="font-medium text-green-600">{mission.candidates.placed} placés</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-500">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              <span>{mission.createdAt}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-500">
                              <Clock className="w-4 h-4 text-gray-400" />
                              <span>{mission.deadline}</span>
                            </div>
                            <Badge variant="outline" className="text-gray-600">
                              {mission.tjmRange}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
