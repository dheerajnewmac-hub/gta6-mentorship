import { ProofItem } from '../utils/proofFilter';

export const USDT_WALLET_INFO = {
  network: 'Tron (TRC-20)',
  asset: 'USDT',
  address: 'TFH1z3sC2MHPGZpw3KvTt9QegbJJCyD8ii',
  warning: 'Only send Tron (TRC-20) assets to this address. Other networks will be lost.',
};

export const MARQUEE_METRICS = [
  { label: 'Creator USDT Payout', value: '$953.16 USDT' },
  { label: 'SBI Bank Settlement', value: '₹42,282.27' },
  { label: '30-Day Verified Views', value: '1,302,905 Views' },
  { label: 'Content Rewards Dashboard #1', value: '$658.30 Paid' },
  { label: 'High-RPM Campaign Pool', value: '$641.55 Paid' },
  { label: 'Multi-Payout Pipeline', value: '$518.18 Total' },
  { label: 'Official Payout Email', value: '$76.34 Credited' },
  { label: 'Campaign Approval Rate', value: '95%+ Approved' },
];

export const PROOF_ITEMS: ProofItem[] = [
  {
    id: 'sbi-bank-transfer',
    category: 'payouts',
    title: 'Direct SBI Bank Transfer (Brand Reward Payout)',
    platform: 'State Bank of India · Bank Wire',
    timeframe: '20–21 Nov · 2-Day Settlement',
    headlineMetric: {
      INR: '₹42,282.27',
      PKR: 'Rs. 1,41,500',
      USD: '$467.21',
    },
    secondaryMetric: '+$467.21 Invoice Received',
    caption:
      '20 Nov ko $467.21 Content Rewards invoice receive hua aur 21 Nov ko seedha mere State Bank of India account me ₹42,282.27 credit hua.',
    imageSrc: '/assets/aistudio/IMG_20261121_151537_241_43254979.png',
    imageAlt:
      'Verified payout screenshot showing +$467.21 payment received from Deval Limited on 20 Nov and ₹42,282.27 INR transferred to State Bank of India on 21 Nov',
    verifiedSource: 'Real Bank Settlement',
    breakdown: [
      { label: 'Invoice Payment Received (20 Nov)', value: '+$467.21 USD' },
      { label: 'Transferred to SBI Bank (21 Nov)', value: '₹42,282.27 INR' },
      { label: 'Sprint Window', value: '2–3 Days Campaign Cycle' },
      { label: 'Program', value: 'Brand Content Rewards' },
    ],
    chartPoints: [30, 48, 66, 84, 100],
  },
  {
    id: 'usdt-reward-953',
    category: 'payouts',
    title: 'USDT Creator Reward Payout — $953.16 Received',
    platform: 'Direct USDT (TRC-20) Wallet Settlement',
    timeframe: 'Verified Trust Wallet Balance',
    headlineMetric: {
      INR: '₹80,500+',
      PKR: 'Rs. 2,67,000+',
      USD: '$953.16',
    },
    secondaryMetric: '953.34 USDT · Direct Wallet Payout',
    caption:
      'Yeh $953.16 (953.34 USDT) direct international brand reward campaigns ki payment hai jo seedha personal wallet me receive hui. Complete global payout setup mentorship me milega.',
    imageSrc:
      '/assets/aistudio/Screenshot_20261115-103750_Trust_Wallet_f09c8093.png',
    imageAlt:
      'Trust Wallet screenshot showing $953.16 (953.34 Tether USDT on Tron) received from creator reward payouts',
    verifiedSource: 'Verified USDT Payout',
    breakdown: [
      { label: 'Payout Source', value: 'Creator Brand Rewards' },
      { label: 'Amount Credited', value: '$953.16 (953.34 USDT)' },
      { label: 'INR Equivalent', value: '₹80,500+ Direct Crypto' },
      { label: 'Settlement Network', value: 'Tether USDT (Tron TRC-20)' },
    ],
    chartPoints: [38, 56, 74, 90, 100],
  },
  {
    id: 'payout-pipeline-518',
    category: 'payouts',
    title: '$518+ Verified Multi-Payout Reward Pipeline',
    platform: 'RewardHub Network · 20 Live Payouts',
    timeframe: '14 Received · 2 Arriving · 4 Queued',
    headlineMetric: {
      INR: '₹43,750+',
      PKR: 'Rs. 1,45,000+',
      USD: '$518.18',
    },
    secondaryMetric: '$348.66 Received + $169.52 Active',
    caption:
      '14 payouts already bank me received ($348.66), 2 payouts arriving ($79.00) aur 4 active submissions still accumulating ($90.52). Exact private portal access mentorship me milega.',
    imageSrc: '/assets/aistudio/IMG_20261122_000005_670_18efd613.jpg',
    imageAlt:
      'Mobile payout dashboard screenshot showing Received (14): $348.66, Arriving (2): $79.00, and Queued (4): $90.52 still accumulating',
    verifiedSource: 'Live Mobile App Payouts',
    breakdown: [
      { label: 'Received (14 Payouts)', value: '$348.66 USD' },
      { label: 'Arriving Next (2 Payouts)', value: '$79.00 USD' },
      { label: 'Queued & Accumulating (4)', value: '$90.52 USD' },
      { label: 'Combined Pipeline Total', value: '$518.18 USD' },
    ],
    chartPoints: [34, 52, 68, 86, 100],
  },
  {
    id: 'payout-email-receipt-76',
    category: 'payouts',
    title: 'Official Content Rewards Email Payout Receipt',
    platform: 'Content Rewards Portal · Email Receipt',
    timeframe: '7:51 AM · Direct Auto-Payout',
    headlineMetric: {
      INR: '₹6,450+',
      PKR: 'Rs. 21,380+',
      USD: '$76.34',
    },
    secondaryMetric: '"You just got paid!" Verified Email',
    caption:
      'Subah uthte hi inbox me aise official auto-payout emails aate hain — $76.34 directly credited from Content Rewards. Saare private portals mentorship me bataye jayenge.',
    imageSrc: '/assets/aistudio/2e80767a13b71dd033266934e496a622_c74314e6.jpg',
    imageAlt:
      'Official inbox payout receipt reading You just got paid! $76.34 credited directly from Content Rewards',
    verifiedSource: 'Official Email Receipt',
    breakdown: [
      { label: 'Platform Access', value: 'Revealed Inside Mentorship' },
      { label: 'Single Email Payout', value: '$76.34 USD' },
      { label: 'Payout Mode', value: 'Direct Card / Bank Credit' },
      { label: 'Timestamp', value: '7:51 AM Verified Inbox' },
    ],
    chartPoints: [30, 50, 64, 78, 90],
  },
  {
    id: 'reward-dashboard-acct-1',
    category: 'payouts',
    title: 'Verified Content Rewards Account #1',
    platform: 'Private Portal · Brand Reel Campaigns',
    timeframe: '2–3 Days Active Campaign',
    headlineMetric: {
      INR: '₹5,180+',
      PKR: 'Rs. 17,200+',
      USD: '$61.43',
    },
    secondaryMetric: '+$31.81 Arriving & Queued',
    caption:
      'Short-form brand Reels se 5 payouts already received ($61.43), $9.53 arriving aur $22.28 still accumulating — roz $16+ live creator rewards.',
    imageSrc: '/assets/aistudio/IMG_20261121_150736_259_fa73abac.jpg',
    imageAlt:
      'Mobile earnings dashboard screenshot showing $61.43 lifetime earned, $16.43 today, $9.53 arriving, and $22.28 queued',
    verifiedSource: 'Live Mobile App Screenshot',
    breakdown: [
      { label: 'Received (5 Payouts)', value: '$61.43 USD' },
      { label: 'Today Earnings', value: '$16.43 USD' },
      { label: 'Arriving Next (1 Payout)', value: '$9.53 USD' },
      { label: 'Queued & Accumulating (4)', value: '$22.28 USD' },
    ],
    chartPoints: [24, 42, 58, 76, 92],
  },
  {
    id: 'analytics-1-3m-views',
    category: 'analytics',
    title: '1.3M+ Views & $658.30 Verified Campaign Analytics',
    platform: 'YouTube · TikTok · Reels · X',
    timeframe: 'Last 30 Days · 85/90 Approved',
    headlineMetric: {
      INR: '₹55,600+',
      PKR: 'Rs. 1,84,300+',
      USD: '$658.30',
    },
    secondaryMetric: '1,302,905 Total Views',
    caption:
      'Sirf 2 active brand reward campaigns me 1.3 Million+ organic views aur 85 approved submissions ke sath $658.30 direct payout unlock hua.',
    imageSrc:
      '/assets/aistudio/RDT_20261122_00081540817089714076432__1___1__608f1adc.jpg',
    imageAlt:
      'Clean analytics dashboard showing 1,302,905 views, $658.3 payouts, 85 approved out of 90 submissions, and 2 active campaigns',
    verifiedSource: 'Live Analytics Dashboard',
    breakdown: [
      { label: 'Total Verified Views (30 Days)', value: '1,302,905 Views' },
      { label: 'Total Campaign Payouts', value: '$658.30 USD' },
      { label: 'Submissions Approved', value: '85 / 90 (94.4%)' },
      { label: 'Active Campaigns', value: '2 Parallel Campaigns' },
    ],
    chartPoints: [22, 46, 62, 85, 100],
  },
  {
    id: 'reward-dashboard-acct-2',
    category: 'payouts',
    title: 'Verified Content Rewards Account #2',
    platform: 'Content Rewards App · Secondary Page',
    timeframe: 'This Week · 8 Verified Payouts',
    headlineMetric: {
      INR: '₹3,820+',
      PKR: 'Rs. 12,670+',
      USD: '$45.26',
    },
    secondaryMetric: '8 Payouts Received',
    caption:
      'Second creator page se isi week $27.98 aur total $45.26 Content Rewards me received (8 verified payouts + 7 more submissions queued).',
    imageSrc: '/assets/aistudio/IMG_20261121_150735_875_a6eb03da.jpg',
    imageAlt:
      'Secondary Content Rewards dashboard screenshot showing $45.26 lifetime earned, $27.98 this week, 8 payouts received, and 7 queued',
    verifiedSource: 'Live Mobile App Screenshot',
    breakdown: [
      { label: 'Total Received (8 Payouts)', value: '$45.26 USD' },
      { label: 'Earned This Week', value: '$27.98 USD' },
      { label: 'Queued Submissions Earning', value: '7 Posts ($1.66+)' },
      { label: 'Working Device', value: 'Phone / Basic Laptop' },
    ],
    chartPoints: [18, 35, 55, 74, 88],
  },
  {
    id: 'analytics-304k-views',
    category: 'analytics',
    title: '304K Views & $641.55 High-RPM Reward Dashboard',
    platform: 'Multi-Platform Analytics · 38/39 Approved',
    timeframe: '30-Day High-RPM Window',
    headlineMetric: {
      INR: '₹54,200+',
      PKR: 'Rs. 1,79,600+',
      USD: '$641.55',
    },
    secondaryMetric: '304,357 Views · 97.4% Approval',
    caption:
      'High-RPM reward pool strategy se sirf 304,357 views par $641.55 payout generate hua — 39 me se 38 submissions cleanly approve hui.',
    imageSrc:
      '/assets/aistudio/RDT_20261122_0007532720198075501011420__2___1__dc6728cc.jpg',
    imageAlt:
      'Clean horizontal analytics bar showing 304,357 views, $641.55 payouts, 38 approved of 39 submissions, and 1 active campaign',
    verifiedSource: 'High-RPM Analytics Proof',
    breakdown: [
      { label: 'Total Views', value: '304,357 Views' },
      { label: 'Verified Payouts', value: '$641.55 USD' },
      { label: 'Approval Rate', value: '38 / 39 Approved (97.4%)' },
      { label: 'Effective Yield', value: '~$2.10 per 1K Views' },
    ],
    chartPoints: [18, 42, 36, 94, 82],
  },
];

