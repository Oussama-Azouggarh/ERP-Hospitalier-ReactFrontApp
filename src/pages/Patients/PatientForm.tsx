import React, { useEffect } from 'react'
import { useForm as useHookForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'

import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { usePatients } from '../../hooks/usePatients'
import { Patient, PatientFormData } from '../../types/patient.types'
import { GENDER_OPTIONS } from '../../constants'

const patientSchema = z.object({
  fileNumber: z.string().min(1, 'Le N° de dossier est requis'),
  firstName: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  lastName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  gender: z.enum(['M', 'F']),
  dateOfBirth: z.string().min(1, 'La date de naissance est requise'),
  address: z.string().min(5, 'L\'adresse est requise (min 5 caractères)'),
  email: z.string().email('Adresse email invalide').optional().or(z.literal('')),
})

type ValidationSchema = z.infer<typeof patientSchema>

interface PatientFormProps {
  isOpen: boolean
  onClose: () => void
  initialData?: Patient
}

export const PatientForm: React.FC<PatientFormProps> = ({ isOpen, onClose, initialData }) => {
  const { createPatient, updatePatient } = usePatients()
  const isEditing = !!initialData

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useHookForm<ValidationSchema>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      fileNumber: '',
      firstName: '',
      lastName: '',
      gender: 'M',
      dateOfBirth: '',
      address: '',
      email: '',
    }
  })

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        reset({
          fileNumber: initialData.fileNumber,
          firstName: initialData.firstName,
          lastName: initialData.lastName,
          gender: initialData.gender,
          dateOfBirth: initialData.dateOfBirth,
          address: initialData.address,
          email: initialData.email || '',
        })
      } else {
        reset({
          fileNumber: `DOS-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
          firstName: '',
          lastName: '',
          gender: 'M',
          dateOfBirth: '',
          address: '',
          email: '',
        })
      }
    }
  }, [isOpen, initialData, reset])

  const onSubmit = async (data: ValidationSchema) => {
    let success = false
    if (isEditing && initialData) {
      success = await updatePatient(initialData.id, data as PatientFormData)
    } else {
      success = await createPatient(data as PatientFormData)
    }

    if (success) {
      onClose()
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Modifier le patient' : 'Nouveau patient'}
      maxWidth="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Annuler
          </Button>
          <Button onClick={handleSubmit(onSubmit)} isLoading={isSubmitting}>
            {isEditing ? 'Mettre à jour' : 'Créer le patient'}
          </Button>
        </>
      }
    >
      <form id="patient-form" className="space-y-4 py-2" onSubmit={handleSubmit(onSubmit)}>
        
        <Input 
          label="N° Dossier" 
          {...register('fileNumber')} 
          error={errors.fileNumber?.message}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input 
            label="Nom" 
            {...register('lastName')} 
            error={errors.lastName?.message}
            required
          />
          <Input 
            label="Prénom" 
            {...register('firstName')} 
            error={errors.firstName?.message}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="form-label">Sexe <span className="text-danger ml-1">*</span></label>
            <select 
              className={`input ${errors.gender ? 'input-error' : ''}`}
              {...register('gender')}
            >
              {GENDER_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            {errors.gender && <p className="mt-1 text-xs text-danger">{errors.gender.message}</p>}
          </div>

          <Input 
            type="date"
            label="Date de Naissance" 
            {...register('dateOfBirth')} 
            error={errors.dateOfBirth?.message}
            required
          />
        </div>

        <Input 
          label="Email (Optionnel)" 
          type="email"
          {...register('email')} 
          error={errors.email?.message}
        />

        <Input 
          label="Adresse" 
          {...register('address')} 
          error={errors.address?.message}
          required
        />

      </form>
    </Modal>
  )
}
