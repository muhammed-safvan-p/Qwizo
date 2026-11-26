import { Star } from 'lucide-react';
import { Link } from 'react-router';
import { FeatureCard } from '@/features/landing/components/FeatureCard';
import { HeroSection } from '@/features/landing/components/HeroSection';
import { LandingFooter } from '@/features/landing/components/LandingFooter';
import { LandingNavbar } from '@/features/landing/components/LandingNavbar';
import { SectionHeader } from '@/features/landing/components/SectionHeader';
import {
  BENEFITS,
  QUALITY_STANDARDS,
  STEPS,
  TESTIMONIAL,
  TOOLS,
} from '@/features/landing/data/landingContent';
import { Avatar, Card } from '@/shared/ui';

export default function LandingPage() {
  return (
    <div id="top" className="min-h-dvh bg-bg-app text-text-primary">
      <LandingNavbar />

      <main className="flex flex-col gap-20 pt-28 pb-20 sm:gap-24 sm:pt-32">
        <HeroSection />

        <section
          id="features"
          className="mx-auto flex w-full max-w-[1280px] scroll-mt-24 flex-col gap-12 px-4 sm:px-6 lg:px-8"
        >
          <SectionHeader
            title="Personalized Learning Tools"
            copy="Tools designed to help you learn, retain, and master any topic."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.map((tool) => (
              <FeatureCard key={tool.title} {...tool} />
            ))}
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-[1280px] flex-col gap-12 px-4 sm:px-6 lg:px-8">
          <SectionHeader title="4 Steps to Mastery" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <Card key={step.title} className="flex flex-col items-start gap-4">
                <div className="flex size-10 items-center justify-center rounded-pill bg-primary-50 text-base font-bold text-primary-500 dark:bg-primary-900/40 dark:text-primary-400">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-text-primary">{step.title}</h3>
                <p className="text-sm text-text-secondary">{step.copy}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-[1280px] flex-col gap-12 px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="For Individuals"
            title="Why Choose Qwizo?"
            copy="Perfect for lifelong learners, students, and professionals looking to sharpen their knowledge independently."
          />
          <div className="grid gap-6 sm:grid-cols-3">
            {BENEFITS.map((benefit) => (
              <FeatureCard key={benefit.title} {...benefit} />
            ))}
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-[1280px] flex-col gap-12 px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Engineered for Quality"
            copy="We don't just generate text; we follow pedagogical standards."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_STANDARDS.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </section>

        <section
          id="faq"
          className="mx-auto flex w-full max-w-[1280px] scroll-mt-24 flex-col gap-12 px-4 sm:px-6 lg:px-8"
        >
          <SectionHeader title="What Our Users Say" />
          <Card className="mx-auto flex w-full max-w-2xl flex-col gap-4">
            <div className="flex gap-1 text-warning-500" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-warning-500" strokeWidth={2} />
              ))}
            </div>
            <blockquote className="text-base text-text-primary">{TESTIMONIAL.quote}</blockquote>
            <div className="flex items-center gap-3 pt-2">
              <Avatar alt={TESTIMONIAL.author} fallback={TESTIMONIAL.initials} size="md" />
              <div>
                <p className="text-sm font-semibold text-text-primary">{TESTIMONIAL.author}</p>
                <p className="text-xs text-text-muted">{TESTIMONIAL.role}</p>
              </div>
            </div>
          </Card>
        </section>

        <section className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
          <SectionHeader
            title="Start Your Learning Journey"
            copy="Join thousands of individuals mastering subjects with AI."
          />
          <Link
            to="/login"
            className="inline-flex h-[52px] items-center justify-center rounded-md bg-primary-500 px-8 text-base font-medium text-white shadow-sm transition-colors duration-150 ease-out hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-app"
          >
            Get Started Free
          </Link>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
