import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group';
import { Radar } from 'lucide-react';
import { Search, UserSquare } from 'lucide-react';
export const AppHeader = () => {
  return (
    <>
      <header className="absolute w-full h-16 z-20  p-px bg-gradient-to-b from-background to-transparent">
        <div className="bg-background rounded-[calc(1.5rem - 1px)]"></div>
      </header>

      <div className="absolute z-20 top-1 right-1 h-16 items-center flex gap-2">
        <h4 className="text-primary font-semibold">11:11 UTC</h4>
        <InputGroup className="outline-none">
          <InputGroupInput
            placeholder="Tìm kiếm chuyến bay"
            className="bg-primary outline-none"
          />
          <InputGroupAddon align="inline-end">
            <div className=" text-primary flex size-4 items-center justify-center">
              <Search />
            </div>
          </InputGroupAddon>
        </InputGroup>
        <UserSquare size={48} className="text-primary" />
      </div>

      <div className="absolute top-1 left-1/2 -translate-x-1/2 z-20 h-16  items-center">
        <div className="flex h-full w-full gap-3 justify-between">
          {/* <div className="flex items-center gap-2">
            <CloudSun size={24} />
          </div> */}
          <div className="flex items-center gap-2">
            <Radar size={48} />
            <h1 className=" font-sans  text-4xl font-bold">UTM QUỐC GIA</h1>
          </div>
        </div>
      </div>
    </>
  );
};
