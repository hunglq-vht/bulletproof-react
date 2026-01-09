/* eslint-disable import/order */
// eslint-disable-next-line check-file/folder-naming-convention
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

import {
  Activity,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Radio,
  Zap,
} from 'lucide-react';
import { useState } from 'react';

export const StationPanel = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const [stations] = useState([
    {
      id: '5G-001',
      name: 'Downtown Central',
      location: 'District 1',
      status: 'operational',
      devices: 1247,
      uptime: '99.8%',
      power: '85%',
    },
    {
      id: '5G-002',
      name: 'Tech Park North',
      location: 'District 2',
      status: 'operational',
      devices: 892,
      uptime: '99.9%',
      power: '78%',
    },
    {
      id: '5G-003',
      name: 'Airport Terminal',
      location: 'Tan Binh',
      status: 'warning',
      devices: 2103,
      uptime: '98.2%',
      power: '92%',
    },
    {
      id: '5G-004',
      name: 'University Campus',
      location: 'District 7',
      status: 'operational',
      devices: 1567,
      uptime: '99.5%',
      power: '81%',
    },
    {
      id: '5G-005',
      name: 'Harbor District',
      location: 'District 4',
      status: 'maintenance',
      devices: 0,
      uptime: '95.1%',
      power: '0%',
    },
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? stations.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === stations.length - 1 ? 0 : prev + 1));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'maintenance':
        return 'bg-blue-500';
      case 'offline':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const station = stations[currentIndex];
  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="flex w-[320px] flex-col gap-2 rounded-md bg-background p-2 opacity-75"
    >
      <CollapsibleTrigger className="rounded-lg bg-background px-2 py-1 text-left">
        <div className="flex items-center justify-between gap-4">
          <h4 className="grow text-sm font-semibold text-primary">
            Danh sách trạm 5G
          </h4>
          <ChevronRight className="size-4 text-primary data-[state=open]:rotate-90" />
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="overflow-hidden rounded-lg border border-slate-700 bg-background">
          <div className="border-b border-slate-700 bg-background p-2">
            <div className="mb-0.5 flex items-start justify-between">
              <h2 className="text-sm font-bold text-primary">{station.name}</h2>
              <span
                className={`${getStatusColor(station.status)} size-2 rounded-full`}
              ></span>
            </div>
            <p className="text-xs text-accent-foreground">{station.id}</p>
          </div>

          <div className="space-y-2 p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="text-blue-400" size={14} />
                <span className="text-xs text-slate-400">Location</span>
              </div>
              <span className="text-xs font-medium text-white">
                {station.location}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="text-green-400" size={14} />
                <span className="text-xs text-slate-400">Devices</span>
              </div>
              <span className="text-xs font-medium text-white">
                {station.devices}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Radio className="text-purple-400" size={14} />
                <span className="text-xs text-slate-400">Uptime</span>
              </div>
              <span className="text-xs font-medium text-green-400">
                {station.uptime}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="text-yellow-400" size={14} />
                <span className="text-xs text-slate-400">Power</span>
              </div>
              <span className="text-xs font-medium text-white">
                {station.power}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-1.5 flex items-center justify-between">
          <button
            onClick={handlePrevious}
            className="rounded-lg border border-slate-700 bg-background p-2 text-primary transition-colors hover:bg-slate-700"
          >
            <ChevronLeft size={16} />
          </button>

          <span className="text-sm font-medium text-slate-400">
            {currentIndex + 1} of {stations.length}
          </span>

          <button
            onClick={handleNext}
            className="rounded-lg border border-slate-700 bg-background p-2 text-primary transition-colors hover:bg-slate-700"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};
