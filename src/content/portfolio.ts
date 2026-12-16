// All the text shown on the homepage lives here, so content changes never touch layout code.

export interface Project {
  id: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  highlights: string[];
  tech: string[];
  /** Public URL. Omit for private projects. */
  href?: string;
}

export interface Service {
  title: string;
  description: string;
  /** Project ids that show this work. */
  proof: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const profile = {
  name: 'Matías Ciruelos Federico',
  shortName: 'Matías Ciruelos',
  initials: 'MC',
  role: 'Full-stack developer',
  /** Shown as a status pill in the hero. Set to null to hide it. */
  availability: 'Open to new projects' as string | null,
  email: 'matiasciruelos@protonmail.com',
  linkedin: 'https://www.linkedin.com/in/mat%C3%ADas-federico-ciruelos/',
  github: 'https://github.com/ciruelosmf',
};

export const projects: Project[] = [
  {
    id: 'scrollspell',
    name: 'ScrollSpell',
    category: 'SaaS · Social publishing',
    tagline: 'Write once, publish everywhere: one composer for 13 social networks.',
    summary:
      'A social media publishing workspace for text, image, and video posts across 13 networks (12 live, Snapchat in beta). Per-account captions and native settings, timezone-aware scheduling, a queue for drafts, scheduled, published, and failed posts, channel health monitoring, organic analytics, and free privacy-first browser tools.',
    highlights: [
      'Every post create sends an Idempotency-Key, with automatic retries and a 24-hour duplicate guard.',
      'Bulk publishing flows expose retry and reconciliation endpoints.',
      'Clerk handles auth and billing; data lives in Neon Postgres through Drizzle ORM, with PostHog for product analytics.',
    ],
    href: 'https://www.scrollspell.xyz',
    tech: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Clerk',
      'Zernio API',
      'Neon Postgres',
      'Drizzle ORM',
      'PostHog',
    ],
  },
  {
    id: 'xyz-generator',
    name: 'XYZ Generator',
    category: 'AI · Video & image generation',
    tagline: 'Turn text or images into short videos with five leading AI models.',
    summary:
      'An AI video and image generation app built on Veo 3.1, Kling v3, Seedance 2.0, Grok Imagine, and MiniMax H3, with selectable aspect ratio, resolution, duration, and audio.',
    highlights: [
      'Generation jobs go to the fal.ai queue and are finalized by signature-verified webhooks that copy outputs to Vercel Blob.',
      'Credits are deducted atomically in Neon Postgres.',
      'Clerk subscriptions and Svix-verified Clerk webhooks manage plans and credit grants.',
    ],
    href: 'https://aiimageandvideogenerators.xyz',
    tech: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Clerk',
      'fal.ai',
      'Neon Postgres',
      'Vercel Blob',
      'Svix',
    ],
  },
  {
    id: 'watermarkflow',
    name: 'WatermarkFlow',
    category: 'Client-side video tools',
    tagline: 'Video watermarking and editing that never leaves the browser.',
    summary:
      'Two client-side video apps on one static site: a moving text and logo watermark burner, and an editor to trim and join clips and export a single WebM.',
    highlights: [
      'Frame-accurate WebCodecs export, with a MediaRecorder fallback.',
      'Decoding, compositing, and encoding run entirely in the browser with WebCodecs and webm-muxer. Nothing is uploaded.',
      'Ships as plain static HTML and JS on Cloudflare Pages, with no build step at deploy time.',
    ],
    href: 'https://watermarkflow.online',
    tech: [
      'WebCodecs',
      'MediaRecorder',
      'webm-muxer',
      'Vanilla JS',
      'Tailwind CSS',
      'Cloudflare Pages',
      'PostHog',
    ],
  },
  {
    id: 'motorhome-controller',
    name: 'Motorhome Controller',
    category: 'Mobile · Embedded',
    tagline: "An Android app that drives a motorhome's window and rear door through an ESP32.",
    summary:
      'A React Native / Expo Android app that controls the window and rear door over BLE, falls back to a Wi-Fi access point with HTTP relay endpoints, and reads live temperature and humidity from onboard sensors.',
    highlights: [
      'Relay commands are AES-CBC encrypted before Base64 encoding for the BLE characteristic.',
      'Hold-to-move buttons send 500 ms keep-alive pings and stop on release.',
      'A root-level multi-finger interlock triggers an emergency stop if a second finger touches the screen.',
      'The onboarding password is SHA-256 hashed and stored in Android Keystore via SecureStore.',
    ],
    tech: [
      'React Native',
      'Expo SDK 58',
      'TypeScript',
      'ESP32',
      'BLE',
      'AES-CBC',
      'expo-crypto',
      'SecureStore',
      'EAS Build',
    ],
  },
  {
    id: 'weizmate',
    name: 'Weizmate',
    category: 'AI · Telegram bot platform',
    tagline: 'One Telegram bot that switches between DeepSeek, Claude, GPT, and Grok mid-conversation.',
    summary:
      'Marketing site, Telegram WebApp account page, and admin dashboard for @weizmate_bot, with custom personas, conversation memory, and credit-based Free, Pro, and Team plans.',
    highlights: [
      'Backend runs on Cloudflare Pages Functions with Neon serverless Postgres.',
      'Self-serve endpoints verify Telegram WebApp init_data HMAC signatures server-side.',
      'Admin endpoints require a Bearer API key; the frontend is vanilla HTML, CSS, and JS with GA4.',
    ],
    href: 'https://weizmate.online',
    tech: [
      'Cloudflare Pages Functions',
      'Neon Postgres',
      'Telegram WebApp',
      'Vanilla JS',
      'GA4',
      'DeepSeek',
      'Claude',
      'GPT',
      'Grok',
    ],
  },
];

export const services: Service[] = [
  {
    title: 'Full-stack SaaS',
    description:
      'Next.js and React products with authentication, subscriptions and billing, Postgres data models, and product analytics, built to run in production.',
    proof: ['scrollspell', 'xyz-generator'],
  },
  {
    title: 'AI and API integrations',
    description:
      'Multi-vendor AI models, job queues, signed webhooks, and credit systems, with integrations that survive failure through idempotency keys, retries, and reconciliation.',
    proof: ['xyz-generator', 'weizmate', 'scrollspell'],
  },
  {
    title: 'In-browser media',
    description:
      'Video decoding, compositing, and encoding done entirely on the client with WebCodecs: private by default, no uploads, deployable as static files.',
    proof: ['watermarkflow'],
  },
  {
    title: 'Mobile and hardware',
    description:
      'React Native apps that control real devices over BLE and Wi-Fi, with encrypted commands, keep-alive control loops, and safety interlocks.',
    proof: ['motorhome-controller'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages & frameworks',
    items: ['TypeScript', 'Next.js', 'React', 'React Native / Expo', 'Tailwind CSS', 'Three.js', 'Python', 'Flask'],
  },
  {
    label: 'Backend & infrastructure',
    items: ['PostgreSQL', 'Vercel', 'Cloudflare Pages & Functions', 'Telegram Bots & WebApps'],
  },
  {
    label: 'APIs & integrations',
    items: [
      'AI vendor APIs',
      'Google APIs',
      'Zernio API',
      'Resilient integrations (idempotency, retries)',
    ],
  },
  {
    label: 'Specialties',
    items: ['In-browser video processing (WebCodecs)', 'ESP32 / BLE'],
  },
  {
    label: 'AI-assisted development',
    items: ['Claude Code', 'OpenCode'],
  },
];
