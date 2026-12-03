'use client';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'primary' | 'accent' | 'earned' | 'locked';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  className?: string;
}

const variants = {
  default: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  success: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  error: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  info: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  primary: 'bg-primary-light text-primary dark:bg-primary/20 dark:text-primary',
  accent: 'bg-accent-light text-accent dark:bg-accent/20 dark:text-accent',
  earned: 'bg-primary-light text-primary dark:bg-primary/20 dark:text-primary',
  locked: 'bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500',
};

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
};

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  icon,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}

// Larger badge card for progress page
interface BadgeCardProps {
  badge: {
    id: string;
    name: string;
    description: string;
    icon: string;
    earned?: boolean;
    earnedAt?: number;
  };
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
}

export function BadgeCard({
  badge,
  size = 'md',
  onClick,
  className = '',
}: BadgeCardProps) {
  const sizes = {
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-6',
  };

  const iconSizes = {
    sm: 'text-2xl',
    md: 'text-4xl',
    lg: 'text-5xl',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <div
      className={`relative rounded-xl transition-all ${
        badge.earned
          ? 'bg-white dark:bg-gray-800 shadow-card border-2 border-primary-light dark:border-primary/30'
          : 'bg-gray-50 dark:bg-gray-900/50 border-2 border-gray-200 dark:border-gray-700 opacity-60 grayscale'
      } ${sizes[size]} ${onClick ? 'cursor-pointer hover:shadow-card-hover' : ''} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); }} : undefined}
    >
      <div className="text-center">
        <span className={`block ${iconSizes[size]} mb-2`} aria-hidden="true">
          {badge.icon}
        </span>
        <h4 className={`font-semibold ${textSizes[size]} text-gray-900 dark:text-gray-100 mb-1`}>
          {badge.name}
        </h4>
        <p className={`text-gray-600 dark:text-gray-400 ${textSizes[size]}`}>
          {badge.description}
        </p>
      </div>

      {!badge.earned && (
        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/10">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 px-2 py-1 bg-white/80 dark:bg-gray-800/80 rounded-full">
            Болоогүй
          </span>
        </div>
      )}

      {badge.earned && badge.earnedAt && (
        <div className="absolute top-2 right-2 text-xs text-gray-400 dark:text-gray-500">
          {new Date(badge.earnedAt).toLocaleDateString('mn-MN')}
        </div>
      )}
    </div>
  );
}