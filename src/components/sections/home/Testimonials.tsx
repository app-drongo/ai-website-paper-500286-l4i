'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const DEFAULT_TESTIMONIALS = {
  title: 'Trusted by modern teams',
  subtitle: 'See how Paper transforms social media workflows for organizations worldwide',
  testimonials: [
    {
      id: '1',
      quote:
        'Paper has completely silenced the chaos of our Monday mornings. What used to take our team 3 hours now happens automatically.',
      author: 'Sarah Chen',
      role: 'Head of Growth',
      company: 'Stripe',
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      companyLogo: 'https://logo.clearbit.com/stripe.com',
    },
    {
      id: '2',
      quote:
        "The approval workflow is seamless. Our legal team can review content without breaking the creative flow. It's infrastructure, not just a tool.",
      author: 'Marcus Rodriguez',
      role: 'Creative Director',
      company: 'Linear',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      companyLogo: 'https://logo.clearbit.com/linear.app',
    },
    {
      id: '3',
      quote:
        "We publish across 8 platforms daily. Paper's adaptive composition means we write once and it formats perfectly everywhere. Pure efficiency.",
      author: 'Elena Vasquez',
      role: 'Social Media Lead',
      company: 'Notion',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      companyLogo: 'https://logo.clearbit.com/notion.so',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.children[0]?.clientWidth || 0;
      const gap = 32; // 2rem gap
      scrollRef.current.scrollTo({
        left: index * (cardWidth + gap),
        behavior: 'smooth',
      });
    }
    setCurrentIndex(index);
  };

  const handlePrevious = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : config.testimonials.length - 1;
    scrollToIndex(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentIndex < config.testimonials.length - 1 ? currentIndex + 1 : 0;
    scrollToIndex(newIndex);
  };

  return (
    <section ref={sectionRef} id="testimonials" className="bg-muted/30 text-foreground py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Testimonials Container */}
        <div className="relative max-w-7xl mx-auto">
          {/* Navigation Arrows */}
          <div className="hidden lg:flex absolute inset-y-0 left-0 right-0 items-center justify-between pointer-events-none z-10">
            <button
              onClick={handlePrevious}
              className="pointer-events-auto bg-background/80 backdrop-blur-sm border border-border rounded-full p-3 hover:bg-accent transition-colors duration-200 -ml-6"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="pointer-events-auto bg-background/80 backdrop-blur-sm border border-border rounded-full p-3 hover:bg-accent transition-colors duration-200 -mr-6"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Testimonials Scroll Container */}
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {config.testimonials.map((testimonial, idx) => (
              <Card
                key={testimonial.id}
                className={`flex-none w-full lg:w-[600px] bg-background border-border snap-center transition-all duration-700 delay-${idx * 100} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{
                  backgroundColor: '#FFFCF9',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
                }}
              >
                <CardContent className="p-12">
                  {/* Quote */}
                  <blockquote className="text-2xl leading-relaxed font-light text-foreground mb-12 font-serif italic">
                    "<span data-editable={`testimonials[${idx}].quote`}>{testimonial.quote}</span>"
                  </blockquote>

                  {/* Author Info */}
                  <div className="flex items-center gap-6">
                    <Avatar className="w-16 h-16 border-2 border-border">
                      <AvatarImage
                        src={testimonial.avatar}
                        alt={testimonial.author}
                        data-editable-src={`testimonials[${idx}].avatar`}
                        className="grayscale"
                      />
                      <AvatarFallback className="bg-muted text-muted-foreground text-lg font-medium">
                        {testimonial.author
                          .split(' ')
                          .map(n => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <div className="font-medium text-lg text-foreground">
                        <span data-editable={`testimonials[${idx}].author`}>
                          {testimonial.author}
                        </span>
                      </div>
                      <div className="text-muted-foreground">
                        <span data-editable={`testimonials[${idx}].role`}>{testimonial.role}</span>
                      </div>
                    </div>

                    {/* Company Logo */}
                    <div className="flex items-center">
                      <img
                        src={testimonial.companyLogo}
                        alt={testimonial.company}
                        data-editable-src={`testimonials[${idx}].companyLogo`}
                        className="h-8 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-12">
            {config.testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? 'bg-foreground scale-125'
                    : 'bg-border hover:bg-muted-foreground'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
