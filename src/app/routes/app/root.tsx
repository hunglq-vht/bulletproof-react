import { Outlet } from 'react-router';

import { DashboardLayout } from '@/components/layouts';
import { SidebarProvider } from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/sonner';

export const ErrorBoundary = () => {
  return <div>Something went wrong!</div>;
};

const AppRoot = () => {
  return (
    <SidebarProvider>
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
      <Toaster />
    </SidebarProvider>
  );
};

export default AppRoot;
