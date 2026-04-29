import React from 'react'

interface SkeletonProps {
  className?: string
  variant?: 'rectangular' | 'circular' | 'text'
  width?: string | number
  height?: string | number
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'text',
  width,
  height,
}) => {
  const style = {
    width: width || (variant === 'text' ? '100%' : undefined),
    height: height || (variant === 'text' ? '1.25rem' : undefined),
  }

  const variantClasses = {
    rectangular: 'rounded-xl',
    circular: 'rounded-full',
    text: 'rounded-md',
  }

  return (
    <div 
      className={`skeleton ${variantClasses[variant]} ${className}`}
      style={style}
      aria-hidden="true"
    />
  )
}

// Wrapper pour loader un tableau
export const TableSkeleton = ({ rows = 5 }: { rows?: number }) => (
  <div className="bg-surface rounded-2xl border border-theme w-full p-4 overflow-hidden">
    <div className="flex justify-between items-center mb-6">
      <Skeleton width="200px" height="36px" variant="rectangular" />
      <Skeleton width="300px" height="36px" variant="rectangular" />
    </div>
    
    <div className="space-y-4">
      {/* Header mock */}
      <div className="grid grid-cols-5 gap-4 border-b border-theme pb-3">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={`h-${i}`} height="20px" width="70%" />
        ))}
      </div>
      
      {/* Rows mock */}
      {[...Array(rows)].map((_, i) => (
        <div key={`r-${i}`} className="grid grid-cols-5 gap-4 py-2 border-b border-theme/50 last:border-0 pointer-events-none">
          <Skeleton height="20px" width="40%" />
          <Skeleton height="20px" width="60%" />
          <Skeleton height="24px" width="30%" variant="rectangular" />
          <Skeleton height="20px" width="50%" />
          <div className="flex gap-2">
            <Skeleton height="32px" width="32px" variant="rectangular" className="rounded-lg" />
            <Skeleton height="32px" width="32px" variant="rectangular" className="rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  </div>
)
