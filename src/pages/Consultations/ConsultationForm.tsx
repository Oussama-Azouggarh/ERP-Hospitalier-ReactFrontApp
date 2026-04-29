import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'

import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { useConsultations } from '../../hooks/useConsultations'
import { usePatients } from '../../hooks/usePatients'
import { useDoctors } from '../../hooks/useDoctors'
import { ConsultationFormData, ConsultationStatus } from '../../types/consultation.types'

const consultationSchema = z.object({
  idPatient: z.string().min(1, 'Veuillez sélectionner un patient'),
  idDoctor: z.string().min(1, 'Veuillez sélectionner un médecin'),
  dateHeure: z.string().min(1, 'La date et l\'heure sont requises'),
  motif: z.string().min(5, 'Le motif doit contenir au moins 5 caractères'),
  statutCouverture: z.enum(['ASSURE', 'NON_ASSURE']),
})

type ValidationSchema = z.infer<typeof consultationSchema>

interface ConsultationFormProps {
  isOpen: boolean
  onClose: () => void
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({ isOpen, onClose }) => {
  const { createConsultation } = useConsultations()
  const { patients, fetchPatients } = usePatients()
  const { doctors, fetchDoctors } = useDoctors()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ValidationSchema>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      idPatient: '',
      idDoctor: '',
      dateHeure: '',
      motif: '',
      statutCouverture: 'NON_ASSURE',
    }
  })

  // Charger les listes pour les select au montage
  useEffect(() => {
    if (isOpen) {
      if (patients.length === 0) fetchPatients()
      if (doctors.length === 0) fetchDoctors()
      
      reset({
        idPatient: '',
        idDoctor: '',
        dateHeure: '',
        motif: '',
        statutCouverture: 'NON_ASSURE',
      })
    }
  }, [isOpen, reset, patients.length, doctors.length, fetchPatients, fetchDoctors])

  const onSubmit = async (data: ValidationSchema) => {
    const payload: ConsultationFormData = {
      ...data,
      idPatient: Number(data.idPatient),
      idDoctor: Number(data.idDoctor),
      status: ConsultationStatus.SCHEDULED,
    }
    
    const success = await createConsultation(payload)
    if (success) {
      onClose()
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Planifier une consultation"
      maxWidth="md"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Annuler
          </Button>
          <Button onClick={handleSubmit(onSubmit)} isLoading={isSubmitting} leftIcon={<span className="text-lg leading-none">+</span>}>
            Planifier
          </Button>
        </>
      }
    >
      <form className="space-y-4 py-2" onSubmit={handleSubmit(onSubmit)}>
        
        <div>
          <label className="form-label">Patient <span className="text-danger ml-1">*</span></label>
          <select 
            className={`input ${errors.idPatient ? 'input-error' : ''}`}
            {...register('idPatient')}
          >
            <option value="" disabled>Sélectionner un patient</option>
            {patients.map(p => (
              <option key={p.id} value={p.id}>{p.firstName} {p.lastName} - {p.fileNumber}</option>
            ))}
          </select>
          {errors.idPatient && <p className="mt-1 text-xs text-danger">{errors.idPatient.message}</p>}
        </div>

        <div>
          <label className="form-label">Médecin <span className="text-danger ml-1">*</span></label>
          <select 
            className={`input ${errors.idDoctor ? 'input-error' : ''}`}
            {...register('idDoctor')}
          >
            <option value="" disabled>Sélectionner un médecin</option>
            {doctors.map(d => (
              <option key={d.id} value={d.id}>Dr. {d.firstName} {d.lastName} ({d.speciality})</option>
            ))}
          </select>
          {errors.idDoctor && <p className="mt-1 text-xs text-danger">{errors.idDoctor.message}</p>}
        </div>

        <Input 
          type="datetime-local"
          label="Date et Heure" 
          {...register('dateHeure')} 
          error={errors.dateHeure?.message}
          required
        />

        <Input 
          label="Motif de la consultation" 
          {...register('motif')} 
          error={errors.motif?.message}
          required
          placeholder="Ex: Douleurs abdominales, fièvre..."
        />

        <div>
          <label className="form-label">Couverture Maladie <span className="text-danger ml-1">*</span></label>
          <select 
            className={`input ${errors.statutCouverture ? 'input-error' : ''}`}
            {...register('statutCouverture')}
          >
            <option value="ASSURE">Assuré</option>
            <option value="NON_ASSURE">Non Assuré</option>
          </select>
          {errors.statutCouverture && <p className="mt-1 text-xs text-danger">{errors.statutCouverture.message}</p>}
        </div>

      </form>
    </Modal>
  )
}
