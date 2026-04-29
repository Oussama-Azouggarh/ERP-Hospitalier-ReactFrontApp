import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'

import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { usePlanification } from '../../hooks/usePlanification'
import { Planification, PlanificationFormData, PlanificationStatus, ResourceType, EventType } from '../../types/planification.types'

const planSchema = z.object({
  resourceType: z.nativeEnum(ResourceType),
  eventType: z.nativeEnum(EventType),
  startTime: z.string().min(1, 'La date de début est requise'),
  endTime: z.string().min(1, 'La date de fin est requise'),
  status: z.nativeEnum(PlanificationStatus),
})

type ValidationSchema = z.infer<typeof planSchema>

interface PlanificationModalProps {
  isOpen: boolean
  onClose: () => void
  event?: Planification
  prefillDates?: { start: string, end: string } | null
  doctorId?: number
}

export const PlanificationModal: React.FC<PlanificationModalProps> = ({
  isOpen,
  onClose,
  event,
  prefillDates,
  doctorId
}) => {
  const { createPlanification, updatePlanification, cancelPlanification } = usePlanification()
  const isEditing = !!event

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ValidationSchema>({
    resolver: zodResolver(planSchema),
    defaultValues: {
      resourceType: ResourceType.DOCTOR,
      eventType: EventType.CONSULTATION,
      startTime: '',
      endTime: '',
      status: PlanificationStatus.AVAILABLE,
    }
  })

  useEffect(() => {
    if (isOpen) {
      if (event) {
        // Remove 'Z' or timezone from ISO string for datetime-local input
        const formatLocal = (iso: string) => iso.slice(0, 16)

        reset({
          resourceType: event.resourceType,
          eventType: event.eventType,
          startTime: formatLocal(event.startTime),
          endTime: formatLocal(event.endTime),
          status: event.status,
        })
      } else {
        const formatPrefill = (iso: string) => iso.slice(0, 16)
        reset({
          resourceType: ResourceType.DOCTOR,
          eventType: EventType.CONSULTATION,
          startTime: prefillDates ? formatPrefill(prefillDates.start) : '',
          endTime: prefillDates ? formatPrefill(prefillDates.end) : '',
          status: PlanificationStatus.AVAILABLE,
        })
      }
    }
  }, [isOpen, event, prefillDates, reset])

  const onSubmit = async (data: ValidationSchema) => {
    let success = false

    // Ensure properly formatted ISO dates
    const formattedData: PlanificationFormData = {
      ...data,
      resourceId: doctorId || 1, // Fallback si non fourni
      startTime: new Date(data.startTime).toISOString(),
      endTime: new Date(data.endTime).toISOString(),
    }

    if (isEditing && event) {
      success = await updatePlanification(event.planificationId, formattedData)
    } else {
      success = await createPlanification(formattedData)
    }

    if (success) {
      onClose()
    }
  }

  const handleDelete = async () => {
    if (event && window.confirm('Êtes-vous sûr de vouloir annuler ce créneau ?')) {
      const success = await cancelPlanification(event.planificationId)
      if (success) onClose()
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Modifier le créneau' : 'Nouveau créneau'}
      maxWidth="md"
      footer={
        <div className="flex justify-between w-full">
          <div>
            {isEditing && event?.status !== 'CANCELED' && (
              <Button type="button" variant="danger" onClick={handleDelete} disabled={isSubmitting}>
                Annuler créneau
              </Button>
            )}
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="ghost" onClick={onClose} disabled={isSubmitting}>
              Fermer
            </Button>
            <Button type="button" onClick={handleSubmit(onSubmit)} isLoading={isSubmitting}>
              {isEditing ? 'Mettre à jour' : 'Créer le créneau'}
            </Button>
          </div>
        </div>
      }
    >
      <form className="space-y-4 py-2">

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="form-label">Type de ressource</label>
            <select className={`input ${errors.resourceType ? 'input-error' : ''}`} {...register('resourceType')} disabled>
              <option value={ResourceType.DOCTOR}>Médecin</option>
              <option value={ResourceType.BLOCK}>Bloc Opératoire (Non géré)</option>
            </select>
          </div>

          <div>
            <label className="form-label">Type d'événement</label>
            <select className={`input ${errors.eventType ? 'input-error' : ''}`} {...register('eventType')}>
              <option value={EventType.CONSULTATION}>Consultation</option>
              <option value={EventType.OPERATION}>Opération</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            type="datetime-local"
            label="Début"
            {...register('startTime')}
            error={errors.startTime?.message}
            required
          />
          <Input
            type="datetime-local"
            label="Fin"
            {...register('endTime')}
            error={errors.endTime?.message}
            required
          />
        </div>

        <div>
          <label className="form-label">Statut <span className="text-danger ml-1">*</span></label>
          <select className={`input ${errors.status ? 'input-error' : ''}`} {...register('status')}>
            <option value={PlanificationStatus.AVAILABLE}>Disponible</option>
            <option value={PlanificationStatus.BOOKED}>Réservé (Consultation fixée)</option>
            <option value={PlanificationStatus.CANCELED}>Annulé</option>
          </select>
          {errors.status && <p className="mt-1 text-xs text-danger">{errors.status.message}</p>}
        </div>

      </form>
    </Modal>
  )
}
