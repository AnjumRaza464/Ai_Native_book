'use client';

import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface ProgressBarProps {
  /** Progress percentage (0-100) */
  percentage: number;
  /** Whether to show percentage label */
  showLabel?: boolean;
  /** Additional class names */
  className?: string;
}

export function ProgressBar({
  percentage,
  showLabel = false,
  className,
}: ProgressBarProps) {
  return (
    <div
      className={cn('fixed top-0 left-0 right-0 z-50', className)}
      role="progressbar"
      aria-valuenow={Math.round(percentage)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Reading progress"
    >
      <Progress
        value={percentage}
        className="h-1 rounded-none bg-muted"
      />
      {showLabel && (
        <span className="absolute right-4 top-2 text-xs text-muted-foreground">
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
}
