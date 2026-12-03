# Architectural & Product Decisions

## Decision Log

### 1. Project Type & Visual Identity
- **Decision**: Adopt the exact Google AI Studio UI from `C:\Users\User\Downloads\gta-6-clipping-mastery`.
- **Reason**: Clean editorial high-conversion canvas design (`#FAFAFB`), Royal Blue (`#1D4ED8`) CTA buttons with sheen hover animation, and verified green badges.

### 2. Payment Gateway & Real Cropped QR
- **Decision**: PhonePe screenshot cropped strictly to the exact square QR code (370x370 px) with centered PhonePe icon.
- **Download QR Feature**: Added `[📥 Download QR Code]` button for instant PNG download.
- **UPI Details**: `dheerajkiroriwal@ybl` (Beneficiary: Dheeraj Kiroriwal).

### 3. Telegram Onboarding Integration
- **Decision**: Set official mentor Telegram username to `@Eliteclippers1` across all checkout confirmation buttons and deep-links (`https://t.me/Eliteclippers1`).
- **Reason**: Allows students to submit payment proof screenshots and initiate instant 1-on-1 onboarding chat directly with the mentor.

### 4. Pricing & Deliverables (Legacy Initial)
- **Decision**: Lifetime VIP Pass initially at ₹1,999. (Superseded by Decision 6 and 7).

### 5. Quantix Cosmic Dark UI Migration
- **Decision**: Full migration of the latest source code from `C:\Users\User\Downloads\new ui gta6 clipping mentorship`.
- **Reason**: Upgrades visual theme to a premium Quantix-inspired cosmic dark canvas (`#07050F`) with luminous violet gradients, live marquee metrics, and expanded real proof items.

### 6. AI Income Pro Dashboard, 8 Modules, & Monthly Validity Model (₹499 / ₹999)
- **Decision**: Introduced 1+1 Month (₹499) and 1+2 Months (₹999) monthly validity structure.

### 7. Full UI Migration from gta-6-clipping-mastery (2)
- **Decision**:
  - Adopt the exact UI layout from `C:\Users\User\Downloads\gta-6-clipping-mastery (2)`:
    - Immediate top visibility for both plans: Starter (1+1 Mo @ ₹499) & Pro All-Software (1+2 Mo @ ₹999 with all future software free).
    - 12 Student Reviews Section with verified photos, earnings, and 4.9/5 overall rating.
    - 8 Course Modules with dedicated Instagram Automation Software bonus module.
    - Preserved Dheeraj Kiroriwal's PhonePe QR, UPI `dheerajkiroriwal@ybl`, and Telegram `@Eliteclippers1`.

### 8. Payment Gateway Update (PhonePe QR, dheerajkiroriwal@axl, & USDT TRC-20)
- **Decision**:
  - UPI ID updated to `dheerajkiroriwal@axl` (Beneficiary: Dheeraj Kiroriwal).
  - PhonePe QR updated to the latest merchant square QR provided by user.
  - Crypto USDT (Tron TRC-20) wallet address updated to `TFH1z3sC2MHPGZpw3KvTt9QegbJJCyD8ii`.
  - Removed outdated placeholder USDT QR image (`photo_2026-10-26_18-09-56_aa206d06.jpg` from the legacy downloaded template) to prevent any wrong scanning; display only the verified text address with clean "Copy Address" button.
  - Added mandatory payment verification requirement: user must send payment screenshot to mentor Telegram `@Eliteclippers1` (`https://t.me/Eliteclippers1`) to complete verification and receive course access.
- **Reason**: Eliminates risk of sending crypto to unintended template addresses and streamlines instant verification via direct 1-on-1 mentor onboarding upon transfer confirmation.

