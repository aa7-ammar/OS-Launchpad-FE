import { useQuery } from '@tanstack/react-query';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ContributionHeatmap from '../components/ContributionHeatMap';
import { Badge } from '@/components/ui/badge';
import { GitPullRequest, Circle, GitCommit, Eye } from 'lucide-react';
import { contributionsApi } from '@/lib/api';

export default function Contributions() {
  const { data: contributions, isLoading } = useQuery({
    queryKey: ['contributions'],
    queryFn: contributionsApi.getContributions,
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'pull_request':
        return <GitPullRequest className="h-4 w-4" />;
      case 'issue':
        return <Circle className="h-4 w-4" />; // Using Circle instead of GitIssue
      case 'review':
        return <Eye className="h-4 w-4" />;
      default:
        return <GitCommit className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'merged':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'closed':
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'open':
        return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
      case 'approved':
        return 'bg-purple-500/10 text-purple-600 border-purple-500/20';
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-pulse text-lg">Loading contributions...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Contributions</h1>
          <p className="text-muted-foreground">Track your open source contributions and activity</p>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <GitPullRequest className="h-8 w-8 text-green-600" />
                <div>
                  <p className="text-2xl font-bold">{contributions?.totalPRs || 0}</p>
                  <p className="text-xs text-muted-foreground">Pull Requests</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Circle className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold">{contributions?.totalIssues || 0}</p>
                  <p className="text-xs text-muted-foreground">Issues</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <GitCommit className="h-8 w-8 text-purple-600" />
                <div>
                  <p className="text-2xl font-bold">{contributions?.totalRepos || 0}</p>
                  <p className="text-xs text-muted-foreground">Repositories</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 flex items-center justify-center bg-orange-500/10 rounded text-orange-600 font-bold">
                  🔥
                </div>
                <div>
                  <p className="text-2xl font-bold">{contributions?.currentStreak || 0}</p>
                  <p className="text-xs text-muted-foreground">Day Streak</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contribution Heatmap */}
        <ContributionHeatmap />

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {contributions?.recent?.map((activity: any, index: number) => (
                <div key={index} className="flex items-center space-x-4 p-4 rounded-lg hover:bg-muted/50 transition-colors border">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'pull_request' ? 'bg-green-500/10' :
                    activity.type === 'issue' ? 'bg-blue-500/10' :
                    activity.type === 'review' ? 'bg-purple-500/10' : 'bg-gray-500/10'
                  }`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{activity.title}</h4>
                      <Badge className={`text-xs ${getStatusColor(activity.status)}`}>
                        {activity.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{activity.repository}</span>
                      <span>•</span>
                      <span>{new Date(activity.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div>
                    <a
                      href={activity.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      View →
                    </a>
                  </div>
                </div>
              )) || (
                <div className="text-center py-8">
                  <GitCommit className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Recent Activity</h3>
                  <p className="text-muted-foreground">
                    Start contributing to see your activity here!
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Contributions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {contributions?.monthlyStats?.map((stat: any, index: number) => (
                <div key={index} className="text-center p-4 rounded-lg bg-muted/30">
                  <p className="text-2xl font-bold">{stat.contributions}</p>
                  <p className="text-sm text-muted-foreground">{stat.month}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
