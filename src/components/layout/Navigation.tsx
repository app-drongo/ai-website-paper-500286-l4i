'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  logoText: 'Paper',
  logoHref: '/',
  primaryNavItems: [
    { label: 'Product', href: '#features' },
    { label: 'Integrations', href: '#integrations' },
    { label: 'Analytics', href: '#analytics' },
    { label: 'Pricing', href: '#pricing' },
  ],
  secondaryNavItems: [
    { label: 'Features', href: '#features' },
    { label: 'Testimonials', href: '#testimonials' },
  ],
  ctaText: 'Start for free',
  ctaHref: '#signup',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const handleLogoClick = () => {
    navigate(config.logoHref);
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
    setIsOpen(false);
  };

  return (
    <section id="navigation" className="bg-background text-foreground border-b border-border">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={handleLogoClick}
              className="text-xl font-medium text-foreground hover:text-foreground/80 transition-colors"
              data-editable-href="logoHref"
              data-href={config.logoHref}
            >
              <span data-editable="logoText">{config.logoText}</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {/* Primary Nav Items */}
              <div className="flex items-center space-x-6">
                {config.primaryNavItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavClick(item.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-editable-href={`primaryNavItems[${idx}].href`}
                    data-href={item.href}
                  >
                    <span data-editable={`primaryNavItems[${idx}].label`}>{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Secondary Nav Items */}
              <div className="flex items-center space-x-6 border-l border-border pl-6">
                {config.secondaryNavItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavClick(item.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-editable-href={`secondaryNavItems[${idx}].href`}
                    data-href={item.href}
                  >
                    <span data-editable={`secondaryNavItems[${idx}].label`}>{item.label}</span>
                  </button>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                onClick={handleCtaClick}
                className="bg-foreground text-background hover:bg-foreground/90 border border-border"
                size="sm"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background text-foreground border-border">
                <div className="flex flex-col space-y-6 mt-8">
                  {/* Mobile Primary Nav */}
                  <div className="flex flex-col space-y-4">
                    {config.primaryNavItems.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavClick(item.href)}
                        className="text-left text-foreground hover:text-muted-foreground transition-colors py-2"
                        data-editable-href={`primaryNavItems[${idx}].href`}
                        data-href={item.href}
                      >
                        <span data-editable={`primaryNavItems[${idx}].label`}>{item.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Mobile Secondary Nav */}
                  <div className="border-t border-border pt-6">
                    <div className="flex flex-col space-y-4">
                      {config.secondaryNavItems.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleNavClick(item.href)}
                          className="text-left text-muted-foreground hover:text-foreground transition-colors py-2"
                          data-editable-href={`secondaryNavItems[${idx}].href`}
                          data-href={item.href}
                        >
                          <span data-editable={`secondaryNavItems[${idx}].label`}>
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mobile CTA */}
                  <div className="border-t border-border pt-6">
                    <Button
                      onClick={handleCtaClick}
                      className="w-full bg-foreground text-background hover:bg-foreground/90 border border-border"
                      data-editable-href="ctaHref"
                      data-href={config.ctaHref}
                    >
                      <span data-editable="ctaText">{config.ctaText}</span>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </section>
  );
}
