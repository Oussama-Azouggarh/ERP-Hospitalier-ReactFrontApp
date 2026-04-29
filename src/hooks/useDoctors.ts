import { useState, useCallback } from 'react'
import { 
  getAllDoctors, 
  getDoctorById, 
  createDoctor as apiCreateDoctor, 
  updateDoctor as apiUpdateDoctor,
  deleteDoctor as apiDeleteDoctor
} from '../api/doctorApi'
import { Doctor, DoctorFormData } from '../types/doctor.types'
import { USE_MOCK } from '../constants'
import { mockDoctors } from '../utils/mockData'
import toast from 'react-hot-toast'

export const useDoctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchDoctors = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 600))
        setDoctors([...mockDoctors])
      } else {
        const data = await getAllDoctors()
        setDoctors(data)
      }
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement des médecins')
      toast.error('Erreur de chargement')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const getDoctor = async (id: number): Promise<Doctor | null> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 300))
        const d = mockDoctors.find(d => d.id === id) || null
        if (!d) throw new Error('Médecin non trouvé')
        return d
      } else {
        return await getDoctorById(id)
      }
    } catch (err: any) {
      toast.error(err.message || 'Erreur lors du chargement du médecin')
      return null
    }
  }

  const createDoctor = async (data: DoctorFormData): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 600))
        const newDoctor: Doctor = {
          ...data,
          id: Math.max(...mockDoctors.map(d => d.id), 0) + 1,
        }
        mockDoctors.push(newDoctor)
        setDoctors([...mockDoctors])
      } else {
        await apiCreateDoctor(data)
        await fetchDoctors()
      }
      toast.success('Médecin ajouté avec succès')
      return true
    } catch (err) {
      toast.error('Erreur lors de la création')
      return false
    }
  }

  const updateDoctor = async (id: number, data: DoctorFormData): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 600))
        const index = mockDoctors.findIndex(d => d.id === id)
        if (index > -1) {
          mockDoctors[index] = { ...mockDoctors[index], ...data }
          setDoctors([...mockDoctors])
        }
      } else {
        await apiUpdateDoctor({ id, ...data } as Doctor)
        await fetchDoctors()
      }
      toast.success('Médecin mis à jour avec succès')
      return true
    } catch (err) {
      toast.error('Erreur lors de la mise à jour')
      return false
    }
  }
  
  const deleteDoctor = async (id: number): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 600))
        const index = mockDoctors.findIndex(d => d.id === id)
        if (index > -1) mockDoctors.splice(index, 1)
        setDoctors([...mockDoctors])
      } else {
        await apiDeleteDoctor({ id })
        await fetchDoctors()
      }
      toast.success('Médecin supprimé avec succès')
      return true
    } catch (err) {
      toast.error('Erreur lors de la suppression')
      return false
    }
  }

  return {
    doctors,
    isLoading,
    error,
    fetchDoctors,
    getDoctor,
    createDoctor,
    updateDoctor,
    deleteDoctor
  }
}
