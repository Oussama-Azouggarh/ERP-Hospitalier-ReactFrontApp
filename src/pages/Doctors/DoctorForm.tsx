import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'

import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { useDoctors } from '../../hooks/useDoctors'
import { Doctor, DoctorFormData } from '../../types/doctor.types'
import { MEDICAL_SPECIALITIES } from '../../constants'

const doctorSchema = z.object({
  firstName: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  lastName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Adresse email invalide'),
  phone: z.string().min(8, 'Le numéro de téléphone est invalide'),
  speciality: z.string().min(1, 'La spécialité est requise'),
})

type ValidationSchema = z.infer<typeof doctorSchema>

interface DoctorFormProps {
  isOpen: boolean
  onClose: () => void
  initialData?: Doctor
}

export const DoctorForm: React.FC<DoctorFormProps> = ({ isOpen, onClose, initialData }) => {
  const { createDoctor, updateDoctor } = useDoctors()
  const isEditing = !!initialData

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ValidationSchema>({
    resolver: zodResolver(doctorSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      speciality: '',
    }
  })

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        reset({
          firstName: initialData.firstName,
          lastName: initialData.lastName,
          email: initialData.email,
          phone: initialData.phone,
          speciality: initialData.speciality,
        })
      } else {
        reset({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          speciality: '',
        })
      }
    }
  }, [isOpen, initialData, reset])

  const onSubmit = async (data: ValidationSchema) => {
    let success = false
    if (isEditing && initialData) {
      success = await updateDoctor(initialData.id, data as DoctorFormData)
    } else {
      success = await createDoctor(data as DoctorFormData)
    }

    if (success) {
      onClose()
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Modifier le médecin' : 'Nouveau médecin'}
      maxWidth="md"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Annuler
          </Button>
          <Button onClick={handleSubmit(onSubmit)} isLoading={isSubmitting}>
            {isEditing ? 'Mettre à jour' : 'Ajouter le médecin'}
          </Button>
        </>
      }
    >
      <form id="doctor-form" className="space-y-4 py-2" onSubmit={handleSubmit(onSubmit)}>
        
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

        <div>
          <label className="form-label">Spécialité <span className="text-danger ml-1">*</span></label>
          <select 
            className={`input ${errors.speciality ? 'input-error' : ''}`}
            {...register('speciality')}
          >
            <option value="" disabled>Sélectionner une spécialité</option>
            {MEDICAL_SPECIALITIES.map(spec => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>
          {errors.speciality && <p className="mt-1 text-xs text-danger">{errors.speciality.message}</p>}
        </div>

        <Input 
          label="Email professionnel" 
          type="email"
          {...register('email')} 
          error={errors.email?.message}
          required
        />

        <Input 
          label="Téléphone" 
          {...register('phone')} 
          error={errors.phone?.message}
          required
          placeholder="Ex: 0612345678"
        />

      </form>
    </Modal>
  )
}
