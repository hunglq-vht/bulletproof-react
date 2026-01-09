import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group';
import { Search, User, Menu, Radar } from 'lucide-react';

export const AppHeader2 = () => {
  return (
    <>
      <header className="absolute w-full h-16 z-20  p-px bg-gradient-to-b from-background to-transparent">
        <div className="bg-background rounded-[calc(1.5rem - 1px)]"></div>
      </header>
      <div className="relative">
        <div className="absolute left-0 top-0 z-20 flex w-full">
          <div className="pointer-events-none flex w-full items-center justify-between">
            <div className="absolute top-0 w-full hidden"></div>
            <div className="relative flex h-16 w-full items-center justify-end mt-1.5">
              <div className="absolute inset-x-0 mx-auto flex grow justify-center">
                <div className="pointer-events-auto flex items-center gap-2">
                  <Radar size={48} />
                  <h1 className="text-4xl font-bold font-sans">UTM QUỐC GIA</h1>
                </div>
              </div>
              <div className="pointer-events-auto relative mr-4 flex items-center justify-between space-x-4 text-sm xl:space-x-8">
                <span className="items-baseline space-x-1 text-primary flex">
                  <time className="text-base">09:34</time>
                  <span className="text-xs">UTC + 07</span>
                </span>
                <div className="w-auto">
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
                </div>
                <div className="relative flex items-center">
                  <User size={32} />
                </div>
              </div>

              <div className="pointer-events-auto flex items-center justify-center size-10 mx-1">
                <Menu size={32} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
