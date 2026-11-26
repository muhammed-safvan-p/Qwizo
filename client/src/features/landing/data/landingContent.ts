import type { LucideIcon } from 'lucide-react';
import {
  Award,
  BarChart3,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  FileText,
  Infinity as InfinityIcon,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  copy?: string;
}

export interface StepItem {
  title: string;
  copy: string;
}

export const TOOLS: FeatureItem[] = [
  {
    icon: Brain,
    title: 'AI Practice Mode',
    copy: 'Practice with adaptive questions that get harder as you improve. Perfect for exam prep or skill building.',
  },
  {
    icon: LayoutDashboard,
    title: 'Personal Dashboard',
    copy: 'A bird’s eye view of your learning journey across all subjects and quizzes.',
  },
  {
    icon: Compass,
    title: 'Smart Recommendations',
    copy: 'Our AI analyzes your weak spots and suggests specific topics to focus on next.',
  },
  {
    icon: BarChart3,
    title: 'Detailed Performance History',
    copy: 'Track your improvement over time with granular analytics for every quiz session.',
  },
];

export const STEPS: StepItem[] = [
  {
    title: 'Create Account',
    copy: 'Sign up in seconds and choose your learning preferences.',
  },
  {
    title: 'Generate Quiz',
    copy: 'Paste a URL or text and get a custom quiz instantly.',
  },
  {
    title: 'Practice',
    copy: 'Answer questions and get immediate AI feedback.',
  },
  {
    title: 'Track',
    copy: 'Watch your mastery score grow over time.',
  },
];

export const BENEFITS: FeatureItem[] = [
  {
    icon: InfinityIcon,
    title: 'Unlimited personal quizzes',
  },
  {
    icon: Award,
    title: 'AI-driven mastery tracking',
  },
  {
    icon: ShieldCheck,
    title: 'Ad-free learning experience',
  },
];

export const QUALITY_STANDARDS: FeatureItem[] = [
  {
    icon: Layers,
    title: "Bloom's Taxonomy",
    copy: 'Map questions to cognitive levels: Knowledge, Application, or Synthesis.',
  },
  {
    icon: CheckCircle2,
    title: 'Smart MCQs',
    copy: 'AI-generated distractors that are plausible and help test deep understanding.',
  },
  {
    icon: BookOpen,
    title: 'Auto Explanations',
    copy: 'Detailed rationales for every answer to reinforce learning instantly.',
  },
  {
    icon: FileText,
    title: 'Instant Creation',
    copy: 'Convert long documents into quizzes in seconds with advanced NLP.',
  },
];

export const TESTIMONIAL = {
  quote:
    '“Qwizo has completely changed how I study for my medical exams. The AI explanations are like having a tutor 24/7.”',
  author: 'Sarah J.',
  role: 'Medical Student',
  initials: 'SJ',
};

export const HERO_BADGE = {
  icon: Sparkles,
  text: 'The future of personal learning is here',
};
