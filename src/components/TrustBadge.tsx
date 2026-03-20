/*
 * GOLDEN THORN — TrustBadge Component (Restored from manus_core)
 * Design: Tropical Luxury Editorial
 * Certification and trust signal display
 */

import { CheckCircle2, Award, Shield, Leaf } from 'lucide-react';

interface TrustBadgeProps {
  type: 'mygap' | 'globalgap' | 'halal' | 'organic' | 'custom';
  label: string;
  sublabel?: string;
  variant?: 'light' | 'dark' | 'gold';
  size?: 'sm' | 'md' | 'lg';
}

const iconMap = {
  mygap: Award,
  globalgap: Shield,
  halal: CheckCircle2,
  organic: Leaf,
  custom: CheckCircle2,
};

export default function TrustBadge({
  type,
  label,
  sublabel,
  variant = 'light',
  size = 'md',
}: TrustBadgeProps) {
  const Icon = iconMap[type];

  const sizeClasses = {
    sm: { icon: 16, wrapper: 'px-3 py-2', text: 'text-[0.65rem]', sub: 'text-[0.55rem]' },
    md: { icon: 20, wrapper: 'px-4 py-3', text: 'text-xs', sub: 'text-[0.65rem]' },
    lg: { icon: 28, wrapper: 'px-6 py-4', text: 'text-sm', sub: 'text-xs' },
  };

  const variantClasses = {
    light: 'bg-white border border-[oklch(0.88_0.02_90)] text-[oklch(0.22_0.06_155)]',
    dark: 'bg-[oklch(0.22_0.06_155)] border border-[oklch(0.32_0.07_155)] text-white',
    gold: 'bg-[oklch(0.65_0.12_75)] border border-[oklch(0.52_0.10_75)] text-white',
  };

  const iconColorClasses = {
    light: 'text-[oklch(0.65_0.12_75)]',
    dark: 'text-[oklch(0.65_0.12_75)]',
    gold: 'text-white',
  };

  const s = sizeClasses[size || 'md'];

  return (
    <div className={`inline-flex items-center gap-3 ${s.wrapper} ${variantClasses[variant || 'light']}`}>
      <Icon size={s.icon} className={iconColorClasses[variant || 'light']} />
      <div className="text-left">
        <div className={`${s.text} font-sans font-bold tracking-[0.08em] uppercase`}>{label}</div>
        {sublabel && (
          <div className={`${s.sub} font-sans font-light opacity-70 mt-0.5`}>{sublabel}</div>
        )}
      </div>
    </div>
  );
}
