'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Users, Calendar, TrendingUp } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useEffect, useState } from 'react';

const DEFAULT_STATS = {
  title: 'Infrastructure-grade performance',
  subtitle: "Real-time metrics from teams who've scaled their social presence",
  ctaText: 'View detailed analytics',
  ctaHref: '/analytics',
  stats: [
    {
      id: '1',
      value: '2.4M',
      label: 'Posts synchronized',
      description: 'Across 12 platforms',
      icon: 'calendar',
      trend: '+23%',
    },
    {
      id: '2',
      value: '99.97%',
      label: 'Uptime reliability',
      description: 'Enterprise SLA',
      icon: 'trending-up',
      trend: 'Stable',
    },
    {
      id: '3',
      value: '15,000+',
      label: 'Active teams',
      description: 'From startups to Fortune 500',
      icon: 'users',
      trend: '+47%',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById('stats');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'calendar':
        return <Calendar className="h-5 w-5" />;
      case 'trending-up':
        return <TrendingUp className="h-5 w-5" />;
      case 'users':
        return <Users className="h-5 w-5" />;
      default:
        return <TrendingUp className="h-5 w-5" />;
    }
  };

  return (
    <section id="stats" className="bg-background text-foreground py-24 lg:py-32">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_1px_1px,_rgba(0,0,0,0.15)_1px,_transparent_0)] bg-[length:24px_24px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {config.stats.map((stat, idx) => (
            <Card
              key={stat.id}
              className={`bg-card text-card-foreground border-border/50 transition-all duration-700 hover:border-border ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${idx * 150}ms`,
                boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
              }}
            >
              <CardContent className="p-8">
                {/* Icon and Trend */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-2 bg-muted rounded-lg">
                    <span data-editable={`stats[${idx}].icon`}>{getIcon(stat.icon)}</span>
                  </div>
                  <div className="text-xs font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">
                    <span data-editable={`stats[${idx}].trend`}>{stat.trend}</span>
                  </div>
                </div>

                {/* Value */}
                <div className="mb-4">
                  <div className="text-3xl lg:text-4xl font-semibold tracking-tight mb-2">
                    <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                  </div>
                  <div className="text-base font-medium text-foreground">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground">
                  <span data-editable={`stats[${idx}].description`}>{stat.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            onClick={() => navigate(config.ctaHref)}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            variant="outline"
            className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300 group"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
