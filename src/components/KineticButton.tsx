'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';

export type SolidButtonVariant =
  | 'ink'
  | 'blue'
  | 'crimson'
  | 'light'
  | 'stone'
  | 'pill-light'
  | 'pill-dark';

interface SharedProps {
  variant?: SolidButtonVariant;
  icon?: ReactNode;
  trailing?: ReactNode;
  children: string;
  className?: string;
  tabIndex?: number;
  ariaLabel?: string;
}

interface KineticButtonProps extends SharedProps {
  onClick?: () => void;
  type?: 'button' | 'submit';
}

interface KineticLinkProps extends SharedProps {
  href: string;
  external?: boolean;
}

const VARIANT_CLASSES: Record<SolidButtonVariant, string> = {
  ink: 'bg-[#1d1d1f] text-white hover:bg-[#333336] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.28)]',
  blue: 'bg-[#1b4d7e] text-white hover:bg-[#143b62] shadow-[0_8px_20px_-6px_rgba(27,77,126,0.38)]',
  crimson:
    'bg-[#b91c26] text-white hover:bg-[#99151d] shadow-[0_8px_20px_-6px_rgba(185,28,38,0.38)]',
  light:
    'bg-[#f5f5f7] text-[#1d1d1f] border border-[#d2d2d7] hover:bg-[#e8e8ed] shadow-[0_4px_12px_-4px_rgba(0,0,0,0.10)]',
  stone:
    'bg-white text-[#1d1d1f] hover:bg-[#f2f2f5] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.20)]',
  'pill-light':
    'bg-[#f5f5f7] text-[#1d1d1f] border border-[#d2d2d7] hover:bg-[#1d1d1f] hover:text-white hover:border-[#1d1d1f] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.08)]',
  'pill-dark':
    'bg-[#222c37] text-[#f5f5f7] border border-white/15 hover:bg-[#f5f5f7] hover:text-[#1d1d1f] shadow-[0_4px_12px_-4px_rgba(0,0,0,0.25)]',
};

function ButtonInner({
  icon,
  trailing,
  children,
}: Pick<SharedProps, 'icon' | 'trailing' | 'children'>) {
  return (
    <span className="inline-flex items-center gap-2">
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {trailing && <span className="shrink-0">{trailing}</span>}
    </span>
  );
}

export function KineticButton({
  variant = 'blue',
  icon,
  trailing,
  children,
  className = '',
  tabIndex,
  onClick,
  type = 'button',
  ariaLabel,
}: KineticButtonProps) {
  return (
    <button
      type={type}
      tabIndex={tabIndex}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`solid-pill-btn inline-flex items-center justify-center rounded-full px-6 py-3 text-xs font-semibold tracking-[-0.01em] sm:text-sm ${VARIANT_CLASSES[variant]} ${className}`}
    >
      <ButtonInner icon={icon} trailing={trailing}>
        {children}
      </ButtonInner>
    </button>
  );
}

export function KineticLink({
  href,
  variant = 'blue',
  icon,
  trailing,
  children,
  className = '',
  tabIndex,
  external,
  ariaLabel,
}: KineticLinkProps) {
  const baseClass = `solid-pill-btn inline-flex items-center justify-center rounded-full px-6 py-3 text-xs font-semibold tracking-[-0.01em] sm:text-sm ${VARIANT_CLASSES[variant]} ${className}`;

  if (external || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        tabIndex={tabIndex}
        aria-label={ariaLabel}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={baseClass}
      >
        <ButtonInner icon={icon} trailing={trailing}>
          {children}
        </ButtonInner>
      </a>
    );
  }

  return (
    <Link href={href} tabIndex={tabIndex} aria-label={ariaLabel} className={baseClass}>
      <ButtonInner icon={icon} trailing={trailing}>
        {children}
      </ButtonInner>
    </Link>
  );
}
