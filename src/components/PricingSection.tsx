import { motion } from 'motion/react';
import {
  ArrowRight,
  Crown,
  Headphones,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import { MARQUEE_METRICS } from '../data/content';
import { RESULTS_ROUTE } from '../utils/navigation';
import {
  CURRENCY_META,
  CurrencyCode,
  PRICING_PLANS,
  PlanId,
  getPlanPriceInfo,
} from '../utils/pricing';
import { PlanFeatureList } from './PlanFeatureList';
import { WorkOverviewStrip } from './WorkOverviewStrip';

interface PricingSectionProps {
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onSelectPlan: (planId: PlanId) => void;
  onOpenResultsPage: () => void;
}

const CURRENCIES: CurrencyCode[] = ['INR', 'PKR', 'USD'];

export function PricingSection({
  currency,
  onCurrencyChange,
  onSelectPlan,
  onOpenResultsPage,
}: PricingSectionProps) {
  const starterPlan = PRICING_PLANS.starter;
  const proPlan = PRICING_PLANS.pro;
  const starterPrice = getPlanPriceInfo('starter', currency);
  const proPrice = getPlanPriceInfo('pro', currency);

  return (
    <section
      id="pricing"
      className="relative overflow-hidden scroll-mt-20 pt-6 pb-12 sm:pt-9 sm:pb-16"
    >
      {/* Subtle Cosmic Indigo Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="cosmic-grid-bg absolute inset-0 opacity-75" />
        <div
          className="absolute left-1/2 top-[-160px] h-[520px] w-[1080px] -translate-x-1/2 rounded-full opacity-80 blur-[120px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.48) 0%, rgba(76, 29, 149, 0.22) 48%, rgba(7, 5, 15, 0) 76%)',
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8">
        {/* TOP HEADLINE + FIRST-GLANCE WORK EXPLAINER — Compact so Both Plans Appear Immediately Below */}
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-semibold text-violet-300">
            <span className="inline-flex items-center gap-1 text-amber-300">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>4.9/5 Rated</span>
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>RewardHub Pro Mentorship (Phone + PC)</span>
          </div>

          <h1 className="mx-auto mt-2.5 max-w-4xl font-display text-[26px] font-extrabold leading-[1.14] tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
            FB, Instagram &amp; YouTube Par{' '}
            <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
              Reels Dalkar Paise Kamao
            </span>
          </h1>

          <p className="mx-auto mt-2.5 max-w-2xl text-[13px] leading-relaxed text-zinc-300 sm:text-sm">
            Kaam hum denge, Reels/Shorts viral kaise karni hai wo bhi hum sikhayenge + Free Insta Software — aap{' '}
            <strong className="font-semibold text-white">FB, Instagram &amp; YouTube</strong> par Reels daloge aur seedha{' '}
            <strong className="font-semibold text-emerald-300">Bank / UPI / USDT</strong> me paise milenge!
          </p>

          <WorkOverviewStrip />

          {/* Compact Currency Switcher + Jump to Results & Reviews */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <div
              role="group"
              aria-label="Select pricing currency"
              className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.05] p-1 backdrop-blur-md"
            >
              {CURRENCIES.map((code) => {
                const active = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onCurrencyChange(code)}
                    aria-pressed={active}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {CURRENCY_META[code].label}
                  </button>
                );
              })}
            </div>

            <motion.a
              href={RESULTS_ROUTE}
              onClick={(event) => {
                event.preventDefault();
                onOpenResultsPage();
              }}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className="results-cta-animated group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-400/45 bg-gradient-to-r from-violet-600/35 via-purple-600/25 to-emerald-500/20 px-4.5 py-2.5 text-xs font-bold text-white transition-colors hover:border-emerald-300/75 hover:from-violet-600/45 hover:to-emerald-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <TrendingUp className="h-3.5 w-3.5 shrink-0 text-emerald-300 transition-transform group-hover:scale-110" aria-hidden="true" />
              <span className="relative z-10">See My &amp; My Students&apos; Results</span>
              <motion.span
                aria-hidden="true"
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 inline-flex items-center"
              >
                <ArrowRight className="h-3.5 w-3.5 text-amber-300" />
              </motion.span>
            </motion.a>
          </div>
        </div>

        {/* DIRECT MENTORSHIP PLANS — Stacked Full-Width on Mobile, Side-by-Side on Tablet/Desktop */}
        <div
          data-testid="plans-comparison-grid"
          className="mx-auto mt-6 grid max-w-5xl grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6 sm:mt-7"
        >
          {/* PLAN 1: ₹99 Starter Monthly Program (1+1 Month = 2 Months Total) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="glass-card flex h-full min-w-0 flex-col justify-between rounded-2xl p-5 sm:rounded-3xl sm:p-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-emerald-300">
                  {starterPlan.bonusDurationBadge} · 2 Months Total
                </span>
                <span className="font-mono text-xs font-semibold text-zinc-400">
                  Monthly Program
                </span>
              </div>

              <h2 className="mt-2 font-display text-xl font-extrabold leading-tight text-white sm:text-2xl">
                {starterPlan.name}
              </h2>
              <p className="mt-1.5 text-[13px] leading-snug text-zinc-400 sm:min-h-[2.5rem] sm:text-sm">
                {starterPlan.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap items-baseline gap-2.5 border-b border-white/[0.08] pb-4 sm:mt-5 sm:pb-5">
                <span className="font-mono text-4xl font-extrabold text-white tabular-nums sm:text-5xl">
                  {starterPrice.currentFormatted}
                </span>
                <span className="text-xs font-semibold text-emerald-300">
                  {starterPlan.billingCycleLabel}
                </span>
                {starterPrice.regularFormatted && (
                  <span className="font-mono text-sm text-zinc-500 line-through tabular-nums">
                    {starterPrice.regularFormatted}
                  </span>
                )}
              </div>

              <PlanFeatureList
                planId="starter"
                features={starterPlan.features}
                textClassName="text-zinc-200"
              />

              <div className="mt-4 flex items-start gap-2 rounded-2xl border border-violet-400/20 bg-violet-500/[0.08] p-3.5 text-xs leading-relaxed text-violet-100/90 sm:mt-5">
                <Sparkles
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-300"
                  aria-hidden="true"
                />
                <span>{starterPlan.shortNote}</span>
              </div>
            </div>

            <motion.button
              type="button"
              onClick={() => onSelectPlan('starter')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-violet-400/50 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 sm:mt-6 sm:min-h-[50px] sm:px-6 sm:py-3.5"
            >
              <span>
                {starterPlan.ctaLabel} ({starterPrice.currentFormatted})
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </motion.button>
          </motion.div>

          {/* PLAN 2: ₹499 Pro All-Software Program (1+2 Months = 3 Months Total) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="vip-cosmic-card relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-5 sm:rounded-3xl sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-wide text-amber-300">
                  Most Popular · {proPlan.bonusDurationBadge} (3 Months Total)
                </span>
                <Crown className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
              </div>

              <h2 className="mt-2 font-display text-xl font-extrabold leading-tight text-white sm:text-2xl">
                {proPlan.name}
              </h2>
              <p className="mt-1.5 text-[13px] leading-snug text-violet-100/85 sm:min-h-[2.5rem] sm:text-sm">
                {proPlan.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap items-baseline gap-2.5 border-b border-white/[0.12] pb-4 sm:mt-5 sm:pb-5">
                <span className="font-mono text-4xl font-extrabold text-amber-400 tabular-nums sm:text-5xl">
                  {proPrice.currentFormatted}
                </span>
                <span className="text-xs font-semibold text-emerald-300">
                  {proPlan.billingCycleLabel}
                </span>
                {proPrice.regularFormatted && (
                  <span className="font-mono text-sm font-medium text-zinc-400 line-through tabular-nums sm:text-base">
                    {proPrice.regularFormatted}
                  </span>
                )}
                {proPrice.savingsPercent && (
                  <span className="font-mono text-xs font-bold text-emerald-300">
                    · Save {proPrice.savingsPercent}%
                  </span>
                )}
              </div>

              <PlanFeatureList
                planId="pro"
                features={proPlan.features}
                textClassName="text-white"
              />

              <div className="mt-4 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-100 sm:mt-5">
                {proPlan.shortNote}
              </div>
            </div>

            <motion.button
              type="button"
              onClick={() => onSelectPlan('pro')}
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="btn-sheen gold-cta-glow mt-5 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[14px] font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:mt-6 sm:min-h-[52px] sm:px-6 sm:text-[15px]"
            >
              <span>
                {proPlan.ctaLabel} ({proPrice.currentFormatted})
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </motion.button>
          </motion.div>
        </div>

        {/* Direct Mentor & Paid Work Group Onboarding Strip */}
        <div className="mx-auto mt-7 max-w-5xl rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-5">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
              <Headphones className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-white sm:text-base">
                Instant Software Delivery + Monthly Paid Work Group Onboarding
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                Payment ke 5 minute ke andar aapko Telegram VIP work group,
                ready-made Instagram Automation Software, earning roadmap aur
                live brand campaign tasks mil jate hain.
              </p>
            </div>
          </div>
          <span className="mt-3 shrink-0 font-mono text-xs font-semibold text-emerald-300 sm:mt-0">
            UPI · USDT TRC-20 · EasyPaisa
          </span>
        </div>
      </div>

      {/* Verified Proof Metrics Infinite Marquee */}
      <div className="mt-10 border-y border-white/[0.07] bg-white/[0.02] py-3">
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#07050F] to-transparent sm:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#07050F] to-transparent sm:w-28" />
          <div className="animate-marquee flex items-center gap-8 pr-8">
            {[...MARQUEE_METRICS, ...MARQUEE_METRICS].map((metric, idx) => (
              <div
                key={`${metric.label}-${idx}`}
                className="flex shrink-0 items-center gap-2 text-xs"
              >
                <span className="font-medium text-zinc-400">{metric.label}</span>
                <span aria-hidden="true" className="text-white/25">
                  /
                </span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
