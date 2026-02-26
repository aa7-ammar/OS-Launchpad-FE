import { useQuery } from '@tanstack/react-query';
import { Flame, Award, TrendingUp, Target, Calendar, Users } from 'lucide-react';
import Layout from '@/components/Layout';
import StatCard from '@/components/StatCard';
import IssueCard from '@/components/IssueCard';
import ContributionHeatmap from '../components/ContributionHeatMap';
import BadgeShowcase from '../components/BadgeShowCase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { issuesApi, badgesApi, contributionsApi } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  
  const { data: issues } = useQuery({
    queryKey: ['recommended-issues'],
    queryFn: () => issuesApi.getIssues({ page: 1 }),
  });

  const { data: badges } = useQuery({
    queryKey: ['badges'],
    queryFn: badgesApi.getBadges,
  });

  const { data: contributions } = useQuery({
    queryKey: ['contributions'],
    queryFn: contributionsApi.getContributions,
  });

  const stats = {
    streak: contributions?.currentStreak || 0,
    totalBadges: badges?.earned?.length || 0,
    points: badges?.points || 0,
    activeGoals: 3,
    totalContributions: contributions?.totalContributions || 0,
    monthlyContributions: contributions?.monthlyStats?.[0]?.contributions || 0,
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">
            Welcome back, {user?.name || 'Developer'}! 👋
          </h1>
          <p className="text-muted-foreground text-lg">
            Here's your open source contribution overview
          </p>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Current Streak"
            value={stats.streak}
            icon={Flame}
            variant="primary"
            suffix=" days"
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Total Badges"
            value={stats.totalBadges}
            icon={Award}
            variant="accent"
          />
          <StatCard
            title="Contribution Points"
            value={stats.points}
            icon={TrendingUp}
            variant="success"
            trend={{ value: 8, isPositive: true }}
          />
          <StatCard
            title="Monthly Contributions"
            value={stats.monthlyContributions}
            icon={Calendar}
            variant="default"
            trend={{ value: 23, isPositive: true }}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contribution Heatmap */}
            <ContributionHeatmap />
            
            {/* Recommended Issues */}
            <Card>
              <CardHeader>
                <CardTitle>Recommended Issues</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {issues?.issues?.slice(0, 3).map((issue: any) => (
                    <IssueCard key={issue.id} issue={issue} />
                  )) || (
                    <p className="text-muted-foreground text-center py-8">
                      No recommended issues available. Try adjusting your profile preferences!
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contributions?.recent?.slice(0, 5).map((activity: any, i: number) => (
                    <div key={i} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'pull_request' ? 'bg-green-500' :
                        activity.type === 'issue' ? 'bg-blue-500' : 'bg-purple-500'
                      }`} />
                      <div className="flex-1">
                        <p className="font-medium">{activity.title}</p>
                        <p className="text-sm text-muted-foreground">{activity.repository} • {new Date(activity.date).toLocaleDateString()}</p>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        activity.status === 'merged' ? 'bg-green-500/10 text-green-600' :
                        activity.status === 'closed' ? 'bg-blue-500/10 text-blue-600' :
                        activity.status === 'open' ? 'bg-yellow-500/10 text-yellow-600' :
                        'bg-purple-500/10 text-purple-600'
                      }`}>
                        {activity.status}
                      </div>
                    </div>
                  )) || (
                    <p className="text-muted-foreground text-center py-8">No recent activity</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Badges */}
          <div>
            <BadgeShowcase />
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-green-600">{contributions?.totalPRs || 0}</div>
              <p className="text-muted-foreground">PRs Merged</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-blue-600">{contributions?.totalIssues || 0}</div>
              <p className="text-muted-foreground">Issues Closed</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-purple-600">{contributions?.totalRepos || 0}</div>
              <p className="text-muted-foreground">Repos Contributed</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
