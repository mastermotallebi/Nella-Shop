import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 border border-[var(--brand-border)] ${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          }`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : null}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight text-[var(--brand-text)] ${
            compact ? 'text-base' : 'text-lg'
          }`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className="text-[10px] font-semibold tracking-[0.16em] mt-1 text-[var(--brand-muted)]"
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
