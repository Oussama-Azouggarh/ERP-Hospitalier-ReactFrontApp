// ============================================================
// TYPES — Patient
// ============================================================

/** Représente un patient dans le système */
export interface Patient {
  id: number
  fileNumber: string       // Ex: "DOS-2000-042-XYZ"
  firstName: string
  lastName: string
  gender: 'M' | 'F'
  dateOfBirth: string      // Format ISO: "YYYY-MM-DD"
  address: string
  email: string
}

/** Payload pour créer ou modifier un patient */
export interface PatientFormData {
  fileNumber: string
  firstName: string
  lastName: string
  gender: 'M' | 'F'
  dateOfBirth: string
  address: string
  email: string
}

/** Réponse API paginée (si nécessaire) */
export interface PaginatedResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}
