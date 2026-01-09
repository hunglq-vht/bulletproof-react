import { Card } from '@/components/ui/card';
import {
  CollapsibleContent,
  Collapsible,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
// import { Collapsible, CollapsibleTrigger } from '@radix-ui/react-collapsible';
import {
  Cloud,
  CloudRain,
  Signal,
  Sun,
  Droplet,
  Wind,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { useState } from 'react';

export const WeatherCondition = () => {
  const [isOpen, steIsOpen] = useState<boolean>(true);
  const hourlyForecast = [
    { time: 'Now', icon: Sun, temp: 26, rain: 0, wind: 4 },
    { time: '15:00', icon: Sun, temp: 25, rain: 0, wind: 7 },
    { time: '16:00', icon: Cloud, temp: 23, rain: 0, wind: 8 },
    { time: '17:00', icon: Cloud, temp: 20, rain: 20, wind: 8.5 },
    { time: '18:00', icon: Cloud, temp: 18, rain: 40, wind: 8.8 },
  ];

  const weeklyForecast = [
    { day: 'T6', rain: 40, wind: 7, icon: Cloud, high: 29, low: 16 },
    { day: 'T7', rain: 32, wind: 7.2, icon: Sun, high: 28, low: 13 },
    // { day: 'CN', rain: 20, wind: 6.1, icon: Cloud, high: 26, low: 16 },
    // { day: 'T2', rain: 0, wind: 6.3, icon: Sun, high: 19, low: 13 },
    // { day: 'T3', rain: 0, wind: 5, icon: Cloud, high: 18, low: 12 },
    // { day: 'T4', rain: 0, wind: 5.6, icon: Sun, high: 18, low: 14 },
    // { day: 'T5', rain: 0, wind: 4, icon: Cloud, high: 19, low: 14 },
  ];

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={steIsOpen}
      className="flex w-[320px] opacity-75 flex-col gap-2 p-2 rounded-md bg-background"
    >
      <CollapsibleTrigger className="bg-background py-1 px-2 rounded-lg">
        <div className="flex items-start justify-between text-primary">
          <div className="flex flex-col items-start">
            {isOpen ? (
              <h1 className="text-xl font-medium">{`Hòa Lạc`}</h1>
            ) : (
              <h4 className="grow text-sm font-semibold text-primary">
                Thời tiết
              </h4>
            )}
            {isOpen && (
              <p className="text-xs opacity-90">Thứ 6, 9 Th 1, 14:28</p>
            )}
          </div>
          {isOpen ? (
            <ChevronDown className="size-4" />
          ) : (
            <ChevronRight className="size-4 " />
          )}
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent className="flex flex-col gap-2 data-[state=open]:p-2 data-[state=closed]:p-0">
        {/* Current Temperature */}
        <div className="flex items-center justify-between text-primary py-2">
          <div className="flex items-center gap-3">
            <Wind className="w-12 h-12" strokeWidth={1.5} />
            <div className="text-4xl font-light whitespace-nowrap inline-flex items-center">
              1.4 m/s
            </div>
          </div>
          <div className="text-right text-lg">
            <div>29℃</div>
            <div className="opacity-75">16℃</div>
          </div>
        </div>

        {/* Hourly Forecast */}
        <Card className="bg-background border backdrop-blur-sm rounded-3xl p-4 shadow-lg">
          <div className="grid grid-cols-5 gap-2">
            {hourlyForecast.map((hour, index) => {
              const Icon = hour.icon;
              return (
                <div
                  key={`hour_${index}`}
                  className="flex flex-col items-center gap-2 text-center"
                >
                  <span className="text-xs text-primary font-medium">
                    {hour.time}
                  </span>
                  <Icon className="w-8 h-8 text-amber-400 " strokeWidth={1.5} />
                  <div className="text-xs text-blue-400 font-medium">
                    {hour.rain}%
                  </div>

                  <div className="text-xs text-primary">{hour.wind}m/s</div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="bg-background border backdrop-blur-sm rounded-3xl p-4 shadow-log">
          <div className="space-y-3">
            {weeklyForecast.map((day, index) => {
              const Icon = day.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-2 justify-between"
                >
                  <div className="w-12 text-sm font-medium text-primary">
                    {day.day}
                  </div>
                  <div className="flex items-center gap-4 flex-1">
                    <div className="flex items-center gap-2 text-xs text-primary">
                      <Droplet className="w-3 h-3" />
                      <span>{day.rain}%</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-primary">
                      <div className="w-3 h-3 flex items-center justify-center">
                        <div className="w-2 h-2 border border-gray-400 rounded-full"></div>
                      </div>
                      <span>{`${day.wind}m/s`}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Icon
                      className="w-6 h-6 text-amber-400"
                      strokeWidth={1.5}
                    />
                    <div className="text-sm font-semibold text-primary w-16 text-right">
                      {`${day.low}°`}/{`${day.high}°`}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </CollapsibleContent>
    </Collapsible>
  );

  return (
    <div className="w-full  bg-background rounded-lg shadow-xl p-6 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between text-primary">
        <div>
          <h1 className="text-xl font-medium">Hòa Lạc</h1>
          <p className="text-xs opacity-90">Thứ 6, 9 Th 1, 14:28</p>
        </div>
      </div>

      {/* Current Temperature */}
      <div className="flex items-center justify-between text-primary py-2">
        <div className="flex items-center gap-3">
          <Wind className="w-12 h-12" strokeWidth={1.5} />
          <div className="text-4xl font-light whitespace-nowrap inline-flex items-center">
            1.4 m/s
          </div>
        </div>
        <div className="text-right text-lg">
          <div>29℃</div>
          <div className="opacity-75">16℃</div>
        </div>
      </div>

      {/* Hourly Forecast */}
      <Card className="bg-background border backdrop-blur-sm rounded-3xl p-4 shadow-lg">
        <div className="grid grid-cols-5 gap-2">
          {hourlyForecast.map((hour, index) => {
            const Icon = hour.icon;
            return (
              <div
                key={`hour_${index}`}
                className="flex flex-col items-center gap-2 text-center"
              >
                <span className="text-xs text-primary font-medium">
                  {hour.time}
                </span>
                <Icon className="w-8 h-8 text-amber-400 " strokeWidth={1.5} />
                <div className="text-xs text-blue-400 font-medium">
                  {hour.rain}%
                </div>

                <div className="text-xs text-primary">{hour.wind}m/s</div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="bg-background border backdrop-blur-sm rounded-3xl p-4 shadow-log">
        <div className="space-y-3">
          {weeklyForecast.map((day, index) => {
            const Icon = day.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-2 justify-between"
              >
                <div className="w-12 text-sm font-medium text-primary">
                  {day.day}
                </div>
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex items-center gap-2 text-xs text-primary">
                    <Droplet className="w-3 h-3" />
                    <span>{day.rain}%</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-primary">
                    <div className="w-3 h-3 flex items-center justify-center">
                      <div className="w-2 h-2 border border-gray-400 rounded-full"></div>
                    </div>
                    <span>{`${day.wind}m/s`}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Icon className="w-6 h-6 text-amber-400" strokeWidth={1.5} />
                  <div className="text-sm font-semibold text-primary w-16 text-right">
                    {`${day.low}°`}/{`${day.high}°`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};
