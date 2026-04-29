// ============================================================
// TYPES — Planification
// ============================================================

import { PlanificationStatus, ResourceType, EventType } from '../constants'

/** Représente un créneau de planification */
export interface Planification {
  planificationId: number
  resourceId: number
  resourceType: ResourceType
  startTime: string              // Format ISO: "2024-03-15T08:00:00"
  endTime: string                // Format ISO: "2024-03-15T12:00:00"
  eventId?: number
  eventType: EventType
  status: PlanificationStatus
}

/** Payload pour créer une planification */
export interface PlanificationFormData {
  resourceId: number
  resourceType: ResourceType
  startTime: string
  endTime: string
  eventId?: number
  eventType: EventType
  status?: PlanificationStatus
}

/** Payload pour modifier une planification */
export interface PlanificationUpdateData extends Partial<PlanificationFormData> {}

/** Paramètres pour la recherche de disponibilités */
export interface AvailabilityParams {
  from: string   // Format ISO date
  to: string     // Format ISO date
}

/** Ré-export des enums pour faciliter l'import */
export { PlanificationStatus, ResourceType, EventType }
