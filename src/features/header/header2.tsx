import { Button } from '@/components/ui/button';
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
              {/* Main title */}
              <div className="absolute inset-x-0 mx-auto flex grow justify-center">
                <div className="pointer-events-auto flex items-center gap-2">
                  <Radar size={48} />
                  <h1 className="text-4xl font-bold font-sans">UTM QUỐC GIA</h1>
                </div>
              </div>
              {/* Right tool */}
              <div className="pointer-events-auto relative mr-4 flex items-center justify-between space-x-4 text-sm xl:space-x-8">
                <span className="items-baseline space-x-1 text-primary flex">
                  <time className="text-base">09:34</time>
                  <span className="text-xs">UTC + 07</span>
                </span>
                <div className="w-auto">
                  <InputGroup className="outline-none focus:outline-none bg-primary focus-visible:bg-primary focus:bg-primary dark:bg-primary">
                    <InputGroupInput
                      placeholder="Tìm kiếm chuyến bay"
                      data-slot="input-group-control"
                      className="bg-primary focus-visible:bg-primary focus:bg-primary "
                    />
                    <InputGroupAddon align="inline-end">
                      <div className=" text-primary-foreground flex size-4 items-center justify-center">
                        <Search />
                      </div>
                    </InputGroupAddon>
                  </InputGroup>
                </div>
                <div className="relative flex items-center">
                  <Button
                    variant="ghost"
                    className="py-0 px-0 text-xl [&_svg]:h-6 [&_svg]:w-6 hover:bg-transparent focus-visible:bg-transparent"
                  >
                    <User />
                  </Button>
                </div>
              </div>
              <div className="pointer-events-auto flex items-center justify-center size-10 mx-1">
                <Button
                  variant="ghost"
                  size="icon-lg"
                  className="py-0 px-0 text-xl [&_svg]:h-6 [&_svg]:w-6 hover:bg-transparent focus-visible:bg-transparent"
                >
                  <Menu />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
