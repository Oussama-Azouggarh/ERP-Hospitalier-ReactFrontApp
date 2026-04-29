import { useState, useCallback } from 'react'
import { 
  getConsultations, 
  getConsultationById, 
  createConsultation as apiCreateConsultation, 
  cancelConsultation as apiCancelConsultation,
  completeConsultation as apiCompleteConsultation,
  addConsultationReport as apiAddReport
} from '../api/consultationApi'
import { 
  Consultation, 
  ConsultationFormData, 
  ConsultationFilterParams,
  ConsultationStatus
} from '../types/consultation.types'
import { USE_MOCK } from '../constants'
import { mockConsultations, mockDoctors, mockPatients } from '../utils/mockData'
import toast from 'react-hot-toast'

export const useConsultations = () => {
  const [consultations, setConsultations] = useState<Consultation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchConsultations = useCallback(async (filters?: ConsultationFilterParams) => {
    setIsLoading(true)
    setError(null)
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 600))
        let filtered = [...mockConsultations]
        if (filters?.IdPatient) filtered = filtered.filter(c => c.idPatient === filters.IdPatient)
        if (filters?.IdDoctor) filtered = filtered.filter(c => c.idDoctor === filters.IdDoctor)
        if (filters?.status) filtered = filtered.filter(c => c.status === filters.status)
        setConsultations(filtered)
      } else {
        const data = await getConsultations(filters)
        setConsultations(data)
      }
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement des consultations')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const getConsultation = async (id: number): Promise<Consultation | null> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 300))
        const c = mockConsultations.find(c => c.id === id) || null
        if (!c) throw new Error('Consultation non trouvée')
        return c
      } else {
        return await getConsultationById(id)
      }
    } catch (err: any) {
      toast.error(err.message || 'Erreur lors du chargement de la consultation')
      return null
    }
  }

  const createConsultation = async (data: ConsultationFormData): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 600))
        const newC: Consultation = {
          id: Math.max(...mockConsultations.map(c => c.id), 0) + 1,
          ...data,
          status: data.status || ConsultationStatus.SCHEDULED,
          patient: mockPatients.find(p => p.id === data.idPatient),
          doctor: mockDoctors.find(d => d.id === data.idDoctor),
        }
        mockConsultations.unshift(newC)
        setConsultations([...mockConsultations])
        toast.success('Consultation planifiée')
      } else {
        await apiCreateConsultation(data)
        await fetchConsultations()
      }
      return true
    } catch (err) {
      toast.error('Erreur lors de la planification')
      return false
    }
  }

  const cancelConsultation = async (id: number): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 500))
        const index = mockConsultations.findIndex(c => c.id === id)
        if (index > -1) mockConsultations[index].status = ConsultationStatus.CANCELLED
        setConsultations([...mockConsultations])
      } else {
        await apiCancelConsultation(id)
        await fetchConsultations()
      }
      toast.success('Consultation annulée')
      return true
    } catch (err) {
      toast.error('Erreur lors de l\'annulation')
      return false
    }
  }

  const completeConsultation = async (id: number): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 500))
        const index = mockConsultations.findIndex(c => c.id === id)
        if (index > -1) mockConsultations[index].status = ConsultationStatus.COMPLETED
        setConsultations([...mockConsultations])
      } else {
        await apiCompleteConsultation(id)
        await fetchConsultations()
      }
      toast.success('Consultation clôturée')
      return true
    } catch (err) {
      toast.error('Erreur lors de la clôture')
      return false
    }
  }

  const addReport = async (id: number, compteRendu: string): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 500))
        const index = mockConsultations.findIndex(c => c.id === id)
        if (index > -1) mockConsultations[index].compteRendu = compteRendu
        setConsultations([...mockConsultations])
      } else {
        await apiAddReport(id, { compteRendu })
        await fetchConsultations()
      }
      toast.success('Compte rendu enregistré')
      return true
    } catch (err) {
      toast.error('Erreur lors de l\'enregistrement')
      return false
    }
  }

  return {
    consultations,
    isLoading,
    error,
    fetchConsultations,
    getConsultation,
    createConsultation,
    cancelConsultation,
    completeConsultation,
    addReport,
  }
}
