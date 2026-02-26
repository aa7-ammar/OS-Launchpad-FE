import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, MessageCircle, Heart } from 'lucide-react';

interface Issue {
  id: number;
  title: string;
  description: string;
  labels: string[];
  language: string;
  difficulty: string;
  repository: string;
  author: string;
  url: string;
  createdAt: string;
  comments?: number;
  reactions?: number;
}

interface SimpleIssueCardProps {
  issue: Issue;
}

export default function SimpleIssueCard({ issue }: SimpleIssueCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      beginner: 'bg-green-500/10 text-green-600 border-green-500/20',
      intermediate: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
      advanced: 'bg-red-500/10 text-red-600 border-red-500/20'
    };
    return colors[difficulty as keyof typeof colors] || colors.beginner;
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2 hover:text-blue-600 cursor-pointer">
              <a href={issue.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                {issue.title}
                <ExternalLink className="h-4 w-4" />
              </a>
            </h3>
            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
              {issue.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className={getDifficultyColor(issue.difficulty)}>
            {issue.difficulty}
          </Badge>
          <Badge variant="outline">
            {issue.language}
          </Badge>
          {issue.labels.slice(0, 3).map((label) => (
            <Badge key={label} variant="secondary" className="text-xs">
              {label}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>{issue.repository}</span>
            <span>@{issue.author}</span>
            <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
          </div>
          
          <div className="flex items-center gap-3">
            {issue.comments !== undefined && (
              <div className="flex items-center gap-1">
                <MessageCircle className="h-4 w-4" />
                <span>{issue.comments}</span>
              </div>
            )}
            {issue.reactions !== undefined && (
              <div className="flex items-center gap-1">
                <Heart className="h-4 w-4" />
                <span>{issue.reactions}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