export interface CourseModuleTile {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'earning' | 'instagram' | 'software' | 'group';
}

export const COURSE_MODULES: CourseModuleTile[] = [
  {
    id: 'cm-rewards',
    number: '01',
    title: 'Content Rewards System',
    subtitle: 'Verified brand pools & global reward portals se earning',
    category: 'earning',
  },
  {
    id: 'cm-insta',
    number: '02',
    title: 'Instagram Se Kamai',
    subtitle: 'Zero se account setup, niche & Reel viral formula',
    category: 'instagram',
  },
  {
    id: 'cm-software',
    number: '03',
    title: 'Free Insta Software',
    subtitle: 'Ready-made Instagram Automation Software setup',
    category: 'software',
  },
  {
    id: 'cm-work-group',
    number: '04',
    title: 'Monthly Paid Work',
    subtitle: 'Har mahine direct paid campaign tasks hum denge',
    category: 'group',
  },
  {
    id: 'cm-hooks',
    number: '05',
    title: 'Viral Content Creation',
    subtitle: '2-second hook Reels & Shorts workflow (Phone + PC)',
    category: 'earning',
  },
  {
    id: 'cm-platforms',
    number: '06',
    title: 'Secret Reward Pools',
    subtitle: 'High-RPM private Content Rewards portals revealed',
    category: 'earning',
  },
  {
    id: 'cm-usdt',
    number: '07',
    title: 'Global USDT & Bank Payouts',
    subtitle: '$953+ USDT & SBI wire verified withdrawal blueprint',
    category: 'earning',
  },
  {
    id: 'cm-future-soft',
    number: '08',
    title: 'Future Software Vault',
    subtitle: '₹499 plan me har naya software + method FREE',
    category: 'software',
  },
];

