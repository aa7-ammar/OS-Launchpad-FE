import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';
import { contributionsApi } from '@/lib/api';

interface HeatmapData {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export default function ContributionHeatmap() {
  const { data: contributions } = useQuery({
    queryKey: ['contributions'],
    queryFn: contributionsApi.getContributions,
  });

  // Generate fallback mock data (if API fails)
  const generateHeatmapData = (): HeatmapData[] => {
    const data: HeatmapData[] = [];
    const today = new Date();

    for (let i = 364; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      const count = Math.floor(Math.random() * 8);
      const level =
        count === 0
          ? 0
          : Math.min(Math.floor(count / 2) + 1, 4) as 0 | 1 | 2 | 3 | 4;

      data.push({
        date: date.toISOString().split('T')[0],
        count,
        level
      });
    }
    return data;
  };

  /* ---------------------------------------------
     🔥 FIX #1: Always normalize GitHub data
     GitHub calendar does NOT include `level`.
  --------------------------------------------- */
  const rawData = contributions?.heatmap ?? generateHeatmapData();

  const normalized: HeatmapData[] = rawData
    .map((day: any) => {
      const level =
        day.count === 0 ? 0 :
        day.count < 2 ? 1 :
        day.count < 4 ? 2 :
        day.count < 7 ? 3 : 4;

      return {
        date: day.date,
        count: day.count,
        level
      };
    });

  /* ---------------------------------------------
     🔥 FIX #2: Trim to exactly 365 days
     GitHub sometimes returns 371 days
  --------------------------------------------- */
  const heatmapData = normalized.slice(-365);

  /* ---------------------------------------------
     🔥 FIX #3: Group days into weeks
  --------------------------------------------- */
  const weeks: HeatmapData[][] = [];
  for (let i = 0; i < heatmapData.length; i += 7) {
    weeks.push(heatmapData.slice(i, i + 7));
  }

  const getLevelClass = (level: number) => {
    const classes = {
      0: 'bg-muted/30',
      1: 'bg-green-200',
      2: 'bg-green-400',
      3: 'bg-green-600',
      4: 'bg-green-800'
    };
    return classes[level as keyof typeof classes];
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🔥 Contribution Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">

          {/* Grid */}
          <div className="flex gap-1 overflow-x-auto pb-2">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1 min-w-[12px]">
                {week.map((day, dayIndex) => (
                  <div
                    key={`${weekIndex}-${dayIndex}`}
                    className={`
                      w-3 h-3 rounded-sm cursor-pointer transition-all duration-200 hover:scale-110
                      ${getLevelClass(day.level)}
                    `}
                    title={`${day.date}: ${day.count} contributions`}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Less</span>
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map(level => (
                <div
                  key={level}
                  className={`w-3 h-3 rounded-sm ${getLevelClass(level)}`}
                />
              ))}
            </div>
            <span>More</span>
          </div>

          {/* Total */}
          <div className="text-center pt-2">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">
                {contributions?.totalContributions || 0}
              </strong>{' '}
              contributions in the last year
            </p>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
