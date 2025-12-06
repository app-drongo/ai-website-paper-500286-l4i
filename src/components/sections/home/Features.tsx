'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, BarChart3 } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Engineered for output',
  subtitle: 'Infrastructure-grade features that scale with your content strategy',
  ctaText: 'Start for free',
  ctaHref: '/signup',
  features: [
    {
      id: 'omnichannel',
      icon: 'Zap',
      title: 'Omnichannel Composer',
      description:
        'Write once, publish everywhere. Adaptive composition automatically formats your content to fit the native constraints of every platform.',
      highlight: '12+ platforms',
    },
    {
      id: 'approval',
      icon: 'Shield',
      title: 'Approval Workflows',
      description:
        'Built for teams. Frictionless approval workflows with real-time collaboration and granular permission controls.',
      highlight: 'Zero friction',
    },
    {
      id: 'analytics',
      icon: 'BarChart3',
      title: 'Performance Analytics',
      description:
        'Data-driven insights across all channels. Track engagement, reach, and conversion metrics in a unified dashboard.',
      highlight: 'Unified metrics',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="w-6 h-6" />;
      case 'Shield':
        return <Shield className="w-6 h-6" />;
      case 'BarChart3':
        return <BarChart3 className="w-6 h-6" />;
      default:
        return <Zap className="w-6 h-6" />;
    }
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className={`bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <CardContent className="p-8 lg:p-12">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                    {getIcon(feature.icon)}
                  </div>
                  <div className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    <span data-editable={`features[${idx}].highlight`}>{feature.highlight}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-medium mb-4 tracking-tight">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed text-lg">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>

                {/* Visual Enhancement for First Card */}
                {idx === 0 && (
                  <div className="mt-8 p-6 bg-muted/30 rounded-lg border border-border">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                      <span>Syncing across platforms...</span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      {['X', 'LinkedIn', 'Instagram'].map(platform => (
                        <div
                          key={platform}
                          className="px-2 py-1 bg-background border border-border rounded text-xs"
                        >
                          {platform}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            onClick={handleCTAClick}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-medium group"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}
