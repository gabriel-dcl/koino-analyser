'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useDemo } from '@/contexts/DemoContext';
import { Sparkles } from 'lucide-react';

export function SetupModal() {
  const { isSetupComplete, completeSetup } = useDemo();
  const [missionName, setMissionName] = useState('Data Engineer Senior');
  const [clientName, setClientName] = useState('Cofidis');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (missionName.trim() && clientName.trim()) {
      completeSetup(missionName.trim(), clientName.trim());
    }
  };

  return (
    <Dialog open={!isSetupComplete}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <DialogTitle className="text-xl">Configuration de la démo</DialogTitle>
              <DialogDescription>
                Personnalisez la mission pour votre présentation
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="mission">Nom de la mission</Label>
            <Input
              id="mission"
              value={missionName}
              onChange={(e) => setMissionName(e.target.value)}
              placeholder="Ex: Data Engineer Senior"
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="client">Nom du client</Label>
            <Input
              id="client"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Ex: Cofidis"
              className="h-11"
            />
          </div>

          <Button type="submit" className="w-full h-11 bg-indigo-600 hover:bg-indigo-700">
            Lancer la démo
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
