import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export const NetworkStation = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const stationList = [
    {
      name: 'HN_BTS_0158',
      status: 'active',
      shortAdress: 'Hòa Lạc',
      alert: '',
      load: 72,
      cellAmount: 3,
    },
    {
      name: 'HN_BTS_0159',
      status: 'inactive',
      shortAdress: 'Hòa Lạc',
      alert: '',
      load: 72,
      cellAmount: 1,
    },
    {
      name: 'HN_BTS_0160',
      status: 'warning',
      shortAdress: 'Hòa Lạc',
      alert: '',
      load: 72,
      cellAmount: 2,
    },
    {
      name: 'HN_BTS_0161',
      status: 'active',
      shortAdress: 'Hòa Lạc',
      alert: '',
      load: 72,
      cellAmount: 2,
    },
    {
      name: 'HN_BTS_0162',
      status: 'active',
      shortAdress: 'Hòa Lạc',
      alert: '',
      load: 72,
      cellAmount: 6,
    },
  ];
  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="flex opacity-75 w-[320px] flex-col gap-2  p-2 rounded-md bg-background"
    >
      <CollapsibleTrigger className="bg-background py-1 px-2 rounded-lg text-left">
        <div className="flex items-center justify-between gap-4">
          <h4 className="grow text-sm font-semibold text-primary">
            Danh sách trạm 5G
          </h4>
          <ChevronRight className="size-4 data-[state=open]:rotate-90 text-primary" />
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent className="flex flex-col gap-2 data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up transition-all">
        <div className="rounded-md  px-4 py-2 font-mono text-sm text-primary">
          Trạm 1
        </div>

        <div className="rounded-md  px-4 py-2 font-mono text-sm text-primary">
          Trạm 2
        </div>

        <div className="rounded-md px-4 py-2 font-mono text-sm text-foreground">
          Trạm 3
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};
