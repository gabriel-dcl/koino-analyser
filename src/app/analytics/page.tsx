'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sidebar } from '@/components/layout/Sidebar';
import { TrendingUp, TrendingDown, Users, Briefcase, Clock, CheckCircle2, Target, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const monthlyData = [
  { month: 'Jan', missions: 12, placements: 8 },
  { month: 'Fév', missions: 15, placements: 11 },
  { month: 'Mar', missions: 18, placements: 14 },
  { month: 'Avr', missions: 14, placements: 10 },
  { month: 'Mai', missions: 22, placements: 18 },
  { month: 'Juin', missions: 28, placements: 24 },
  { month: 'Juil', missions: 25, placements: 20 },
  { month: 'Août', missions: 16, placements: 12 },
  { month: 'Sep', missions: 30, placements: 26 },
  { month: 'Oct', missions: 35, placements: 29 },
  { month: 'Nov', missions: 32, placements: 27 },
  { month: 'Déc', missions: 28, placements: 23 },
];

const skillsDemand = [
  { name: 'Python', value: 35, color: '#6366f1' },
  { name: 'Spark', value: 25, color: '#8b5cf6' },
  { name: 'AWS', value: 20, color: '#a855f7' },
  { name: 'SQL', value: 12, color: '#d946ef' },
  { name: 'Autres', value: 8, color: '#e5e7eb' },
];

const timeToHire = [
  { week: 'S1', days: 18 },
  { week: 'S2', days: 15 },
  { week: 'S3', days: 12 },
  { week: 'S4', days: 14 },
  { week: 'S5', days: 10 },
  { week: 'S6', days: 8 },
  { week: 'S7', days: 9 },
  { week: 'S8', days: 7 },
];

const topClients = [
  { name: 'BNP Paribas', missions: 24, revenue: '312k€' },
  { name: 'Société Générale', missions: 18, revenue: '245k€' },
  { name: 'Cofidis', missions: 15, revenue: '198k€' },
  { name: 'AXA', missions: 12, revenue: '156k€' },
  { name: 'Carrefour', missions: 10, revenue: '134k€' },
];

const stats = [
  { label: 'Missions actives', value: '47', change: '+12%', trend: 'up', icon: Briefcase, color: 'from-blue-500 to-indigo-500' },
  { label: 'Candidats placés', value: '156', change: '+23%', trend: 'up', icon: Users, color: 'from-green-500 to-emerald-500' },
  { label: 'Temps moyen', value: '8.5j', change: '-18%', trend: 'down', icon: Clock, color: 'from-purple-500 to-pink-500' },
  { label: 'Taux de succès', value: '87%', change: '+5%', trend: 'up', icon: Target, color: 'from-orange-500 to-amber-500' },
];

export default function AnalyticsPage() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto p-8 bg-gray-50">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Analytics</h1>
              <p className="text-gray-500 mt-1">Vue d'ensemble de votre activité</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="p-5 overflow-hidden relative">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                        <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                        <div className="flex items-center gap-1 mt-2">
                          {stat.trend === 'up' ? (
                            <TrendingUp className="w-4 h-4 text-green-500" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-green-500" />
                          )}
                          <span className="text-sm font-medium text-green-600">{stat.change}</span>
                          <span className="text-sm text-gray-400">vs mois dernier</span>
                        </div>
                      </div>
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              {/* Missions & Placements */}
              <Card className="col-span-2 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Missions & Placements</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                    <Tooltip />
                    <Bar dataKey="missions" fill="#6366f1" radius={[4, 4, 0, 0]} name="Missions" />
                    <Bar dataKey="placements" fill="#22c55e" radius={[4, 4, 0, 0]} name="Placements" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Skills Demand */}
              <Card className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Compétences demandées</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={skillsDemand}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {skillsDemand.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap gap-2 mt-4 justify-center">
                  {skillsDemand.map((skill) => (
                    <div key={skill.name} className="flex items-center gap-1.5 text-sm">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: skill.color }} />
                      <span className="text-gray-600">{skill.name}</span>
                      <span className="text-gray-400">{skill.value}%</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {/* Time to Hire */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Temps de recrutement</h3>
                  <Badge className="bg-green-100 text-green-700">-45% vs Q1</Badge>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={timeToHire}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                    <Tooltip />
                    <Line type="monotone" dataKey="days" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6', strokeWidth: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              {/* Top Clients */}
              <Card className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Top Clients</h3>
                <div className="space-y-4">
                  {topClients.map((client, i) => (
                    <div key={client.name} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-sm font-semibold text-gray-600">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{client.name}</p>
                        <p className="text-sm text-gray-500">{client.missions} missions</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{client.revenue}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
