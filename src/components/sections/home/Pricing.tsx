'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_PRICING = {
  title: 'The social infrastructure for modern teams',
  subtitle: 'Transparent pricing. No hidden fees. Cancel anytime.',
  billingToggle: {
    monthly: 'Monthly',
    yearly: 'Yearly',
  },
  plans: [
    {
      name: 'Starter',
      description: 'For individuals',
      monthlyPrice: 'Free',
      yearlyPrice: 'Free',
      features: ['3 social accounts', '10 posts per month', 'Basic analytics', 'Community support'],
      ctaText: 'Start for free',
      ctaHref: '/signup',
      popular: false,
    },
    {
      name: 'Growth',
      description: 'For growing teams',
      monthlyPrice: '$29',
      yearlyPrice: '$24',
      features: [
        '25 social accounts',
        'Unlimited posts',
        'Advanced analytics',
        'Team collaboration',
        'Priority support',
        'Custom scheduling',
      ],
      ctaText: 'Start trial',
      ctaHref: '/signup?plan=growth',
      popular: true,
    },
    {
      name: 'Agency',
      description: 'For organizations',
      monthlyPrice: '$99',
      yearlyPrice: '$79',
      features: [
        'Unlimited accounts',
        'White-label reports',
        'API access',
        'Dedicated manager',
        'Custom integrations',
        'SLA guarantee',
      ],
      ctaText: 'Talk to sales',
      ctaHref: '/contact',
      popular: false,
    },
  ],
  comparisonText: 'Compare full feature set',
  yearlyDiscount: 'Save 20% annually',
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [isYearly, setIsYearly] = useState(false);

  const handlePlanSelect = (href: string) => {
    navigate(href);
  };

  return (
    <section id="pricing" className="bg-background text-foreground py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-muted rounded-lg p-1 border border-border">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                !isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span data-editable="billingToggle.monthly">{config.billingToggle.monthly}</span>
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all relative ${
                isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span data-editable="billingToggle.yearly">{config.billingToggle.yearly}</span>
              {isYearly && (
                <Badge className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs">
                  <span data-editable="yearlyDiscount">{config.yearlyDiscount}</span>
                </Badge>
              )}
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {config.plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative border transition-all duration-300 hover:shadow-lg ${
                plan.popular
                  ? 'border-primary shadow-md bg-card'
                  : 'border-border bg-card hover:border-border/60'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <h3 className="text-2xl font-medium mb-2">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </h3>
                <p className="text-muted-foreground mb-6">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>

                <div className="mb-6">
                  <div className="text-5xl font-medium mb-2">
                    <span
                      data-editable={`plans[${idx}].${isYearly ? 'yearlyPrice' : 'monthlyPrice'}`}
                    >
                      {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    {plan.monthlyPrice !== 'Free' && (
                      <span className="text-lg text-muted-foreground font-normal">/month</span>
                    )}
                  </div>
                  {isYearly && plan.monthlyPrice !== 'Free' && (
                    <p className="text-sm text-muted-foreground">Billed annually</p>
                  )}
                </div>

                <Button
                  onClick={() => handlePlanSelect(plan.ctaHref)}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                  className={`w-full ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border'
                  }`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                </Button>
              </CardHeader>

              <CardContent>
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">
                        <span data-editable={`plans[${idx}].features[${featureIdx}]`}>
                          {feature}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature Comparison Link */}
        <div className="text-center">
          <button className="text-muted-foreground hover:text-foreground transition-colors text-sm border-b border-transparent hover:border-muted-foreground">
            <span data-editable="comparisonText">{config.comparisonText}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
