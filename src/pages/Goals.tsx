import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Plus, Target, Calendar, Trash2, Edit, CheckCircle } from 'lucide-react';
import { goalsApi } from '@/lib/api';

interface Goal {
  id: number;
  title: string;
  description: string;
  category: string;
  targetValue: number;
  currentValue: number;
  targetDate: string;
  status: 'in_progress' | 'completed' | 'paused';
  priority: 'low' | 'medium' | 'high';
}

export default function Goals() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'contributions',
    targetValue: 1,
    targetDate: '',
    priority: 'medium'
  });

  const queryClient = useQueryClient();

  const { data: goalsData, isLoading } = useQuery({
    queryKey: ['goals'],
    queryFn: goalsApi.getGoals,
  });

  const createGoalMutation = useMutation({
    mutationFn: goalsApi.createGoal,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
      setShowCreateForm(false);
      resetForm();
    },
  });

  const updateGoalMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => goalsApi.updateGoal(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
      setEditingGoal(null);
      resetForm();
    },
  });

  const deleteGoalMutation = useMutation({
    mutationFn: goalsApi.deleteGoal,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'contributions',
      targetValue: 1,
      targetDate: '',
      priority: 'medium'
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingGoal) {
      updateGoalMutation.mutate({ 
        id: editingGoal.id.toString(), 
        data: formData 
      });
    } else {
      createGoalMutation.mutate(formData);
    }
  };

  const startEditing = (goal: Goal) => {
    setEditingGoal(goal);
    setFormData({
      title: goal.title,
      description: goal.description,
      category: goal.category,
      targetValue: goal.targetValue,
      targetDate: goal.targetDate.split('T')[0],
      priority: goal.priority
    });
    setShowCreateForm(true);
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'bg-gray-500/10 text-gray-600 border-gray-500/20',
      medium: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
      high: 'bg-red-500/10 text-red-600 border-red-500/20'
    };
    return colors[priority as keyof typeof colors];
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      contributions: '📝',
      learning: '📚',
      projects: '🚀',
      community: '👥'
    };
    return icons[category as keyof typeof icons] || '🎯';
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-pulse text-lg">Loading goals...</div>
        </div>
      </Layout>
    );
  }

  const goals = goalsData?.goals || [];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Goals & Objectives</h1>
            <p className="text-muted-foreground">Track your learning and contribution goals</p>
          </div>
          <Button 
            onClick={() => setShowCreateForm(true)}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            New Goal
          </Button>
        </div>

        {/* Create/Edit Goal Form */}
        {showCreateForm && (
          <Card>
            <CardHeader>
              <CardTitle>
                {editingGoal ? 'Edit Goal' : 'Create New Goal'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Title</label>
                    <Input
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      placeholder="Goal title"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Category</label>
                    <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="contributions">Contributions</SelectItem>
                        <SelectItem value="learning">Learning</SelectItem>
                        <SelectItem value="projects">Projects</SelectItem>
                        <SelectItem value="community">Community</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Describe your goal"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium">Target Value</label>
                    <Input
                      type="number"
                      value={formData.targetValue}
                      onChange={(e) => setFormData({...formData, targetValue: parseInt(e.target.value)})}
                      min="1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Target Date</label>
                    <Input
                      type="date"
                      value={formData.targetDate}
                      onChange={(e) => setFormData({...formData, targetDate: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Priority</label>
                    <Select value={formData.priority} onValueChange={(value) => setFormData({...formData, priority: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button type="submit" disabled={createGoalMutation.isPending || updateGoalMutation.isPending}>
                    {editingGoal ? 'Update Goal' : 'Create Goal'}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => {
                      setShowCreateForm(false);
                      setEditingGoal(null);
                      resetForm();
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Goals List */}
        <div className="grid gap-4">
          {goals.map((goal: Goal) => (
            <Card key={goal.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">{getCategoryIcon(goal.category)}</div>
                    <div>
                      <h3 className="font-semibold text-lg">{goal.title}</h3>
                      <p className="text-muted-foreground text-sm">{goal.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge className={getPriorityColor(goal.priority)}>
                      {goal.priority}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => startEditing(goal)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteGoalMutation.mutate(goal.id.toString())}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Target className="h-4 w-4" />
                      <span>Progress: {goal.currentValue} / {goal.targetValue}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Due: {new Date(goal.targetDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <Progress 
                    value={(goal.currentValue / goal.targetValue) * 100} 
                    className="h-2"
                  />
                  
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>{Math.round((goal.currentValue / goal.targetValue) * 100)}% complete</span>
                    <span>{Math.max(0, Math.ceil((new Date(goal.targetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))} days remaining</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {goals.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-lg font-semibold mb-2">No Goals Yet</h3>
              <p className="text-muted-foreground mb-4">
                Set your first goal to start tracking your progress!
              </p>
              <Button onClick={() => setShowCreateForm(true)}>
                Create Your First Goal
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
