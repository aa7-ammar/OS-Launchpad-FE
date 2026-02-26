import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useQuery } from '@tanstack/react-query';
import { badgesApi } from '@/lib/api';
import { Lock, Trophy, Star } from 'lucide-react';

export default function BadgeShowcase() {
  const { data: badges } = useQuery({
    queryKey: ['badges'],
    queryFn: badgesApi.getBadges,
  });

  const getRarityColor = (rarity: string) => {
    const colors = {
      common: 'bg-gray-500/10 text-gray-600 border-gray-500/20',
      uncommon: 'bg-green-500/10 text-green-600 border-green-500/20',
      rare: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      epic: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      legendary: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20'
    };
    return colors[rarity as keyof typeof colors] || colors.common;
  };

  return (
    <div className="space-y-6">
      {/* Level Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-500" />
            Level Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">Level {badges?.level || 1}</span>
              <span className="text-sm text-muted-foreground">
                {badges?.points || 0} / {badges?.nextLevelPoints || 1500} XP
              </span>
            </div>
            
            <Progress 
              value={((badges?.points || 0) / (badges?.nextLevelPoints || 1500)) * 100} 
              className="h-2"
            />
            
            <p className="text-sm text-muted-foreground">
              {(badges?.nextLevelPoints || 1500) - (badges?.points || 0)} XP to next level
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Earned Badges */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Earned Badges ({badges?.earned?.length || 0})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {badges?.earned?.map((badge: any) => (
              <div
                key={badge.id}
                className="flex items-center space-x-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer group"
              >
                <div className="text-3xl group-hover:scale-110 transition-transform">
                  {badge.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold">{badge.name}</h4>
                    <Badge className={`text-xs ${getRarityColor(badge.rarity)}`}>
                      {badge.rarity}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{badge.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Earned {new Date(badge.earnedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Available Badges */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-muted-foreground" />
            Available Badges ({badges?.available?.length || 0})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {badges?.available?.map((badge: any) => (
              <div
                key={badge.id}
                className="flex items-center space-x-4 p-4 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors cursor-pointer group opacity-75"
              >
                <div className="text-3xl grayscale group-hover:grayscale-0 transition-all">
                  {badge.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold">{badge.name}</h4>
                    <Badge className={`text-xs ${getRarityColor(badge.rarity)}`}>
                      {badge.rarity}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{badge.description}</p>
                  
                  {badge.progress !== undefined && (
                    <div className="mt-2 space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>{badge.progress} / {badge.target}</span>
                        <span>{Math.round((badge.progress / badge.target) * 100)}%</span>
                      </div>
                      <Progress value={(badge.progress / badge.target) * 100} className="h-1" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