export const PROGRAM_STEPS = [
  {
    number: '01',
    title: 'Account Setup + Free Insta Software Launch Karo',
    description:
      'Step-by-step creator & Instagram account kaise banana hai, kaunsa high-RPM category pick karna hai aur hamara ready-made Instagram Automation Software kaise use karna hai — sab Day 1 par ready.',
  },
  {
    number: '02',
    title: 'Viral Reel & Brand Hook Formula Apply Karo',
    description:
      'Phone (CapCut) ya PC par hamara proven 2-second viral hook aur copyright-safe preset lagao taaki aapki Reels & Shorts fast viral hon aur 95%+ brand approval mile.',
  },
  {
    number: '03',
    title: 'Har Mahine Direct Paid Kaam Hum Denge — Earn Karo',
    description:
      'Private Paid Work Group me har mahine active paid brand tasks hum direct provide karenge. Ek teer se do nishana: apna page bhi grow hoga aur har mahine bank / USDT me direct payouts bhi aayenge.',
  },
];

export interface MentorshipModule {
  id: string;
  number: string;
  title: string;
  outcome: string;
  detail: string;
  deliverables: string[];
}

export const MENTORSHIP_PILLARS: MentorshipModule[] = [
  {
    id: 'mod-software',
    number: '01',
    title: 'Free Instagram Automation Software & Future Tools',
    outcome: 'Ready-made Insta software install karo aur auto-growth shuru karo',
    detail:
      'Hamara khud ka ready-made Instagram Automation Software aapko mentorship ke saath FREE milta hai. ₹499 Pro Plan me aapko sabhi softwares ka full access aur future me banne wala har naya software bhi bilkul FREE + earning method milega.',
    deliverables: [
      'Ready-made Instagram Automation Software + full installation guide',
      '₹499 Pro Plan: All current softwares + every future software FREE',
      'Har software ke saath exact earning method step-by-step included',
    ],
  },
  {
    id: 'mod-work-group',
    number: '02',
    title: 'Private Paid Work Group ("Ek Teer Se Do Nishana")',
    outcome: 'Har mahine direct paid campaigns group me hum denge',
    detail:
      'Sirf course dekar chhodna nahi — hamare private RewardHub group me har mahine active earning tasks aur brand campaigns hum direct denge. Account kaise banana hai, Reel kaise viral karni hai aur kaise kamana hai — sab method + kaam ek saath.',
    deliverables: [
      'Har mahine direct paid brand campaigns & tasks group me milenge',
      'Account creation se Reel viral karne tak end-to-end roadmap',
      'Zero client hunting — seekhte-seekhte practical earning start',
    ],
  },
  {
    id: 'mod-rewards',
    number: '03',
    title: 'High-RPM Content Rewards & Reels System (Phone + PC)',
    outcome: '15–20 minute me viral-ready short videos & Reels export karo',
    detail:
      'Wahi proven system jisse ₹42,282.27 SBI bank transfer, $953.16 USDT payout aur 1.3M+ views aaye. Private high-paying Content Rewards portals aur brand pools sirf mentorship ke andar reveal hote hain.',
    deliverables: [
      '2-second scroll-stopper hook formula & 500+ viral SFX/presets',
      '0-strike copyright-safe audio/visual layering shield',
      'Secret high-RPM Content Rewards portals & approval blueprint',
    ],
  },
  {
    id: 'mod-payouts',
    number: '04',
    title: 'Bank / USDT Payout Setup + Weekly Mentor Support',
    outcome: 'Seedha Indian / Pakistani bank ya USDT me withdraw karo',
    detail:
      'India (SBI, HDFC, UPI), Pakistan (EasyPaisa, JazzCash, Wise/Payoneer) aur USDT TRC-20 withdrawal setup + weekly live calls aur direct Reel/Shorts reviews.',
    deliverables: [
      'Step-by-step India, Pakistan & USDT settlement setup',
      'Weekly live Q&A calls + direct Reel & submission teardown reviews',
      'Private VIP Telegram group with active monthly earners',
    ],
  },
];

