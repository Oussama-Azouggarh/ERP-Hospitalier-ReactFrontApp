// ============================================================
// API — Planification Service
// Endpoints: /api/planifications
// ============================================================

import axiosInstance from './axiosInstance'
import type {
  Planification,
  PlanificationFormData,
  PlanificationUpdateData,
  AvailabilityParams,
} from '../types/planification.types'

const BASE = '/api/planifications'

/**
 * Crée un nouveau créneau de planification
 */
export const createPlanification = async (
  payload: PlanificationFormData
): Promise<Planification> => {
  const { data } = await axiosInstance.post<Planification>(BASE, payload)
  return data
}

/**
 * Modifie un créneau de planification existant
 */
export const updatePlanification = async (
  id: number,
  payload: PlanificationUpdateData
): Promise<Planification> => {
  const { data } = await axiosInstance.put<Planification>(`${BASE}/${id}`, payload)
  return data
}

/**
 * Annule un créneau de planification
 */
export const cancelPlanification = async (id: number): Promise<Planification> => {
  const { data } = await axiosInstance.patch<Planification>(`${BASE}/${id}/cancel`)
  return data
}

/**
 * Récupère le planning complet d'un médecin
 */
export const getDoctorPlanifications = async (
  doctorId: number
): Promise<Planification[]> => {
  const { data } = await axiosInstance.get<Planification[]>(`${BASE}/doctors/${doctorId}`)
  return data
}

/**
 * Récupère le planning d'un bloc opératoire
 */
export const getBlockPlanifications = async (
  blockId: number
): Promise<Planification[]> => {
  const { data } = await axiosInstance.get<Planification[]>(`${BASE}/blocks/${blockId}`)
  return data
}

/**
 * Récupère les disponibilités d'un médecin sur une période
 */
export const getDoctorAvailabilities = async (
  doctorId: number,
  params: AvailabilityParams
): Promise<Planification[]> => {
  const { data } = await axiosInstance.get<Planification[]>(
    `${BASE}/doctors/${doctorId}/availabilities`,
    { params }
  )
  return data
}

/**
 * Récupère les disponibilités d'un bloc sur une période
 */
export const getBlockAvailabilities = async (
  blockId: number,
  params: AvailabilityParams
): Promise<Planification[]> => {
  const { data } = await axiosInstance.get<Planification[]>(
    `${BASE}/blocks/${blockId}/availabilities`,
    { params }
  )
  return data
}
