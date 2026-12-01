import {
  Briefcase,
  Clapperboard,
  Facebook,
  Instagram,
  LucideIcon,
  Wallet,
  Youtube,
} from 'lucide-react';

interface PlatformBadge {
  name: string;
  role: string;
  icon: LucideIcon;
  gradient: string;
  glow: string;
}

interface WorkStepItem {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  glow: string;
}

const TARGET_PLATFORMS: readonly PlatformBadge[] = [
  {
    name: 'Instagram',
    role: 'Reels & Pages',
    icon: Instagram,
    gradient: 'from-amber-400 via-pink-500 to-purple-600',
    glow: 'shadow-[0_0_12px_rgba(236,72,153,0.45)]',
  },
  {
    name: 'Facebook',
    role: 'FB Reels & Pages',
    icon: Facebook,
    gradient: 'from-sky-400 to-blue-600',
    glow: 'shadow-[0_0_12px_rgba(59,130,246,0.45)]',
  },
  {
    name: 'YouTube',
    role: 'YT Shorts & Videos',
    icon: Youtube,
    gradient: 'from-rose-500 to-red-600',
    glow: 'shadow-[0_0_12px_rgba(239,68,68,0.45)]',
  },
];

const WORK_FLOW_STEPS: readonly WorkStepItem[] = [
  {
    step: 'STEP 01',
    title: 'Kaam Hum Khud Denge',
    description:
      'Join hote hi Telegram group me FB, Instagram & YouTube Reels campaigns + training & Free Software aapko milega.',
    icon: Briefcase,
    gradient: 'from-emerald-400 to-teal-600',
    glow: 'shadow-[0_0_14px_rgba(16,185,129,0.45)]',
  },
  {
    step: 'STEP 02',
    title: 'Reels / Shorts Dalkar Submit Karo',
    description:
      'Phone ya PC se roz 1–2 ghante bataye tarike se FB, Instagram & YouTube par Reels/Shorts daalkar kaam complete karo.',
    icon: Clapperboard,
    gradient: 'from-fuchsia-500 to-indigo-600',
    glow: 'shadow-[0_0_14px_rgba(217,70,239,0.45)]',
  },
  {
    step: 'STEP 03',
    title: 'Sidha Aapko Paise Milenge',
    description:
      'Kaam verify & approve hote hi payout sidha aapke Bank Account, UPI ya USDT wallet me aayega.',
    icon: Wallet,
    gradient: 'from-amber-400 to-orange-500',
    glow: 'shadow-[0_0_14px_rgba(245,158,11,0.5)]',
  },
];

/** Displays an at-a-glance 3-step IG/FB/YT work-to-payout overview in the first fold. */
export function WorkOverviewStrip() {
  return (
    <div className="relative mx-auto mt-4 max-w-5xl overflow-hidden rounded-2xl border border-amber-300/25 bg-gradient-to-b from-[#17112c]/95 via-[#100b21]/95 to-[#0a0717]/95 text-left shadow-[0_20px_50px_-22px_rgba(124,58,237,0.48),inset_0_1px_0_rgba(255,255,255,0.1)]">
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-amber-300/80 to-transparent"
      />

      {/* Supported Work Platforms Row */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-white/[0.08] bg-white/[0.02] px-3 py-2.5 sm:gap-3 sm:px-5">
        <span className="text-[11px] font-bold tracking-wide text-amber-300 sm:text-xs">
          In 3 Platforms Par Kaam Milega:
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {TARGET_PLATFORMS.map((platform) => {
            const Icon = platform.icon;
            return (
              <span
                key={platform.name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-white sm:text-xs"
              >
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br text-white ring-1 ring-white/25 ${platform.gradient} ${platform.glow}`}
                >
                  <Icon className="h-3 w-3" aria-hidden="true" />
                </span>
                <span>{platform.name}</span>
                <span className="hidden text-[10px] font-normal text-zinc-400 sm:inline">
                  ({platform.role})
                </span>
              </span>
            );
          })}
        </div>
      </div>

      {/* 3-Step Visual Work-To-Payout Flow */}
      <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
        {WORK_FLOW_STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.step} className="flex items-start gap-3 p-3.5 sm:p-4">
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ring-1 ring-white/25 ${item.gradient} ${item.glow}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-bold tracking-wider text-amber-300">
                  {item.step}
                </p>
                <h2 className="mt-0.5 font-display text-sm font-extrabold text-white">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compact Verified Earnings Proof Strip */}
      <div className="grid grid-cols-3 divide-x divide-white/[0.08] border-t border-white/[0.08] bg-white/[0.025] px-2 py-2.5 sm:px-6">
        <div className="px-1 text-center sm:px-3">
          <p className="font-mono text-[15px] font-extrabold tracking-tight text-white tabular-nums sm:text-lg">
            ₹42,282+
          </p>
          <p className="text-[10.5px] font-medium text-zinc-400 sm:text-[11px]">
            SBI Bank Transfer
          </p>
        </div>
        <div className="px-1 text-center sm:px-3">
          <p className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400 bg-clip-text font-mono text-[15px] font-extrabold tracking-tight text-transparent tabular-nums sm:text-lg">
            $953.16
          </p>
          <p className="text-[10.5px] font-medium text-zinc-400 sm:text-[11px]">
            USDT Reward Payout
          </p>
        </div>
        <div className="px-1 text-center sm:px-3">
          <p className="bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text font-mono text-[15px] font-extrabold tracking-tight text-transparent tabular-nums sm:text-lg">
            1.3M+
          </p>
          <p className="text-[10.5px] font-medium text-zinc-400 sm:text-[11px]">
            Verified Views
          </p>
        </div>
      </div>
    </div>
  );
}
