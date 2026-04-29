import React from 'react'
import { FolderSearch, AlertTriangle, CalendarX } from 'lucide-react'
import { Button } from './Button'

interface EmptyStateProps {
  title: string
  description: string
  icon?: 'search' | 'error' | 'calendar' | 'default'
  actionLabel?: string
  onAction?: () => void
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon = 'default',
  actionLabel,
  onAction
}) => {
  const renderIcon = () => {
    switch (icon) {
      case 'search': return <FolderSearch />
      case 'error': return <AlertTriangle className="text-danger" />
      case 'calendar': return <CalendarX />
      default: return <FolderSearch />
    }
  }

  return (
    <div className="empty-state">
      <div className="p-4 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
        {renderIcon()}
      </div>
      <div className="max-w-sm">
        <h3>{title}</h3>
        <p className="mt-1">{description}</p>
      </div>
      {actionLabel && onAction && (
        <Button onClick={onAction} className="mt-2">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
