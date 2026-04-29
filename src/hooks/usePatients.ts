import { useState, useCallback } from 'react'
import { 
  getAllPatients, 
  getPatientById, 
  createPatient as apiCreatePatient, 
  updatePatient as apiUpdatePatient 
} from '../api/patientApi'
import { Patient, PatientFormData } from '../types/patient.types'
import { USE_MOCK } from '../constants'
import { mockPatients } from '../utils/mockData'
import toast from 'react-hot-toast'

export const usePatients = () => {
  const [patients, setPatients] = useState<Patient[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchPatients = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      if (USE_MOCK) {
        // Simuler délai réseau
        await new Promise(r => setTimeout(r, 600))
        setPatients([...mockPatients])
      } else {
        const data = await getAllPatients()
        setPatients(data)
      }
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement des patients')
      toast.error('Erreur de chargement')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const getPatient = async (id: number): Promise<Patient | null> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 300))
        const p = mockPatients.find(p => p.id === id) || null
        if (!p) throw new Error('Patient non trouvé')
        return p
      } else {
        return await getPatientById(id)
      }
    } catch (err: any) {
      toast.error(err.message || 'Erreur lors du chargement du patient')
      return null
    }
  }

  const createPatient = async (data: PatientFormData): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 600))
        const newPatient: Patient = {
          ...data,
          id: Math.max(...mockPatients.map(p => p.id), 0) + 1,
        }
        mockPatients.push(newPatient)
        setPatients([...mockPatients])
      } else {
        await apiCreatePatient(data)
        await fetchPatients()
      }
      toast.success('Patient ajouté avec succès')
      return true
    } catch (err) {
      toast.error('Erreur lors de la création')
      return false
    }
  }

  const updatePatient = async (id: number, data: PatientFormData): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 600))
        const index = mockPatients.findIndex(p => p.id === id)
        if (index > -1) {
          mockPatients[index] = { ...mockPatients[index], ...data }
          setPatients([...mockPatients])
        }
      } else {
        // Selon l'API, PUT prend l'objet entier qui contient l'ID
        await apiUpdatePatient({ id, ...data } as Patient)
        await fetchPatients()
      }
      toast.success('Patient mis à jour avec succès')
      return true
    } catch (err) {
      toast.error('Erreur lors de la mise à jour')
      return false
    }
  }

  return {
    patients,
    isLoading,
    error,
    fetchPatients,
    getPatient,
    createPatient,
    updatePatient,
  }
}
