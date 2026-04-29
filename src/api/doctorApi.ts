// ============================================================
// API — Doctor Service
// Endpoints: /api/doctors
// ============================================================

import axiosInstance from './axiosInstance'
import type { Doctor, DoctorFormData } from '../types/doctor.types'

const BASE = '/api/doctors'

/**
 * Récupère la liste de tous les médecins
 */
export const getAllDoctors = async (): Promise<Doctor[]> => {
  const { data } = await axiosInstance.get<Doctor[]>(BASE)
  return data
}

/**
 * Récupère un médecin par son identifiant
 */
export const getDoctorById = async (id: number): Promise<Doctor> => {
  const { data } = await axiosInstance.get<Doctor>(`${BASE}/${id}`)
  return data
}

/**
 * Recherche un médecin par prénom
 */
export const searchDoctorByFirstName = async (firstName: string): Promise<Doctor[]> => {
  const { data } = await axiosInstance.get<Doctor[]>(`${BASE}/firstName`, {
    params: { firstName },
  })
  return data
}

/**
 * Recherche un médecin par nom de famille
 */
export const searchDoctorByLastName = async (lastName: string): Promise<Doctor[]> => {
  const { data } = await axiosInstance.get<Doctor[]>(`${BASE}/lastName`, {
    params: { lastName },
  })
  return data
}

/**
 * Crée un nouveau médecin
 */
export const createDoctor = async (payload: DoctorFormData): Promise<Doctor> => {
  const { data } = await axiosInstance.post<Doctor>(BASE, payload)
  return data
}

/**
 * Modifie un médecin existant (PUT sans id dans l'URL selon l'API)
 */
export const updateDoctor = async (payload: Doctor): Promise<Doctor> => {
  const { data } = await axiosInstance.put<Doctor>(BASE, payload)
  return data
}

/**
 * Supprime un médecin (DELETE sans id spécifique selon l'API)
 */
export const deleteDoctor = async (payload: { id: number }): Promise<void> => {
  await axiosInstance.delete(BASE, { data: payload })
}
