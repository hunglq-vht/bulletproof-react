import { Home, PanelLeft, Folder, Users, User2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, useNavigate, useNavigation } from 'react-router';
import { toast } from 'sonner';

import logo from '@/assets/logo.svg';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/ui/drawer';
import { paths } from '@/config/paths';
import { DockBar } from '@/features/dockBar/components/dock-bar';
import { AppHeader } from '@/features/header/app-header';
import { AppHeader2 } from '@/features/header/header2';
import { MapComponent } from '@/features/map/components/map-component';
import { NetworkStation } from '@/features/networkStations/components/network-station';
import { StationPanel } from '@/features/networkStations/components/station-panel';
import { WeatherCondition } from '@/features/weather/component/weather-condition';
import { ROLES } from '@/lib/authorization';
import { cn } from '@/utils/cn';

import { AppSidebar } from '../app-sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown';
import { Link } from '../ui/link';

type SideNavigationItem = {
  name: string;
  to: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => JSX.Element;
};

const Logo = () => {
  return (
    <Link className="flex items-center text-white" to={paths.home.getHref()}>
      <img className="h-8 w-auto" src={logo} alt="Workflow" />
      <span className="text-sm font-semibold text-white">
        Bulletproof React
      </span>
    </Link>
  );
};

const Progress = () => {
  const { state, location } = useNavigation();

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
  }, [location?.pathname]);

  useEffect(() => {
    if (state === 'loading') {
      const timer = setInterval(() => {
        setProgress((oldProgress) => {
          if (oldProgress === 100) {
            clearInterval(timer);
            return 100;
          }
          const newProgress = oldProgress + 10;
          return newProgress > 100 ? 100 : newProgress;
        });
      }, 300);

      return () => {
        clearInterval(timer);
      };
    }
  }, [state]);

  if (state !== 'loading') {
    return null;
  }

  return (
    <div
      className="fixed left-0 top-0 h-1 bg-blue-500 transition-all duration-200 ease-in-out"
      style={{ width: `${progress}%` }}
    ></div>
  );
};

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();

  useEffect(() => {
    toast.warning('DJI Mavic 3 Pro - UAS130596 vi phạm hành lang bay', {
      description: 'Vị trí: Rd20 CNC Hòa Lạc',
    });
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted-foreground">
      <AppHeader2 />

      <aside className="absolute left-4 top-5 z-20 flex w-80 flex-col gap-3">
        <WeatherCondition />
        {/* <NetworkStation /> */}

        <StationPanel />
      </aside>
      <DockBar />
      <MapComponent />
    </div>
  );
}
