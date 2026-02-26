import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useEffect, useState } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'accent' | 'success';
  prefix?: string;
  suffix?: string;
}

export default function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  variant = 'default',
  prefix = '',
  suffix = ''
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Animate number counting
  useEffect(() => {
    setIsVisible(true);
    if (typeof value === 'number') {
      let start = 0;
      const end = value;
      const duration = 1500;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setDisplayValue(end);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [value]);

  const variantClasses = {
    default: 'bg-card hover:bg-card/80',
    primary: 'bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 hover:from-primary/15 hover:to-primary/8',
    accent: 'bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20 hover:from-accent/15 hover:to-accent/8',
    success: 'bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20 hover:from-green-500/15 hover:to-green-500/8',
  };

  const iconClasses = {
    default: 'text-muted-foreground',
    primary: 'text-primary',
    accent: 'text-accent',
    success: 'text-green-500',
  };

  return (
    <Card className={`
      ${variantClasses[variant]} 
      transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer
      ${isVisible ? 'animate-in slide-in-from-bottom-4 duration-500' : 'opacity-0'}
    `}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-y-0 pb-2">
          <p className="text-sm font-medium text-muted-foreground">
            {title}
          </p>
          <Icon className={`h-5 w-5 ${iconClasses[variant]} transition-transform duration-300 hover:scale-110`} />
        </div>
        
        <div className="flex items-center space-x-2">
          <p className="text-3xl font-bold">
            {prefix}
            {typeof value === 'number' ? displayValue.toLocaleString() : value}
            {suffix}
          </p>
          
          {trend && (
            <div className={`
              flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium
              ${trend.isPositive 
                ? 'bg-green-500/10 text-green-600 border border-green-500/20' 
                : 'bg-red-500/10 text-red-600 border border-red-500/20'
              }
            `}>
              <span className={trend.isPositive ? '↗' : '↘'}>{trend.isPositive ? '+' : ''}{trend.value}%</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
