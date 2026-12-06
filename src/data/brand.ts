export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const LOGO_ASSET_URL = `${import.meta.env.BASE_URL}assets/aistudio/796416211_18096468668162076_8365022845415738887_n_c7c00bcb.jpg`;

export const BRAND: BrandConfig = {
  id: 'nella_shop',
  persianName: 'نلا شاپ',
  latinName: 'NELLA ONLINE SHOP',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'استایل روز، شیک و راحت',
  description:
    'فروشگاه اینترنتی نلا شاپ (Nella Shop) ارائه‌دهنده انواع پوشاک زنانه و دخترانه شامل لباس بافت، دورس، هودی، کراپ، کت چرم و وست با تمرکز بر استایل‌های اسپرت، کژوال و مدل‌های پاییزه و زمستانه مطابق با ترندهای روز.',
  previewNotice: 'پیشنمایش طراحی فروشگاه نلا شاپ؛ محصولات، قیمتها و موجودی‌ها نمونهاند.',
  logoUrl: LOGO_ASSET_URL,
  palette: {
    primary: '#7d6b54',
    primaryHover: '#6b5b46',
    primarySoft: 'rgba(125, 107, 84, 0.12)',
    secondary: '#5e6e5b',
    background: '#faf7f2',
    surface: '#ffffff',
    surfaceAlt: '#f2eae0',
    text: '#3a3127',
    muted: '#756858',
    border: '#e5dacb',
    dark: '#efe5d7',
    darkElevated: '#fbf8f3',
  },
  searchKeywords: [
    'لباس بافت',
    'هودی اورسایز',
    'دورس اسپرت',
    'کت چرم',
    'کراپ تاپ',
    'وست پافر',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
