import React from 'react'
import { 
  ConsultationStatus, 
  CONSULTATION_STATUS_LABELS,
  PlanificationStatus,
  PLANIFICATION_STATUS_LABELS
} from '../../constants'

type StatusType = ConsultationStatus | PlanificationStatus | 'SCHEDULED' | 'COMPLETED' | 'CANCELLED' | 'AVAILABLE' | 'BOOKED' | 'CANCELED'

interface StatusBadgeProps {
  status: StatusType
  className?: string
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  // Déterminer la classe par défaut et le libellé
  let badgeClass = 'badge '
  let label = status as string

  switch (status) {
    // Statuts Consultation
    case ConsultationStatus.SCHEDULED:
    case 'SCHEDULED':
      badgeClass += 'badge-scheduled'
      label = CONSULTATION_STATUS_LABELS[ConsultationStatus.SCHEDULED] || 'Planifiée'
      break
    case ConsultationStatus.COMPLETED:
    case 'COMPLETED':
      badgeClass += 'badge-completed'
      label = CONSULTATION_STATUS_LABELS[ConsultationStatus.COMPLETED] || 'Complétée'
      break
    case ConsultationStatus.CANCELLED:
    case 'CANCELLED':
      badgeClass += 'badge-cancelled'
      label = CONSULTATION_STATUS_LABELS[ConsultationStatus.CANCELLED] || 'Annulée'
      break

    // Statuts Planification
    case PlanificationStatus.AVAILABLE:
    case 'AVAILABLE':
      badgeClass += 'badge-available'
      label = PLANIFICATION_STATUS_LABELS[PlanificationStatus.AVAILABLE] || 'Disponible'
      break
    case PlanificationStatus.BOOKED:
    case 'BOOKED':
      badgeClass += 'badge-booked'
      label = PLANIFICATION_STATUS_LABELS[PlanificationStatus.BOOKED] || 'Réservée'
      break
    case PlanificationStatus.CANCELED:
    case 'CANCELED':
      badgeClass += 'badge-canceled'
      label = PLANIFICATION_STATUS_LABELS[PlanificationStatus.CANCELED] || 'Annulée'
      break
      
    default:
      badgeClass += 'bg-gray-100 text-gray-700'
  }

  return (
    <span className={`${badgeClass} ${className}`}>
      {/* Petit point indicateur */}
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-75"></span>
      {label}
    </span>
  )
}
