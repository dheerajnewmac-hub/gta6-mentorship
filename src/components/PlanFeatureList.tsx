import {
  Award,
  Bot,
  Briefcase,
  CalendarCheck,
  Check,
  Clapperboard,
  Coins,
  Crown,
  Headphones,
  Instagram,
  Layers,
  LucideIcon,
  Send,
  ShieldCheck,
  TrendingUp,
  Video,
} from 'lucide-react';
import { PlanId } from '../utils/pricing';

interface FeatureBadgeStyle {
  icon: LucideIcon;
  gradient: string;
  glow: string;
}

const DEFAULT_BADGE: FeatureBadgeStyle = {
  icon: Check,
  gradient: 'from-emerald-400 to-teal-600',
  glow: 'shadow-[0_0_12px_rgba(16,185,129,0.4)]',
};

const PLAN_FEATURE_BADGES: Record<PlanId, readonly FeatureBadgeStyle[]> = {
  starter: [
    {
      icon: CalendarCheck,
      gradient: 'from-emerald-400 to-teal-600',
      glow: 'shadow-[0_0_12px_rgba(16,185,129,0.45)]',
    },
    {
      icon: Clapperboard,
      gradient: 'from-fuchsia-500 to-indigo-600',
      glow: 'shadow-[0_0_12px_rgba(217,70,239,0.45)]',
    },
    {
      icon: Coins,
      gradient: 'from-amber-400 to-orange-500',
      glow: 'shadow-[0_0_12px_rgba(245,158,11,0.45)]',
    },
    {
      icon: Bot,
      gradient: 'from-sky-400 to-violet-600',
      glow: 'shadow-[0_0_12px_rgba(56,189,248,0.45)]',
    },
    {
      icon: Instagram,
      gradient: 'from-amber-400 via-pink-500 to-purple-600',
      glow: 'shadow-[0_0_12px_rgba(236,72,153,0.45)]',
    },
    {
      icon: Video,
      gradient: 'from-violet-500 to-fuchsia-600',
      glow: 'shadow-[0_0_12px_rgba(168,85,247,0.45)]',
    },
    {
      icon: ShieldCheck,
      gradient: 'from-lime-400 to-emerald-600',
      glow: 'shadow-[0_0_12px_rgba(52,211,153,0.45)]',
    },
    {
      icon: Send,
      gradient: 'from-sky-400 to-blue-600',
      glow: 'shadow-[0_0_12px_rgba(56,189,248,0.45)]',
    },
  ],
  pro: [
    {
      icon: Crown,
      gradient: 'from-amber-400 to-orange-500',
      glow: 'shadow-[0_0_14px_rgba(245,158,11,0.5)]',
    },
    {
      icon: Layers,
      gradient: 'from-violet-500 to-amber-500',
      glow: 'shadow-[0_0_14px_rgba(139,92,246,0.5)]',
    },
    {
      icon: Briefcase,
      gradient: 'from-emerald-400 to-teal-600',
      glow: 'shadow-[0_0_12px_rgba(16,185,129,0.45)]',
    },
    {
      icon: TrendingUp,
      gradient: 'from-lime-400 to-emerald-600',
      glow: 'shadow-[0_0_12px_rgba(52,211,153,0.45)]',
    },
    {
      icon: Coins,
      gradient: 'from-amber-400 to-orange-500',
      glow: 'shadow-[0_0_12px_rgba(245,158,11,0.45)]',
    },
    {
      icon: Instagram,
      gradient: 'from-amber-400 via-pink-500 to-purple-600',
      glow: 'shadow-[0_0_12px_rgba(236,72,153,0.45)]',
    },
    {
      icon: Award,
      gradient: 'from-violet-500 to-fuchsia-600',
      glow: 'shadow-[0_0_12px_rgba(168,85,247,0.45)]',
    },
    {
      icon: Headphones,
      gradient: 'from-fuchsia-500 to-rose-500',
      glow: 'shadow-[0_0_12px_rgba(236,72,153,0.45)]',
    },
    {
      icon: Clapperboard,
      gradient: 'from-fuchsia-500 to-indigo-600',
      glow: 'shadow-[0_0_12px_rgba(217,70,239,0.45)]',
    },
    {
      icon: Bot,
      gradient: 'from-sky-400 to-violet-600',
      glow: 'shadow-[0_0_12px_rgba(56,189,248,0.45)]',
    },
  ],
};

interface PlanFeatureListProps {
  planId: PlanId;
  features: readonly string[];
  textClassName: string;
}

/** Renders plan feature rows with matched gradient icon medallions. */
export function PlanFeatureList({
  planId,
  features,
  textClassName,
}: PlanFeatureListProps) {
  const badges = PLAN_FEATURE_BADGES[planId];

  return (
    <ul className="mt-3.5 space-y-2.5 sm:mt-5 sm:space-y-3">
      {features.map((feature, index) => {
        const badge = badges[index] ?? DEFAULT_BADGE;
        const Icon = badge.icon;

        return (
          <li
            key={feature}
            className={`flex items-start gap-2 text-[11px] leading-[1.4] sm:gap-3 sm:text-sm sm:leading-normal ${textClassName}`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gradient-to-br text-white ring-1 ring-white/25 sm:h-6 sm:w-6 sm:rounded-lg ${badge.gradient} ${badge.glow}`}
            >
              <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            </span>
            <span className="min-w-0 break-words">{feature}</span>
          </li>
        );
      })}
    </ul>
  );
}
