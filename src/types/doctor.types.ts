// ============================================================
// TYPES — Doctor (Médecin)
// ============================================================

/** Représente un médecin dans le système */
export interface Doctor {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  speciality: string
}

/** Payload pour créer ou modifier un médecin */
export interface DoctorFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  speciality: string
}

/** Paramètres de recherche de médecins */
export interface DoctorSearchParams {
  firstName?: string
  lastName?: string
  speciality?: string
}
