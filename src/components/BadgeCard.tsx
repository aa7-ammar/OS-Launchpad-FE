import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Lock } from 'lucide-react';

interface BadgeCardProps {
  badge: {
    id: string;
    name: string;
    description: string;
    icon: string;
    tier: 'bronze' | 'silver' | 'gold' | 'platinum';
    earned: boolean;
    earnedDate?: string;
    progress?: number;
  };
}

export default function BadgeCard({ badge }: BadgeCardProps) {
  const tierColors = {
    bronze: 'from-amber-600 to-amber-800',
    silver: 'from-slate-400 to-slate-600',
    gold: 'from-yellow-400 to-yellow-600',
    platinum: 'from-purple-400 to-purple-600',
  };

  const tierGlows = {
    bronze: 'shadow-amber-500/20',
    silver: 'shadow-slate-500/20',
    gold: 'shadow-yellow-500/30',
    platinum: 'shadow-purple-500/30',
  };

  return (
    <Card className={`transition-all hover:scale-105 ${badge.earned ? `hover:shadow-xl ${tierGlows[badge.tier]}` : 'opacity-60'}`}>
      <CardContent className="p-6 text-center space-y-4">
        <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center ${
          badge.earned 
            ? `bg-gradient-to-br ${tierColors[badge.tier]} shadow-lg` 
            : 'bg-muted'
        }`}>
          {badge.earned ? (
            <Award className="h-10 w-10 text-white" />
          ) : (
            <Lock className="h-10 w-10 text-muted-foreground" />
          )}
        </div>

        <div className="space-y-1">
          <h3 className="font-semibold">{badge.name}</h3>
          <p className="text-xs text-muted-foreground">{badge.description}</p>
        </div>

        <div className="flex justify-center">
          <Badge variant={badge.earned ? 'default' : 'secondary'} className="capitalize">
            {badge.tier}
          </Badge>
        </div>

        {badge.earned && badge.earnedDate && (
          <p className="text-xs text-muted-foreground">Earned {badge.earnedDate}</p>
        )}

        {!badge.earned && badge.progress !== undefined && (
          <div className="space-y-1">
            <div className="w-full bg-secondary rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all" 
                style={{ width: `${badge.progress}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">{badge.progress}% complete</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
