'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sidebar } from '@/components/layout/Sidebar';
import { Search, Filter, User, MapPin, Calendar, Briefcase, Star, MoreHorizontal, Mail, Phone, Linkedin } from 'lucide-react';

const candidates = [
  { id: 1, firstName: 'Thomas', lastName: 'Martin', title: 'Senior Data Engineer', location: 'Paris', experience: '8 ans', tjm: 650, skills: ['Python', 'Spark', 'AWS'], status: 'available', rating: 4.8, missions: 12, lastContact: '2 jours' },
  { id: 2, firstName: 'Marie', lastName: 'Bernard', title: 'Lead Data Engineer', location: 'Lyon', experience: '10 ans', tjm: 750, skills: ['Scala', 'Kafka', 'GCP'], status: 'in_mission', rating: 4.9, missions: 18, lastContact: '1 semaine' },
  { id: 3, firstName: 'Alexandre', lastName: 'Dubois', title: 'Data Engineer', location: 'Bordeaux', experience: '5 ans', tjm: 550, skills: ['Python', 'dbt', 'Snowflake'], status: 'available', rating: 4.6, missions: 7, lastContact: '3 jours' },
  { id: 4, firstName: 'Sophie', lastName: 'Laurent', title: 'Staff Data Engineer', location: 'Paris', experience: '12 ans', tjm: 850, skills: ['Python', 'Airflow', 'AWS'], status: 'available', rating: 5.0, missions: 24, lastContact: '1 jour' },
  { id: 5, firstName: 'Nicolas', lastName: 'Moreau', title: 'Senior Data Engineer', location: 'Nantes', experience: '7 ans', tjm: 620, skills: ['Python', 'Databricks', 'Azure'], status: 'in_mission', rating: 4.7, missions: 9, lastContact: '2 semaines' },
  { id: 6, firstName: 'Julie', lastName: 'Petit', title: 'Data Engineer', location: 'Toulouse', experience: '4 ans', tjm: 500, skills: ['SQL', 'Python', 'BigQuery'], status: 'available', rating: 4.5, missions: 5, lastContact: '5 jours' },
  { id: 7, firstName: 'Pierre', lastName: 'Durand', title: 'Lead Data Engineer', location: 'Paris', experience: '11 ans', tjm: 780, skills: ['Scala', 'Spark', 'Kafka'], status: 'unavailable', rating: 4.9, missions: 21, lastContact: '1 mois' },
  { id: 8, firstName: 'Camille', lastName: 'Leroy', title: 'Senior Data Engineer', location: 'Lille', experience: '6 ans', tjm: 580, skills: ['Python', 'Terraform', 'AWS'], status: 'available', rating: 4.4, missions: 8, lastContact: '4 jours' },
];

const statusConfig = {
  available: { label: 'Disponible', color: 'bg-green-100 text-green-700' },
  in_mission: { label: 'En mission', color: 'bg-blue-100 text-blue-700' },
  unavailable: { label: 'Indisponible', color: 'bg-gray-100 text-gray-700' },
};

export default function CandidatesPage() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto p-8 bg-gray-50">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">Candidats</h1>
                <p className="text-gray-500 mt-1">3,547 experts dans la communauté</p>
              </div>
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 gap-2">
                <User className="w-4 h-4" />
                Ajouter un candidat
              </Button>
            </div>

            {/* Search & Filters */}
            <Card className="p-4">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input placeholder="Rechercher par nom, compétence, ville..." className="pl-10" />
                </div>
                <Button variant="outline" className="gap-2">
                  <Filter className="w-4 h-4" />
                  Filtres
                </Button>
              </div>
              <div className="flex gap-2 mt-3">
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Python</Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Spark</Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">AWS</Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Paris</Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">Disponible</Badge>
              </div>
            </Card>

            {/* Candidates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {candidates.map((candidate, i) => {
                const status = statusConfig[candidate.status as keyof typeof statusConfig];
                return (
                  <motion.div
                    key={candidate.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="p-5">
                        {/* Header */}
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-14 h-14 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center">
                            <span className="text-lg font-semibold text-indigo-600">
                              {candidate.firstName[0]}{candidate.lastName[0]}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 text-lg">
                              {candidate.firstName} {candidate.lastName}
                            </h3>
                            <p className="text-gray-500 text-sm">{candidate.title}</p>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>

                        {/* Status & Rating */}
                        <div className="flex items-center gap-2 mb-4">
                          <Badge className={status.color}>{status.label}</Badge>
                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            <span className="font-medium">{candidate.rating}</span>
                            <span className="text-gray-400">({candidate.missions} missions)</span>
                          </div>
                        </div>

                        {/* Skills */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {candidate.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs bg-gray-50">
                              {skill}
                            </Badge>
                          ))}
                        </div>

                        {/* Meta */}
                        <div className="grid grid-cols-2 gap-2 text-sm text-gray-500 pt-4 border-t">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            {candidate.location}
                          </div>
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-gray-400" />
                            {candidate.experience}
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            {candidate.lastContact}
                          </div>
                          <div className="flex items-center gap-2 font-semibold text-gray-900">
                            {candidate.tjm}€/j
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2 mt-4 pt-4 border-t">
                          <Button variant="outline" size="sm" className="flex-1 gap-1">
                            <Mail className="w-3 h-3" />
                            Email
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1 gap-1">
                            <Phone className="w-3 h-3" />
                            Appeler
                          </Button>
                          <Button variant="outline" size="sm" className="gap-1">
                            <Linkedin className="w-3 h-3" />
                          </Button>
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
