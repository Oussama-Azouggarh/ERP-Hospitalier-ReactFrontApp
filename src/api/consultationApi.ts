// ============================================================
// API — Consultation Service
// Endpoints: /api/consultation & /api/consultations
// ============================================================

import axiosInstance from './axiosInstance'
import type {
  Consultation,
  ConsultationFormData,
  ConsultationFilterParams,
  ConsultationReportData,
} from '../types/consultation.types'

/**
 * Crée une nouvelle consultation
 */
export const createConsultation = async (
  payload: ConsultationFormData
): Promise<Consultation> => {
  const { data } = await axiosInstance.post<Consultation>('/api/consultation', payload)
  return data
}

/**
 * Récupère le détail d'une consultation par son identifiant
 */
export const getConsultationById = async (id: number): Promise<Consultation> => {
  const { data } = await axiosInstance.get<Consultation>(`/api/consultation/${id}`)
  return data
}

/**
 * Récupère les consultations avec filtres optionnels
 * (par patient, par médecin, par statut)
 */
export const getConsultations = async (
  params: ConsultationFilterParams = {}
): Promise<Consultation[]> => {
  const { data } = await axiosInstance.get<Consultation[]>('/api/consultations', { params })
  return data
}

/**
 * Annule une consultation (passage au statut CANCELLED)
 */
export const cancelConsultation = async (id: number): Promise<Consultation> => {
  const { data } = await axiosInstance.put<Consultation>(`/api/consultation/${id}/cancel`)
  return data
}

/**
 * Clôture une consultation (passage au statut COMPLETED)
 */
export const completeConsultation = async (id: number): Promise<Consultation> => {
  const { data } = await axiosInstance.put<Consultation>(`/api/consultation/${id}/complete`)
  return data
}

/**
 * Ajoute ou modifie le compte rendu d'une consultation
 */
export const addConsultationReport = async (
  id: number,
  payload: ConsultationReportData
): Promise<Consultation> => {
  const { data } = await axiosInstance.put<Consultation>(
    `/api/consultation/${id}/report`,
    payload
  )
  return data
}
