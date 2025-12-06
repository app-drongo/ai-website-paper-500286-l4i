'use client';

import { Card } from '@/components/ui/card';
import { useEffect, useState } from 'react';

const DEFAULT_LOGOS = {
  title: 'Trusted by modern teams',
  subtitle: "Infrastructure-grade reliability for the world's most demanding organizations",
  logos: [
    {
      name: 'Stripe',
      logoUrl:
        'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=80&fit=crop&auto=format',
      alt: 'Stripe logo',
    },
    {
      name: 'Linear',
      logoUrl:
        'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200&h=80&fit=crop&auto=format',
      alt: 'Linear logo',
    },
    {
      name: 'Vercel',
      logoUrl:
        'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=200&h=80&fit=crop&auto=format',
      alt: 'Vercel logo',
    },
    {
      name: 'Notion',
      logoUrl:
        'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=80&fit=crop&auto=format',
      alt: 'Notion logo',
    },
    {
      name: 'Figma',
      logoUrl:
        'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200&h=80&fit=crop&auto=format',
      alt: 'Figma logo',
    },
    {
      name: 'GitHub',
      logoUrl:
        'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=200&h=80&fit=crop&auto=format',
      alt: 'GitHub logo',
    },
  ],
} as const;

type LogosProps = Partial<typeof DEFAULT_LOGOS>;

export default function Logos(props: LogosProps) {
  const config = { ...DEFAULT_LOGOS, ...props };
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('logos');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="logos" className="bg-muted/30 text-foreground py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-sm font-medium tracking-wide uppercase text-muted-foreground mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Logo Grid */}
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-muted/30 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-muted/30 to-transparent z-10 pointer-events-none" />

          {/* Scrolling container */}
          <div
            className={`flex gap-12 lg:gap-16 transition-transform duration-1000 ease-out ${
              isVisible ? 'animate-marquee' : ''
            }`}
            style={{
              animation: isVisible ? 'marquee 30s linear infinite' : 'none',
            }}
          >
            {/* First set of logos */}
            {config.logos.map((logo, idx) => (
              <Card
                key={`first-${idx}`}
                className="flex-shrink-0 bg-background border-border hover:bg-accent/50 transition-all duration-300 p-8 lg:p-10 min-w-[200px] lg:min-w-[240px] group"
              >
                <div className="flex items-center justify-center h-12 lg:h-16">
                  <img
                    src={logo.logoUrl}
                    alt={logo.alt}
                    data-editable-src={`logos[${idx}].logoUrl`}
                    className="max-h-full max-w-full object-contain opacity-40 group-hover:opacity-100 transition-opacity duration-300 filter grayscale group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-4 text-center">
                  <span
                    data-editable={`logos[${idx}].name`}
                    className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                  >
                    {logo.name}
                  </span>
                </div>
              </Card>
            ))}

            {/* Duplicate set for seamless loop */}
            {config.logos.map((logo, idx) => (
              <Card
                key={`second-${idx}`}
                className="flex-shrink-0 bg-background border-border hover:bg-accent/50 transition-all duration-300 p-8 lg:p-10 min-w-[200px] lg:min-w-[240px] group"
              >
                <div className="flex items-center justify-center h-12 lg:h-16">
                  <img
                    src={logo.logoUrl}
                    alt={logo.alt}
                    className="max-h-full max-w-full object-contain opacity-40 group-hover:opacity-100 transition-opacity duration-300 filter grayscale group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-4 text-center">
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    {logo.name}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            mixBlendMode: 'overlay',
          }}
        />
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
