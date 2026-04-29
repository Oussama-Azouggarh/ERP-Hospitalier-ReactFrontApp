// ============================================================
// API — Patient Service
// Endpoints: /api/patients
// ============================================================

import axiosInstance from './axiosInstance'
import type { Patient, PatientFormData } from '../types/patient.types'

const BASE = '/api/patients'

/**
 * Récupère la liste de tous les patients
 */
export const getAllPatients = async (): Promise<Patient[]> => {
  const { data } = await axiosInstance.get<Patient[]>(BASE)
  return data
}

/**
 * Récupère un patient par son identifiant
 */
export const getPatientById = async (id: number): Promise<Patient> => {
  const { data } = await axiosInstance.get<Patient>(`${BASE}/${id}`)
  return data
}

/**
 * Crée un nouveau patient
 */
export const createPatient = async (payload: PatientFormData): Promise<Patient> => {
  const { data } = await axiosInstance.post<Patient>(BASE, payload)
  return data
}

/**
 * Modifie un patient existant (PUT sans id dans l'URL selon l'API)
 */
export const updatePatient = async (payload: Patient): Promise<Patient> => {
  const { data } = await axiosInstance.put<Patient>(BASE, payload)
  return data
}
