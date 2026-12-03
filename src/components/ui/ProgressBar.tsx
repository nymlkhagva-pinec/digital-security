'use client';

interface ProgressBarProps {
  value: number; // 0-100
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
  animated?: boolean;
  className?: string;
}

const colors = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
  info: 'bg-blue-500',
};

const sizes = {
  sm: 'h-1.5',
  md: 'h-3',
  lg: 'h-5',
};

const labelSizes = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
};

export function ProgressBar({
  value,
  max = 100,
  size = 'md',
  showLabel = false,
  label,
  color = 'primary',
  animated = false,
  className = '',
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={`w-full ${className}`}>
      {(showLabel || label) && (
        <div className="flex justify-between mb-1">
          <span className={`font-medium ${labelSizes[size]}`}>
            {label || `${Math.round(percentage)}%`}
          </span>
          {showLabel && <span className={`${labelSizes[size]} text-gray-600 dark:text-gray-400`}>{Math.round(percentage)}%</span>}
        </div>
      )}
      <div
        className={`relative w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ${sizes[size]}`}
        role="progressbar"
        aria-valuenow={Math.round(percentage)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
      >
        <div
          className={`${colors[color]} h-full rounded-full transition-all duration-300 ease-out ${animated ? 'animate-pulse' : ''}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

// Circular progress ring for badges/progress page
interface ProgressRingProps {
  value: number; // 0-100
  size?: number; // diameter in pixels
  strokeWidth?: number;
  color?: 'primary' | 'success' | 'warning' | 'error';
  backgroundColor?: string;
  showValue?: boolean;
  className?: string;
}

export function ProgressRing({
  value,
  size = 80,
  strokeWidth = 6,
  color = 'primary',
  backgroundColor = '#e5e7eb',
  showValue = true,
  className = '',
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  const colors: Record<string, string> = {
    primary: '#0d9488',
    success: '#16a34a',
    warning: '#f59e0b',
    error: '#dc2626',
    info: '#3b82f6',
  };

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors[color]}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
          style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}
        />
      </svg>
      {showValue && (
        <span className="absolute text-center">
          <span className="block font-bold text-lg">{Math.round(value)}%</span>
        </span>
      )}
    </div>
  );
}