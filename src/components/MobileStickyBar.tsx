import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CurrencyCode, PlanId, getPlanPriceInfo } from '../utils/pricing';

interface MobileStickyBarProps {
  currency: CurrencyCode;
  onEnrollClick: (plan?: PlanId) => void;
}

export function MobileStickyBar({
  currency,
  onEnrollClick,
}: MobileStickyBarProps) {
  const starter = getPlanPriceInfo('starter', currency);
  const pro = getPlanPriceInfo('pro', currency);

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/[0.12] bg-[#0B0816]/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-lg items-center gap-2.5">
        <button
          type="button"
          onClick={() => onEnrollClick('starter')}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-bold text-white transition-colors active:scale-[0.97] hover:bg-white/[0.12]"
        >
          Starter {starter.currentFormatted}
        </button>

        <motion.button
          type="button"
          onClick={() => onEnrollClick('pro')}
          whileTap={{ scale: 0.97 }}
          className="btn-sheen gold-cta-glow inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold"
        >
          <span>Join Pro ({pro.currentFormatted})</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </motion.button>
      </div>
    </div>
  );
}
