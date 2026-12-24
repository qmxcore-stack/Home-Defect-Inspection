/// <reference types="vite/client" />

const BASE = import.meta.env.BASE_URL || '/';

export interface ImageAsset {
  webp: string;
  fallback: string;
  remoteFallback: string;
  width: number;
  height: number;
  alt: string;
}

const localPath = (filename: string) => `${BASE}images/${filename}`;

export const IMAGE_ASSETS = {
  logo: {
    webp: localPath('logo.webp'),
    fallback: localPath('logo.png'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-17-2026-04_08_13-PM-1-scaled.png',
    width: 800,
    height: 166,
    alt: 'Home Defect Inspection Logo',
  },
  heroDesktop: {
    webp: localPath('hero-desktop.webp'),
    fallback: localPath('hero-desktop.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/12/Gemini_Generated_Image_6f9ad65d39e366d4-scaled.jpeg',
    width: 1920,
    height: 1080,
    alt: 'Pemeriksaan Defect Rumah',
  },
  heroMobile: {
    webp: localPath('hero-mobile.webp'),
    fallback: localPath('hero-mobile.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-18-2026-11_45_13-PM.png',
    width: 941,
    height: 1672,
    alt: 'Pemeriksaan Defect Rumah',
  },
  logoSsm: {
    webp: localPath('logo-ssm.webp'),
    fallback: localPath('logo-ssm.png'),
    remoteFallback: 'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/logo-ssm.png',
    width: 424,
    height: 224,
    alt: 'SSM Logo',
  },
  logoMof: {
    webp: localPath('logo-mof.webp'),
    fallback: localPath('logo-mof.png'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/Ministry-Of-Finance-Malaysia-Logo-Vector.svg-.png',
    width: 400,
    height: 216,
    alt: 'MOF Logo',
  },
  logoRism: {
    webp: localPath('logo-rism.webp'),
    fallback: localPath('logo-rism.jpg'),
    remoteFallback: 'https://th.bing.com/th?q=Royal+Institution+of+Surveyors+Malaysia+Logo.png',
    width: 320,
    height: 320,
    alt: 'RISM Logo',
  },
  logoCis7: {
    webp: localPath('logo-cis7.webp'),
    fallback: localPath('logo-cis7.png'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/Untitled-17-August-2026-at-19.35.35-scaled.png',
    width: 400,
    height: 237,
    alt: 'CIS 7 & QLASSIC Logo',
  },
  solutionGallery: {
    webp: localPath('solution-gallery.webp'),
    fallback: localPath('solution-gallery.jpg'),
    remoteFallback:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    width: 1200,
    height: 675,
    alt: 'Pemeriksaan Bangunan Profesional',
  },
  popupDefect: {
    webp: localPath('popup-defect.webp'),
    fallback: localPath('popup-defect.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-20-2026-11_39_12-PM.png',
    width: 800,
    height: 1200,
    alt: 'Rumah Rosak Teruk',
  },
  scopeDinding: {
    webp: localPath('scope-dinding.webp'),
    fallback: localPath('scope-dinding.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-17-2026-05_21_43-PM.png',
    width: 768,
    height: 768,
    alt: 'Pemeriksaan Dinding',
  },
  scopeSiling: {
    webp: localPath('scope-siling.webp'),
    fallback: localPath('scope-siling.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-17-2026-05_23_19-PM.png',
    width: 768,
    height: 768,
    alt: 'Pemeriksaan Siling',
  },
  scopeLantai: {
    webp: localPath('scope-lantai.webp'),
    fallback: localPath('scope-lantai.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-17-2026-05_36_56-PM.png',
    width: 768,
    height: 768,
    alt: 'Pemeriksaan Lantai',
  },
  scopeTingkap: {
    webp: localPath('scope-tingkap.webp'),
    fallback: localPath('scope-tingkap.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-17-2026-05_41_59-PM.png',
    width: 768,
    height: 768,
    alt: 'Pemeriksaan Tingkap',
  },
  scopePintu: {
    webp: localPath('scope-pintu.webp'),
    fallback: localPath('scope-pintu.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-17-2026-05_46_02-PM.png',
    width: 768,
    height: 768,
    alt: 'Pemeriksaan Pintu',
  },
  scopeBumbung: {
    webp: localPath('scope-bumbung.webp'),
    fallback: localPath('scope-bumbung.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/c226c0f1-8a7a-42d1-9526-bd1415aaa156.png',
    width: 768,
    height: 768,
    alt: 'Pemeriksaan Bumbung',
  },
  scopeElektrik: {
    webp: localPath('scope-elektrik.webp'),
    fallback: localPath('scope-elektrik.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-17-2026-05_59_23-PM.png',
    width: 768,
    height: 768,
    alt: 'Pemeriksaan Elektrik',
  },
  scopePlumbing: {
    webp: localPath('scope-plumbing.webp'),
    fallback: localPath('scope-plumbing.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-17-2026-06_02_48-PM.png',
    width: 768,
    height: 710,
    alt: 'Plumbing & Sanitary',
  },
  scopePagar: {
    webp: localPath('scope-pagar.webp'),
    fallback: localPath('scope-pagar.jpg'),
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ChatGPT-Image-Aug-17-2026-06_04_56-PM.png',
    width: 768,
    height: 768,
    alt: 'Pagar & Gate',
  },
} as const satisfies Record<string, ImageAsset>;

export const CARBON_FIBRE_PATTERN_URL = localPath('carbon-fibre.png');
