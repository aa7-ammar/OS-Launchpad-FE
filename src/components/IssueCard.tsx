import { ExternalLink, Star, GitFork, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface IssueCardProps {
  issue: {
    id: string;
    title: string;
    repository: string;
    labels: string[];
    language: string;
    stars: number;
    forks: number;
    comments: number;
    difficulty: 'easy' | 'medium' | 'hard';
    url: string;
  };
}

export default function IssueCard({ issue }: IssueCardProps) {
  const difficultyColors = {
    easy: 'bg-success/10 text-success border-success/20',
    medium: 'bg-warning/10 text-warning border-warning/20',
    hard: 'bg-destructive/10 text-destructive border-destructive/20',
  };

  return (
    <Card className="hover:shadow-lg transition-all hover:border-primary/50">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2 flex-1">
              <h3 className="font-semibold text-lg leading-tight hover:text-primary transition-colors">
                {issue.title}
              </h3>
              <p className="text-sm text-muted-foreground">{issue.repository}</p>
            </div>
            <Badge variant="outline" className={difficultyColors[issue.difficulty]}>
              {issue.difficulty}
            </Badge>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{issue.language}</Badge>
            {issue.labels.slice(0, 3).map((label) => (
              <Badge key={label} variant="outline" className="text-xs">
                {label}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4" />
                {issue.stars}
              </span>
              <span className="flex items-center gap-1">
                <GitFork className="h-4 w-4" />
                {issue.forks}
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare className="h-4 w-4" />
                {issue.comments}
              </span>
            </div>

            <Button size="sm" variant="outline" asChild>
              <a href={issue.url} target="_blank" rel="noopener noreferrer">
                View <ExternalLink className="ml-2 h-3 w-3" />
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