export const SOLO_VS_MENTORSHIP = {
  solo: [
    'Random Reels ya Shorts daalna jahan 200 views par account freeze ho jata hai',
    'Koi paid kaam ya verified Content Rewards campaigns nahi milte — bas time waste hota hai',
    'Mahange automation softwares khareedne padte hain bina earning method jaane',
    'Pata hi nahi hota account setup, copyright shield aur global payouts kaise karne hain',
  ],
  mentorship: [
    'Ek Teer Se Do Nishana: Account se Reel viral method + har mahine direct paid kaam hum denge',
    'FREE Ready-Made Instagram Automation Software (+ ₹499 me future ke sabhi softwares FREE)',
    'Proven system jisne ₹42,282 SBI bank payout, $953.16 USDT & 1.3M+ views diye',
    '1+1 Months (₹99) ya 1+2 Months (₹499) bonus access + direct Telegram mentor support',
  ],
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-plans',
    question: '₹99 (1+1 Month) aur ₹499 (1+2 Months) plans me kya difference hai?',
    answer:
      '₹99 Starter Plan me aapko 1+1 = 2 Months ka full access, FREE Instagram Automation Software, complete Content Rewards + Reels viral method aur hamare private group me har mahine ka direct paid kaam milta hai. ₹499 Pro All-Software Plan me aapko 1+2 = 3 Months total access milta hai PLUS hamare sabhi current softwares aur future me jo bhi naya software hum banayenge wo bhi aapko bilkul FREE milega complete earning method ke saath.',
  },
  {
    id: 'faq-work-group',
    question: 'Kya sach me har mahine earning ke liye kaam aapke group me milega?',
    answer:
      'Haan! Isi ko hum "Ek Teer Se Do Nishana" bolte hain — pehle hum aapko account setup aur viral short-video/Reel method sikhate hain, aur saath hi hamare private RewardHub group me har mahine active paid brand campaigns hum direct provide karte hain taaki aapko khud kaam dhoondhna na pade.',
  },
  {
    id: 'faq-software',
    question: 'Instagram Automation Software kaise milega aur kya phone/laptop dono par chalega?',
    answer:
      'Enrollment complete hote hi 5 minute ke andar Telegram onboarding me aapko ready-made Instagram Automation Software + step-by-step setup guide mil jata hai. Short-form editing & submission ka kaam 100% phone (CapCut) ya normal laptop se ho jata hai — heavy PC ki zaroorat nahi.',
  },
  {
    id: 'faq-real',
    question: 'Kya upar dikhaye gaye 8 bank, USDT & analytics screenshots real hain?',
    answer:
      'Haan, ye 100% real payouts aur Content Rewards dashboards hain — SBI bank transfer (₹42,282.27), USDT wallet payout ($953.16), 1.3M+ views ($658.30), 304K views ($641.55), multi-payout pipelines ($518+) aur official email receipt ($76.34). Saare private reward portals mentorship ke andar reveal kiye jate hain.',
  },
  {
    id: 'faq-payments',
    question: 'India, Pakistan ya Crypto (USDT) se kaise join karein aur access kab milega?',
    answer:
      'India ke liye UPI / QR / GPay / PhonePe, Crypto ke liye direct USDT (Tron TRC-20), aur Pakistan ke liye EasyPaisa / JazzCash / Direct Telegram onboarding available hai. Payment screenshot Telegram par bhejne ke 5 minute ke andar aapko full dashboard, software aur private paid work group access mil jata hai.',
  },
];