### 9. Brand Repositioning from GTA 6 Clipping to RewardHub Pro
- **Decision**:
  - Rebranded site-wide from "GTA 6 Clipping Mentorship" to **RewardHub Pro** (`Content Rewards, Viral Reels & Instagram Automation Mentorship`), replacing `GTA6-` order references with `RWHB-`.
  - Removed the `Grand Theft Auto VI` module graphic and the `Duel.com [CLIPPING]` proof image (#5), leaving **8 clean verified payout/analytics proofs** (including official Content Rewards dashboards & receipts).
  - Replaced misleading `"100% Guaranteed Campaign Approval — Start Earning From Day 1"` bullet with honest `"Priority Brand Campaign Approval & Fast-Track Onboarding"`.
  - Retained `@Eliteclippers1` as the working Telegram destination pending user confirmation during localhost review.
- **Reason**: Broadens user acquisition beyond GTA 6/clipping searches while honestly communicating short-form Content Rewards, brand campaigns, and social automation workflows without deceptive bait-and-switch.

### 10. Plan Pricing Revision (₹99 Starter / ₹499 Pro)
- **Decision**:
  - Reduced Starter Monthly (`1+1 Months`) from ₹499 to **₹99** (`~~₹499~~` Save 80%; PKR `Rs. 330`; USD `$2` to cover TRC-20 network fees cleanly).
  - Reduced Pro All-Software (`1+2 Months`) from ₹999 to **₹499** (`~~₹1,497~~` Save 67%; PKR `Rs. 1,650`; USD `$6`).
- **Reason**: Lowers initial student entry barrier on localhost for conversion testing prior to final live deployment.

### 11. Matched Gradient Medallion Icons on Plan Feature Lists (`PlanFeatureList.tsx`)
- **Decision**: Replaced plain green checkmarks inside Starter & Pro plan cards with topic-matched glowing gradient square icon medallions matching `ModulesSection.tsx`.
- **Reason**: Improves visual hierarchy, visual continuity with the 8-module dashboard section, and fast scannability on both desktop and mobile cards.

### 12. First-Glance IG / Facebook / YouTube Work-To-Payout Overview (`WorkOverviewStrip.tsx`)
- **Decision**: Added an instant top-fold workflow explainer (`Instagram`, `Facebook`, `YouTube` platform pills + `01 Kaam Hum Khud Denge → 02 Aap Kaam Complete Karoge → 03 Sidha Aapko Paise Milenge` + compact verified metrics bar) above the pricing cards, leaving mentorship plan card copy 100% untouched per user constraint.
- **Reason**: Ensures first-time visitors immediately grasp what platforms they will work on, who supplies tasks, and how payouts work within 3 seconds of landing.

### 13. Official Domain & Vercel Project Rename to `rewardhub-pro`
- **Decision**:
  - Added and verified **`rewardhub-pro.vercel.app`** on the Vercel project via Vercel MCP (`add_project_domain`).
  - Renamed Vercel project from `gta6-mentorship` to **`rewardhub-pro`** (`update_project`).
- **Reason**: Matches the `RewardHub Pro` rebrand cleanly across public URLs and project settings.

### 14. Top Headline Update to "FB, Instagram & YouTube Par Reels Dalkar Paise Kamao"
- **Decision**: Replaced top hero `<h1>` and `WorkOverviewStrip` Step 01/02 wording to explicitly highlight earning via uploading Reels/Shorts on Facebook, Instagram, and YouTube while keeping mentorship plan cards intact.
- **Reason**: Maximizes first-visit clarity so users instantly understand the core activity (Reels uploads) and payout mechanism.

### 15. Infinite Horizontal Marquee for Student Reviews (`StudentReviewsSection.tsx`)
- **Decision**: Replaced the vertical 12-card static review grid with a seamless infinite horizontal marquee track (`.animate-marquee-reviews` using GPU `marquee-scroll`) matching the Verified Proof Metrics ticker, featuring edge gradient fade masks, hover/focus pause, `4x` duplication on small filtered subsets (`<= 4` items) to prevent blank gaps on wide screens, and proportional `animationDuration`.
- **Reason**: Matches the user's preferred horizontal ticker motion consistently while keeping page height compact and reviews readable on hover.

### 16. Mobile-First Responsive Overhaul
- **Decision**:
  - Stacked Starter & Pro plan cards full-width below `md` (`grid-cols-1 md:grid-cols-2`) so phone users get comfortable `24×24px` badges and `13px+` typography instead of cramped ~170px columns.
  - Set `text-base sm:text-sm` (`16px` on mobile) on Checkout inputs/select to eliminate iOS/Android auto-zoom, enlarged mobile QR display (`160×160px`), converted the mobile UPI app trigger into a full-width touch button, and upgraded `MobileStickyBar` to support instant Starter (`₹99`) and Pro (`₹499`) taps with `env(safe-area-inset-bottom)`.
- **Reason**: Primary traffic visits from mobile devices and needs zero squishing, crisp readability, and effortless 1-thumb checkout.

### 17. Dedicated `/reviews` 2nd Page Replaced by `/results` Payment Proofs 2nd Page (`src/utils/navigation.ts`)
- **Decision**:
  - Restored `StudentReviewsSection` (12 reviews marquee) back onto the main landing page (`/`) immediately after `PricingSection`.
  - Moved `ProofVault` (8 verified bank, USDT & Content Rewards student payment proofs) onto a dedicated **2nd page (`/results`, with `/proofs` & `/payment-proofs` aliases)** wired to the hero `"See My & My Students' Results"` CTA, Header `"Results (8)"` link, and Footer `"Results (8)"` link, while Header `"Reviews"` and Footer `"Reviews (12)"` point to `/#reviews`.
  - Added a top `"Back to Main Page & Plans"` navigation link and bottom `"Join Mentorship Now"` Checkout strip inside `ProofVault.tsx`, plus a legacy `/reviews` -> `/#reviews` scroll helper (`resolveInitialSectionHash`) so old `/reviews` URLs resolve smoothly to the reviews section on `/`.
  - Verified [vercel.json](file:///c:/Users/User/Videos/gta%20cource/vercel.json) already provides `"source": "/(.*)" -> "destination": "/index.html"` SPA rewrites so direct `/results` refreshes work in production without 404.
- **Reason**: Matches user preference: keep social proof reviews visible inline on the main page while isolating detailed payment proof screenshots into their own focused 2nd page triggered by `"See My & My Students' Results"`.

### 18. Studio-Grade Opening Hero Animation (`HeroWordmarkStage.tsx`, `FluidHeroBackdrop.tsx`)
- **Decision**:
  - Modeled the top hero opening sequence after `fbkartstudio.com`'s architectural motion while tailoring 100% of copy, gradient palette, and features to **RewardHub Pro** (`#07050F` canvas, violet-to-gold wordmark gradient, emerald/amber/rose feature orbs: `Direct Brand Work`, `Free Insta Software`, `FB · IG · YT Reels`, `UPI & USDT Payouts`, plus `Phone + PC Workflow` and `Instant VIP Access` icon orbs).
  - Used a local `HeroWordmarkStage` + hero-scoped `FluidHeroBackdrop` `<canvas>` (24 animated lines capped at 30fps on desktop; 16 lightweight static lines on mobile `<=767px`; `prefers-reduced-motion: reduce` fallback) instead of heavyweight video backgrounds or full-page 60fps loops.
  - Kept the hero `<h1>` headline static as **"FB, Instagram & YouTube Par Reels Dalkar Paise Kamao"** per user preference (no rotating keyword swapper), keeping starter (`₹99`) and Pro (`₹499`) mentorship cards completely untouched below.
- **Reason**: Delivers high-impact first-impression motion on `localhost` first while keeping the headline message direct and uncluttered on both desktop and mobile screens.

### 19. 12-Second Initial Entry Delay on Live Buyer Popup (`src/utils/liveBuyers.ts`)
- **Decision**: Increased `LIVE_BUYER_TIMING.initialDelayMs` from `2000ms` to `12000ms` (within the 10–15 second window requested) while retaining the existing 11–14 second return cadence once active.
- **Reason**: Prevents the floating social-proof toast from cluttering the user's first view of the new hero opening animation and mobile screen upon page load.
