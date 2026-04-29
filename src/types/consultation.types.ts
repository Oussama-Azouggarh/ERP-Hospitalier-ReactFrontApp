// ============================================================
// TYPES — Consultation
// ============================================================

import type { Doctor } from './doctor.types'
import type { Patient } from './patient.types'
import { ConsultationStatus } from '../constants'

/** Représente une consultation médicale */
export interface Consultation {
  id: number
  idPatient: number
  idDoctor: number
  dateHeure: string              // Format ISO: "2024-03-15T10:30:00"
  status: ConsultationStatus
  motif?: string                 // Motif de consultation
  statutCouverture?: string      // Couverture maladie (ASSURE, NON_ASSURE)
  compteRendu?: string           // Rapport médical (optionnel)
  doctor?: Doctor                // Objet médecin enrichi
  patient?: Patient              // Objet patient enrichi
}

/** Payload pour créer une consultation */
export interface ConsultationFormData {
  idPatient: number
  idDoctor: number
  dateHeure: string
  motif?: string
  statutCouverture?: string
  status?: ConsultationStatus
}

/** Payload pour ajouter un compte rendu */
export interface ConsultationReportData {
  compteRendu: string
}

/** Paramètres de filtrage des consultations */
export interface ConsultationFilterParams {
  IdPatient?: number
  IdDoctor?: number
  status?: ConsultationStatus
}

/** Ré-export du statut pour faciliter l'import */
export { ConsultationStatus }
