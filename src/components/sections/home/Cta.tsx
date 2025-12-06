'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Zap, Shield, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState, useEffect } from 'react';

const DEFAULT_CTA = {
  title: 'Ready to transform your social infrastructure?',
  subtitle:
    "Join thousands of teams who've eliminated social media chaos with Paper's precision-engineered platform.",
  primaryCtaText: 'Start for free',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Talk to sales',
  secondaryCtaHref: '/contact',
  features: [
    'Deploy across 12+ platforms instantly',
    'Enterprise-grade security & compliance',
    '24/7 technical support included',
  ],
  trustIndicator: 'No credit card required • 14-day trial',
  backgroundPattern: true,
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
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

    const element = document.getElementById('cta');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const featureIcons = [Zap, Shield, Users];

  return (
    <section
      id="cta"
      className="relative bg-background text-foreground py-24 lg:py-32 overflow-hidden"
    >
      {/* Background Pattern */}
      {config.backgroundPattern && (
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)`,
              backgroundSize: '24px 24px',
            }}
          />
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          {/* Main Content Card */}
          <Card className="bg-card text-card-foreground border-border shadow-sm">
            <CardContent className="p-8 sm:p-12 lg:p-16">
              <div className="text-center space-y-8">
                {/* Header */}
                <div
                  className={`space-y-4 transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground leading-tight">
                    <span data-editable="title">{config.title}</span>
                  </h2>
                  <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    <span data-editable="subtitle">{config.subtitle}</span>
                  </p>
                </div>

                {/* Features Grid */}
                <div
                  className={`grid gap-6 sm:grid-cols-3 transition-all duration-700 delay-200 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {config.features.map((feature, idx) => {
                    const IconComponent = featureIcons[idx];
                    return (
                      <div
                        key={idx}
                        className="flex flex-col items-center space-y-3 p-4 rounded-lg bg-muted/30 border border-border/50"
                      >
                        <div className="p-2 rounded-md bg-primary/10">
                          <IconComponent className="w-5 h-5 text-primary" />
                        </div>
                        <p className="text-sm font-medium text-center text-foreground">
                          <span data-editable={`features[${idx}]`}>{feature}</span>
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* CTA Buttons */}
                <div
                  className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-400 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  <Button
                    onClick={handlePrimaryClick}
                    data-editable-href="primaryCtaHref"
                    data-href={config.primaryCtaHref}
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 group px-8 py-3 text-base font-medium"
                  >
                    <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>

                  <Button
                    onClick={handleSecondaryClick}
                    data-editable-href="secondaryCtaHref"
                    data-href={config.secondaryCtaHref}
                    variant="outline"
                    size="lg"
                    className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground transition-all duration-200 px-8 py-3 text-base font-medium"
                  >
                    <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                  </Button>
                </div>

                {/* Trust Indicator */}
                <div
                  className={`transition-all duration-700 delay-600 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  <p className="text-sm text-muted-foreground">
                    <span data-editable="trustIndicator">{config.trustIndicator}</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent pointer-events-none" />
    </section>
  );
}
