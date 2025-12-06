'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'Paper',
  brandTagline: 'The social infrastructure for modern teams',
  brandDescription: 'Engineered for output. Built for scale.',
  ctaText: 'Start for free',
  ctaHref: '/signup',

  // Company section
  companyLinks: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],

  // Legal section
  legalLinks: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Security', href: '/security' },
    { label: 'Compliance', href: '/compliance' },
  ],

  // Social section
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/paper', icon: 'github' },
    { label: 'Twitter', href: 'https://twitter.com/paper', icon: 'twitter' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/paper', icon: 'linkedin' },
  ],

  copyrightText: '© 2024 Paper. All rights reserved.',
  locationText: 'Designed in San Francisco',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    navigate(href);
  };

  const renderSocialIcon = (iconType: string) => {
    switch (iconType) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Brand section */}
            <div className="lg:col-span-5">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    <span data-editable="brandName">{config.brandName}</span>
                  </h3>
                  <p className="mt-2 text-lg text-muted-foreground">
                    <span data-editable="brandTagline">{config.brandTagline}</span>
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    <span data-editable="brandDescription">{config.brandDescription}</span>
                  </p>
                </div>

                <Button
                  size="lg"
                  onClick={() => handleNavigation(config.ctaHref)}
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                </Button>
              </div>
            </div>

            {/* Links sections */}
            <div className="lg:col-span-7">
              <div className="grid gap-8 sm:grid-cols-3">
                {/* Company links */}
                <div>
                  <h4 className="text-sm font-medium uppercase tracking-wider text-foreground">
                    Company
                  </h4>
                  <ul className="mt-6 space-y-4">
                    {config.companyLinks.map((link, idx) => (
                      <li key={idx}>
                        <button
                          onClick={() => handleNavigation(link.href)}
                          data-editable-href={`companyLinks[${idx}].href`}
                          data-href={link.href}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Legal links */}
                <div>
                  <h4 className="text-sm font-medium uppercase tracking-wider text-foreground">
                    Legal
                  </h4>
                  <ul className="mt-6 space-y-4">
                    {config.legalLinks.map((link, idx) => (
                      <li key={idx}>
                        <button
                          onClick={() => handleNavigation(link.href)}
                          data-editable-href={`legalLinks[${idx}].href`}
                          data-href={link.href}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social links */}
                <div>
                  <h4 className="text-sm font-medium uppercase tracking-wider text-foreground">
                    Connect
                  </h4>
                  <ul className="mt-6 space-y-4">
                    {config.socialLinks.map((link, idx) => (
                      <li key={idx}>
                        <button
                          onClick={() => handleNavigation(link.href)}
                          data-editable-href={`socialLinks[${idx}].href`}
                          data-href={link.href}
                          className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                        >
                          <span className="group-hover:scale-110 transition-transform">
                            {renderSocialIcon(link.icon)}
                          </span>
                          <span data-editable={`socialLinks[${idx}].label`}>{link.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom section */}
        <div className="py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              <span data-editable="locationText">{config.locationText}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
