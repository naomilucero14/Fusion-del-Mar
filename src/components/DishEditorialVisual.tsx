import React from 'react';
import { MenuItem } from '../types';

interface DishEditorialVisualProps {
  item: MenuItem;
  compact?: boolean;
}

const CategoryEmblemSvg: React.FC<{ category: MenuItem['category']; className?: string }> = ({
  category,
  className = 'w-11 h-11',
}) => {
  switch (category) {
    case 'mariscos':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 25c6-9 18-11 26-4 3 2.5 5 4 6 4-1 0-3 1.5-6 4-8 7-20 5-26-4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M8 25l-4-5v10l4-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="31" cy="23.5" r="1.4" fill="currentColor" />
          <path d="M22 17c-1.8 4-1.8 12 0 16" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'ceviches':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M9 22h30c0 9-6.7 15-15 15S9 31 9 22Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 37h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M15 22c2-4 5.5-6 9-6s7 2 9 6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="33" cy="14" r="4" stroke="currentColor" strokeWidth="1.4" />
          <path d="M33 10v8M29 14h8" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
    case 'sopas':
    case 'sangos':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M10 23h28v3c0 7.5-6 12-14 12s-14-4.5-14-12v-3Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6 23h36" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M18 17c0-2.5 2-3.5 2-6M24 16c0-2.5 2-3.5 2-6M30 17c0-2.5 2-3.5 2-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'arroces':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M9 24h30c0 8-6.5 13-15 13S9 32 9 24Z" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12 24c2-5.5 6.8-9 12-9s10 3.5 12 9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="20" cy="20" r="1.2" fill="currentColor" />
          <circle cx="25" cy="18.5" r="1.2" fill="currentColor" />
          <circle cx="29" cy="21" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'carnes':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 9c5.5 6.5 10 11.5 10 18a10 10 0 1 1-20 0c0-4 2-7.5 4.5-10.5.4 2.5 1.8 4 3.5 4.5-1-4 .2-8 2-12Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 40h24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'desayunos':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M11 21h20v8a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8v-8Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M31 23h3.5a3.5 3.5 0 0 1 0 7H31" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 40h24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M17 16c0-2 1.5-3 1.5-5M23 16c0-2 1.5-3 1.5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'cenas_completas':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M8 31h32" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M11 31c0-7.5 5.8-13 13-13s13 5.5 13 13" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="24" cy="15" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 35h24" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'bebidas':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M16 14h16l-2.5 23h-11L16 14Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16.8 21h14.4" stroke="currentColor" strokeWidth="1.3" />
          <path d="M27 14l4-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M18 14a4 4 0 0 1-5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="13" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
          <path d="M19 24h10M24 19v10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
};

export const DishEditorialVisual: React.FC<DishEditorialVisualProps> = ({ item, compact = false }) => {
  const isEcuador = item.origin === 'ecuador';

  const bgGradient = isEcuador
    ? 'from-[#061322] via-[#0B233C] to-[#081018]'
    : 'from-[#051B22] via-[#0B2C35] to-[#081216]';

  const radialAccent = isEcuador
    ? 'bg-[radial-gradient(circle_at_50%_42%,rgba(201,151,61,0.22),transparent_65%)]'
    : 'bg-[radial-gradient(circle_at_50%_42%,rgba(15,107,122,0.34),transparent_65%)]';

  if (compact) {
    return (
      <div
        className={`w-14 h-14 rounded-lg bg-gradient-to-br ${bgGradient} border border-[#C9973D]/30 shrink-0 flex items-center justify-center relative overflow-hidden`}
        aria-hidden="true"
      >
        <div className={`absolute inset-0 ${radialAccent}`} />
        <CategoryEmblemSvg category={item.category} className="w-7 h-7 text-[#D6B56A] relative z-10" />
      </div>
    );
  }

  const originSubtitle = isEcuador ? 'Pacífico Ecuatoriano' : 'Caribe Colombiano';
  const primaryNote = item.tags[0] || item.categoryLabel;

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${bgGradient} relative flex flex-col items-center justify-center px-6 py-5 select-none overflow-hidden`}
    >
      {/* Ambient radial illumination */}
      <div className={`absolute inset-0 ${radialAccent} pointer-events-none`} />

      {/* Subtle architectural double hairline frame */}
      <div className="absolute inset-3 rounded-xl border border-[#C9973D]/20 pointer-events-none" />
      <div className="absolute inset-4 rounded-lg border border-white/[0.04] pointer-events-none" />

      {/* Center culinary seal */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-2.5 max-w-[82%] -mt-1">
        <div className="w-14 h-14 rounded-full bg-black/35 border border-[#C9973D]/40 flex items-center justify-center shadow-inner shadow-[#C9973D]/15 group-hover:scale-105 group-hover:border-[#D6B56A]/70 transition-all duration-300">
          <CategoryEmblemSvg category={item.category} className="w-8 h-8 text-[#D6B56A]" />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#D6B56A]/85 font-semibold">
            <span className="w-4 h-px bg-[#C9973D]/50" />
            <span>{originSubtitle}</span>
            <span className="w-4 h-px bg-[#C9973D]/50" />
          </div>
          <p className="text-xs font-medium text-[#F5EBDD]/80 tracking-wide">
            {item.categoryLabel} · {primaryNote}
          </p>
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#F5EBDD]/40">
            Preparación artesanal al pedido
          </p>
        </div>
      </div>
    </div>
  );
};
