import type { ReactNode } from 'react';

type PillButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'solid' | 'glass';
};

export function PillButton({
  children,
  onClick,
  variant = 'solid',
}: PillButtonProps) {
  const variantClasses =
    variant === 'glass'
      ? 'bg-ink/80 text-surface backdrop-blur-md' // translúcido
      : 'bg-ink text-surface'; // sólido

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-14 py-5 text-2xl font-semibold transition active:scale-95 ${variantClasses}`}
    >
      {children}
    </button>
  );
}
