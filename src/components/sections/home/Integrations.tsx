'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState, useEffect } from 'react';

const DEFAULT_INTEGRATIONS = {
  title: 'The Universal API for Content',
  subtitle:
    "Connect your brand to the entire internet. From short-form video on TikTok to professional threads on LinkedIn. Paper handles the API handshakes so you don't have to.",
  ctaText: 'View All Integrations',
  ctaHref: '/integrations',
  platforms: [
    { name: 'X (Twitter)', status: 'Active', category: 'Social' },
    { name: 'LinkedIn', status: 'Active', category: 'Professional' },
    { name: 'Instagram', status: 'Active', category: 'Visual' },
    { name: 'TikTok', status: 'Active', category: 'Video' },
    { name: 'YouTube', status: 'Active', category: 'Video' },
    { name: 'Facebook', status: 'Active', category: 'Social' },
    { name: 'Pinterest', status: 'Active', category: 'Visual' },
    { name: 'Threads', status: 'Active', category: 'Social' },
    { name: 'Discord', status: 'Beta', category: 'Community' },
    { name: 'Slack', status: 'Beta', category: 'Workspace' },
    { name: 'Telegram', status: 'Coming Soon', category: 'Messaging' },
    { name: 'WhatsApp', status: 'Coming Soon', category: 'Messaging' },
  ],
  features: [
    {
      icon: 'Zap',
      title: 'Real-time Sync',
      description: 'Instant synchronization across all connected platforms with zero latency.',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description: 'OAuth 2.0 authentication with encrypted token storage and audit trails.',
    },
    {
      icon: 'Globe',
      title: 'Global Infrastructure',
      description: 'Distributed API endpoints ensure 99.9% uptime across all regions.',
    },
  ],
} as const;

type IntegrationsProps = Partial<typeof DEFAULT_INTEGRATIONS>;

export default function Integrations(props: IntegrationsProps) {
  const config = { ...DEFAULT_INTEGRATIONS, ...props };
  const navigate = useSmartNavigation();
  const [animatedPlatforms, setAnimatedPlatforms] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * config.platforms.length);
      setAnimatedPlatforms(prev => {
        const newSet = [...prev, randomIndex];
        return newSet.slice(-3); // Keep only last 3 animations
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [config.platforms.length]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-accent text-accent-foreground';
      case 'Beta':
        return 'bg-secondary text-secondary-foreground';
      case 'Coming Soon':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="h-6 w-6" />;
      case 'Shield':
        return <Shield className="h-6 w-6" />;
      case 'Globe':
        return <Globe className="h-6 w-6" />;
      default:
        return <Zap className="h-6 w-6" />;
    }
  };

  return (
    <section id="integrations" className="bg-background text-foreground py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Integration Mesh Visualization */}
        <div className="relative mb-20">
          <div className="bg-card border border-border rounded-lg p-8 lg:p-12">
            {/* Central Hub */}
            <div className="flex justify-center mb-12">
              <div className="relative">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-medium text-xl">
                  P
                </div>
                <div className="absolute inset-0 bg-primary rounded-lg animate-pulse opacity-20"></div>
              </div>
            </div>

            {/* Platform Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
              {config.platforms.map((platform, idx) => (
                <div
                  key={idx}
                  className={`relative p-4 border border-border rounded-lg bg-card transition-all duration-500 ${
                    animatedPlatforms.includes(idx) ? 'ring-2 ring-primary/20 bg-primary/5' : ''
                  }`}
                >
                  <div className="text-center">
                    <div className="w-8 h-8 bg-muted rounded mx-auto mb-2"></div>
                    <p className="text-xs font-medium mb-1">
                      <span data-editable={`platforms[${idx}].name`}>{platform.name}</span>
                    </p>
                    <Badge
                      variant="secondary"
                      className={`text-xs ${getStatusColor(platform.status)}`}
                    >
                      <span data-editable={`platforms[${idx}].status`}>{platform.status}</span>
                    </Badge>
                  </div>

                  {/* Connection Line Animation */}
                  {animatedPlatforms.includes(idx) && (
                    <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-primary/60 to-transparent transform -translate-x-1/2 -translate-y-full">
                      <div className="w-2 h-2 bg-primary rounded-full absolute top-0 left-1/2 transform -translate-x-1/2 animate-bounce"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex justify-center items-center gap-8 text-sm text-muted-foreground">
              <div className="text-center">
                <div className="font-medium text-foreground">12+</div>
                <div>Platforms</div>
              </div>
              <div className="w-px h-8 bg-border"></div>
              <div className="text-center">
                <div className="font-medium text-foreground">99.9%</div>
                <div>Uptime</div>
              </div>
              <div className="w-px h-8 bg-border"></div>
              <div className="text-center">
                <div className="font-medium text-foreground">&lt;100ms</div>
                <div>Latency</div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {config.features.map((feature, idx) => (
            <Card key={idx} className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-primary">{renderIcon(feature.icon)}</div>
                  <h3 className="font-medium">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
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
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
