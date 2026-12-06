export type CategoryId =
  | 'all'
  | 'knitwear'
  | 'hoodies'
  | 'crop'
  | 'jackets'
  | 'vests';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک زنانه و دخترانه در فروشگاه نمونه نلا شاپ',
  },
  {
    id: 'knitwear',
    title: 'لباس بافت',
    shortTitle: 'بافت',
    description: 'پلیورهای گیس‌بافت، یقه اسکی و بافت‌های گرم پاییزه و زمستانه',
  },
  {
    id: 'hoodies',
    title: 'هودی و دورس',
    shortTitle: 'هودی و دورس',
    description: 'هودی‌های اورسایز سه‌نخ و دورس‌های اسپرت و کژوال روزمره',
  },
  {
    id: 'crop',
    title: 'کراپ',
    shortTitle: 'کراپ',
    description: 'کراپ تاپ‌های کبریتی و هودی‌های کراپ مطابق با ترندهای روز',
  },
  {
    id: 'jackets',
    title: 'کت چرم',
    shortTitle: 'کت چرم',
    description: 'کت‌های چرم بایکر، کراپ و بلیزر کژوال برای استایل‌های شیک',
  },
  {
    id: 'vests',
    title: 'وست',
    shortTitle: 'وست',
    description: 'وست‌های پافر بادی و جلیقه‌های بافت مناسب لایه‌بندی فصلی',
  },
];
