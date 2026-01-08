import {
  Settings,
  Filter,
  CloudSun,
  LayoutGrid,
  CircleAlert,
} from 'lucide-react';
export const DockBar = () => {
  const menuItems = [
    { name: 'Cài đặt', icon: <Settings /> },
    { name: 'Lọc', icon: <Filter /> },
    { name: 'Thời tiết', icon: <CloudSun /> },
    { name: 'Danh mục', icon: <LayoutGrid /> },
    { name: 'Chú ý', icon: <CircleAlert /> },
  ];
  return (
    <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 bg-background rounded-md">
      <div className="flex items-center gap-3 bg-background rounded-md px-2 py-1 backdrop-blur-md shadow-lg text-sm">
        {menuItems.map((item) => {
          return (
            <button
              key={item.name}
              className="group flex w-20 flex-col  items-center justify-center px-2 py-1.5 transition text-primary hover:text-muted-foreground"
            >
              {item.icon}
              <span className="mt-1 text-xs transition group-hover:text-muted-foreground">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
