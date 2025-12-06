'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, Github, Mail, Lock, User, Building2 } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SIGNUP = {
  title: 'Start building with Paper',
  subtitle: 'Join thousands of teams who trust Paper for their social infrastructure',
  emailPlaceholder: 'Enter your email',
  passwordPlaceholder: 'Create password',
  namePlaceholder: 'Full name',
  companyPlaceholder: 'Company name',
  signupButtonText: 'Create account',
  githubButtonText: 'Continue with GitHub',
  loginText: 'Already have an account?',
  loginLinkText: 'Sign in',
  loginHref: '/login',
  termsText: 'By creating an account, you agree to our',
  termsLinkText: 'Terms of Service',
  termsHref: '/terms',
  privacyLinkText: 'Privacy Policy',
  privacyHref: '/privacy',
  features: ['14-day free trial', 'No credit card required', 'Cancel anytime'],
} as const;

type SignupProps = Partial<typeof DEFAULT_SIGNUP>;

export default function Signup(props: SignupProps) {
  const config = { ...DEFAULT_SIGNUP, ...props };
  const navigate = useSmartNavigation();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    company: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // TODO: Implement actual signup logic
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to dashboard or onboarding
    }, 2000);
  };

  const handleGithubSignup = () => {
    // TODO: Implement GitHub OAuth
    console.log('GitHub signup initiated');
  };

  return (
    <section
      id="signup"
      className="bg-background text-foreground min-h-screen flex items-center justify-center py-12 px-4"
    >
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-medium tracking-tight mb-2">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-muted-foreground text-sm">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features */}
        <div className="flex items-center justify-center gap-6 mb-8">
          {config.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-1">
              <div className="w-1 h-1 bg-primary rounded-full" />
              <span className="text-xs text-muted-foreground" data-editable={`features[${idx}]`}>
                {feature}
              </span>
            </div>
          ))}
        </div>

        <Card className="bg-card border-border">
          <CardContent className="p-6">
            {/* GitHub Signup */}
            <Button
              variant="outline"
              className="w-full mb-4 bg-background hover:bg-accent text-foreground border-border"
              onClick={handleGithubSignup}
              disabled={isLoading}
            >
              <Github className="w-4 h-4 mr-2" />
              <span data-editable="githubButtonText">{config.githubButtonText}</span>
            </Button>

            <div className="relative mb-4">
              <Separator className="bg-border" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-card px-2 text-xs text-muted-foreground">or</span>
              </div>
            </div>

            {/* Signup Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              data-form-id="69341354258e4f7f0516efe8"
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder={config.namePlaceholder}
                    value={formData.name}
                    onChange={e => handleInputChange('name', e.target.value)}
                    className="pl-10 bg-background border-border focus:border-ring"
                    required
                  />
                </div>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder={config.companyPlaceholder}
                    value={formData.company}
                    onChange={e => handleInputChange('company', e.target.value)}
                    className="pl-10 bg-background border-border focus:border-ring"
                  />
                </div>
              </div>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder={config.emailPlaceholder}
                  value={formData.email}
                  onChange={e => handleInputChange('email', e.target.value)}
                  className="pl-10 bg-background border-border focus:border-ring"
                  required
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder={config.passwordPlaceholder}
                  value={formData.password}
                  onChange={e => handleInputChange('password', e.target.value)}
                  className="pl-10 bg-background border-border focus:border-ring"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isLoading}
              >
                <span data-editable="signupButtonText">{config.signupButtonText}</span>
                {!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
              </Button>
            </form>

            {/* Terms */}
            <p className="text-xs text-muted-foreground text-center mt-4 leading-relaxed">
              <span data-editable="termsText">{config.termsText}</span>{' '}
              <button
                onClick={() => navigate(config.termsHref)}
                className="text-foreground hover:underline"
                data-editable-href="termsHref"
                data-href={config.termsHref}
              >
                <span data-editable="termsLinkText">{config.termsLinkText}</span>
              </button>{' '}
              and{' '}
              <button
                onClick={() => navigate(config.privacyHref)}
                className="text-foreground hover:underline"
                data-editable-href="privacyHref"
                data-href={config.privacyHref}
              >
                <span data-editable="privacyLinkText">{config.privacyLinkText}</span>
              </button>
            </p>
          </CardContent>
        </Card>

        {/* Login Link */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          <span data-editable="loginText">{config.loginText}</span>{' '}
          <button
            onClick={() => navigate(config.loginHref)}
            className="text-foreground hover:underline font-medium"
            data-editable-href="loginHref"
            data-href={config.loginHref}
          >
            <span data-editable="loginLinkText">{config.loginLinkText}</span>
          </button>
        </p>
      </div>
    </section>
  );
}
