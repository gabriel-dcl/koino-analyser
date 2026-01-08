'use client';

import { cn } from '@/lib/utils';
import { LayoutDashboard, Users, BarChart3, Plus } from 'lucide-react';
import { useDemo } from '@/contexts/DemoContext';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { icon: LayoutDashboard, label: 'Missions', href: '/missions' },
  { icon: Users, label: 'Candidats', href: '/candidates' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
];

export function Sidebar() {
  const { resetDemo } = useDemo();
  const pathname = usePathname();

  const handleNewMission = () => {
    resetDemo();
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200/50">
            <span className="text-white font-bold text-lg">K</span>
          </div>
          <div>
            <h1 className="font-semibold text-gray-900">Koïno</h1>
            <p className="text-xs text-gray-500">Talent Platform</p>
          </div>
        </Link>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (pathname === '/' && item.href === '/missions');
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* New Mission Button */}
      <div className="p-4 border-t border-gray-200">
        <Button
          className="w-full justify-start gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
          onClick={handleNewMission}
        >
          <Plus className="w-4 h-4" />
          Nouvelle mission
        </Button>
      </div>
    </aside>
  );
}
