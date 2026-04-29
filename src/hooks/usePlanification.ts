import { useState, useCallback } from 'react'
import { 
  getDoctorPlanifications,
  getBlockPlanifications,
  createPlanification as apiCreate,
  updatePlanification as apiUpdate,
  cancelPlanification as apiCancel
} from '../api/planificationApi'
import { 
  Planification, 
  PlanificationFormData,
  PlanificationUpdateData,
  PlanificationStatus
} from '../types/planification.types'
import { USE_MOCK } from '../constants'
import { mockPlanifications } from '../utils/mockData'
import toast from 'react-hot-toast'

export const usePlanification = () => {
  const [planifications, setPlanifications] = useState<Planification[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchDoctorPlanifications = useCallback(async (doctorId: number) => {
    setIsLoading(true)
    setError(null)
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 500))
        const data = mockPlanifications.filter(p => 
          p.resourceType === 'DOCTOR' && p.resourceId === doctorId
        )
        setPlanifications(data)
      } else {
        const data = await getDoctorPlanifications(doctorId)
        setPlanifications(data)
      }
    } catch (err: any) {
      setError(err.message || 'Erreur lors du chargement du planning')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const fetchBlockPlanifications = useCallback(async (blockId: number) => {
    setIsLoading(true)
    setError(null)
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 500))
        const data = mockPlanifications.filter(p => 
          p.resourceType === 'BLOCK' && p.resourceId === blockId
        )
        setPlanifications(data)
      } else {
        const data = await getBlockPlanifications(blockId)
        setPlanifications(data)
      }
    } catch (err: any) {
      setError('Erreur lors du chargement du planning bloc')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const createPlanification = async (data: PlanificationFormData): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 500))
        const newP: Planification = {
          planificationId: Math.max(...mockPlanifications.map(p => p.planificationId), 0) + 1,
          ...data,
          status: data.status || PlanificationStatus.AVAILABLE,
        }
        mockPlanifications.push(newP)
        // Refresh local state if targeting the same resource
        setPlanifications(current => [...current, newP])
        toast.success('Créneau ajouté')
      } else {
        await apiCreate(data)
      }
      return true
    } catch (err) {
      toast.error('Erreur lors de la création')
      return false
    }
  }

  const updatePlanification = async (id: number, data: PlanificationUpdateData): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 400))
        const index = mockPlanifications.findIndex(p => p.planificationId === id)
        if (index > -1) {
          mockPlanifications[index] = { ...mockPlanifications[index], ...data } as Planification
          setPlanifications(current => 
            current.map(p => p.planificationId === id ? { ...p, ...data } as Planification : p)
          )
        }
      } else {
        await apiUpdate(id, data)
      }
      toast.success('Créneau mis à jour')
      return true
    } catch (err) {
      toast.error('Erreur de modification')
      return false
    }
  }

  const cancelPlanification = async (id: number): Promise<boolean> => {
    try {
      if (USE_MOCK) {
        await new Promise(r => setTimeout(r, 400))
        const index = mockPlanifications.findIndex(p => p.planificationId === id)
        if (index > -1) mockPlanifications[index].status = PlanificationStatus.CANCELED
        setPlanifications(current => 
          current.map(p => p.planificationId === id ? { ...p, status: PlanificationStatus.CANCELED } : p)
        )
      } else {
        await apiCancel(id)
      }
      toast.success('Créneau annulé')
      return true
    } catch (err) {
      toast.error('Erreur d\'annulation')
      return false
    }
  }

  return {
    planifications,
    isLoading,
    error,
    fetchDoctorPlanifications,
    fetchBlockPlanifications,
    createPlanification,
    updatePlanification,
    cancelPlanification
  }
}
