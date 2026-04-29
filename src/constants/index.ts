// ============================================================
// CONSTANTES ET ENUMS — ERP Hospitalier
// ============================================================

/** Statuts possibles d'une consultation */
export enum ConsultationStatus {
  SCHEDULED = 'SCHEDULED',
  COMPLETED  = 'COMPLETED',
  CANCELLED  = 'CANCELLED',
}

/** Statuts possibles d'une planification */
export enum PlanificationStatus {
  AVAILABLE = 'AVAILABLE',
  BOOKED    = 'BOOKED',
  CANCELED  = 'CANCELED',
}

/** Types de ressources planifiables */
export enum ResourceType {
  DOCTOR = 'DOCTOR',
  BLOCK  = 'BLOCK',
}

/** Types d'événements planifiés */
export enum EventType {
  CONSULTATION = 'CONSULTATION',
  OPERATION    = 'OPERATION',
}

/** Labels affichables pour les statuts de consultation */
export const CONSULTATION_STATUS_LABELS: Record<ConsultationStatus, string> = {
  [ConsultationStatus.SCHEDULED]: 'Planifiée',
  [ConsultationStatus.COMPLETED]: 'Complétée',
  [ConsultationStatus.CANCELLED]: 'Annulée',
}

/** Labels affichables pour les statuts de planification */
export const PLANIFICATION_STATUS_LABELS: Record<PlanificationStatus, string> = {
  [PlanificationStatus.AVAILABLE]: 'Disponible',
  [PlanificationStatus.BOOKED]:    'Réservée',
  [PlanificationStatus.CANCELED]:  'Annulée',
}

/** Labels pour les types de ressources */
export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  [ResourceType.DOCTOR]: 'Médecin',
  [ResourceType.BLOCK]:  'Bloc Opératoire',
}

/** Labels pour les types d'événements */
export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  [EventType.CONSULTATION]: 'Consultation',
  [EventType.OPERATION]:    'Opération',
}

/** URL de base de l'API (via Vite env) */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string || 'http://localhost:8080'

/** Utilisation des données mock */
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

/** Spécialités médicales disponibles */
export const MEDICAL_SPECIALITIES = [
  'Cardiologie',
  'Dermatologie',
  'Endocrinologie',
  'Gastro-entérologie',
  'Gynécologie',
  'Hématologie',
  'Neurologie',
  'Oncologie',
  'Ophtalmologie',
  'Orthopédie',
  'ORL',
  'Pédiatrie',
  'Pneumologie',
  'Psychiatrie',
  'Radiologie',
  'Rhumatologie',
  'Urologie',
  'Médecine générale',
  'Chirurgie générale',
  'Anesthésiologie',
] as const

/** Nombre d'éléments par page par défaut */
export const DEFAULT_PAGE_SIZE = 10

/** Genre des patients */
export const GENDER_OPTIONS = [
  { value: 'M', label: 'Masculin' },
  { value: 'F', label: 'Féminin' },
] as const
