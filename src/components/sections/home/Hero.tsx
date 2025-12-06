'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState, useEffect } from 'react';

const DEFAULT_HERO = {
  title: 'The social infrastructure for modern teams',
  subtitle:
    'Schedule, synchronize, and analyze across 12 platforms. Experience the calmness of Paper.',
  primaryCtaText: 'Start for free',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Talk to sales',
  secondaryCtaHref: '/contact',
  demoText: 'Watch demo',
  features: ['Multi-platform publishing', 'Team collaboration workflows', 'Advanced analytics'],
  trustedByText: 'Trusted by modern teams',
  companies: ['Stripe', 'Linear', 'Vercel'],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="bg-background text-foreground">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_1px_1px,_rgba(0,0,0,0.15)_1px,_transparent_0)] bg-[length:24px_24px]" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="pt-32 pb-20 lg:pt-40 lg:pb-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Main Headline */}
            <div
              className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground mb-6 leading-[1.1]">
                <span data-editable="title">{config.title}</span>
              </h1>
            </div>

            {/* Subtitle */}
            <div
              className={`transition-all duration-700 delay-150 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            >
              <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className={`transition-all duration-700 delay-300 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <Button
                  onClick={handlePrimaryClick}
                  data-editable-href="primaryCtaHref"
                  data-href={config.primaryCtaHref}
                  className="bg-foreground text-background hover:bg-foreground/90 px-8 py-3 text-base font-medium rounded-md border border-border transition-all duration-200"
                >
                  <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  onClick={handleSecondaryClick}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                  className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground px-8 py-3 text-base font-medium rounded-md transition-all duration-200"
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>

                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground px-4 py-3 text-base font-medium transition-all duration-200"
                >
                  <Play className="mr-2 h-4 w-4" />
                  <span data-editable="demoText">{config.demoText}</span>
                </Button>
              </div>
            </div>

            {/* Feature Pills */}
            <div
              className={`transition-all duration-700 delay-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            >
              <div className="flex flex-wrap justify-center gap-3 mb-16">
                {config.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-muted text-muted-foreground px-4 py-2 rounded-full border border-border text-sm font-medium"
                  >
                    <CheckCircle className="h-3 w-3 text-primary" />
                    <span data-editable={`features[${idx}]`}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating UI Mockup */}
          <div
            className={`transition-all duration-1000 delay-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <div className="max-w-5xl mx-auto">
              <Card className="bg-card text-card-foreground border-border shadow-sm p-8 transform perspective-1000 rotate-x-2">
                <div className="bg-background border border-border rounded-lg p-6">
                  {/* Mock Composer Interface */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium text-muted-foreground">New Post</div>
                      <div className="flex gap-2">
                        <div className="w-6 h-6 bg-primary rounded border border-border" />
                        <div className="w-6 h-6 bg-secondary rounded border border-border" />
                        <div className="w-6 h-6 bg-accent rounded border border-border" />
                      </div>
                    </div>
                    <div className="bg-muted border border-border rounded p-4 min-h-[120px] text-sm text-muted-foreground">
                      Launching V2 today. Experience the future of social infrastructure.
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-muted-foreground">
                        Schedule for optimal engagement
                      </div>
                      <Button size="sm" className="bg-primary text-primary-foreground">
                        Schedule
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Trusted By */}
          <div
            className={`transition-all duration-700 delay-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
          >
            <div className="text-center mt-20">
              <p className="text-sm text-muted-foreground mb-8 font-medium uppercase tracking-wide">
                <span data-editable="trustedByText">{config.trustedByText}</span>
              </p>
              <div className="flex justify-center items-center gap-12 opacity-40">
                {config.companies.map((company, idx) => (
                  <div key={idx} className="text-lg font-medium text-foreground">
                    <span data-editable={`companies[${idx}]`}>{company}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
