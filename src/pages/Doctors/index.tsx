import React, { useEffect, useState } from 'react'
import { Plus, Search, Eye, Edit2, Trash2 } from 'lucide-react'
import { ColumnDef } from '@tanstack/react-table'
import { useNavigate } from 'react-router-dom'

import { useDoctors } from '../../hooks/useDoctors'
import { Doctor } from '../../types/doctor.types'
import { DataTable } from '../../components/shared/DataTable'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Input } from '../../components/ui/Input'
import { ConfirmDialog } from '../../components/shared/ConfirmDialog'
import { DoctorForm } from './DoctorForm'
import { MEDICAL_SPECIALITIES } from '../../constants'

export const Doctors = () => {
  const { doctors, fetchDoctors, deleteDoctor, isLoading } = useDoctors()
  const [searchTerm, setSearchTerm] = useState('')
  const [specialityFilter, setSpecialityFilter] = useState('')
  
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | undefined>(undefined)
  
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [doctorToDelete, setDoctorToDelete] = useState<Doctor | undefined>(undefined)
  const [isDeleting, setIsDeleting] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {
    fetchDoctors()
  }, [fetchDoctors])

  const filteredDoctors = doctors.filter(d => {
    const matchesSearch = d.lastName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          d.firstName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpec = specialityFilter ? d.speciality === specialityFilter : true
    return matchesSearch && matchesSpec
  })

  const handleEdit = (doctor: Doctor) => {
    setSelectedDoctor(doctor)
    setIsFormOpen(true)
  }

  const handleCreate = () => {
    setSelectedDoctor(undefined)
    setIsFormOpen(true)
  }

  const handleDeleteClick = (doctor: Doctor) => {
    setDoctorToDelete(doctor)
    setIsDeleteOpen(true)
  }

  const confirmDelete = async () => {
    if (doctorToDelete) {
      setIsDeleting(true)
      const success = await deleteDoctor(doctorToDelete.id)
      if (success) {
        setIsDeleteOpen(false)
      }
      setIsDeleting(false)
    }
  }

  const columns: ColumnDef<Doctor>[] = [
    {
      accessorKey: 'lastName',
      header: 'Médecin',
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-secondary-light/20 text-secondary-dark flex items-center justify-center font-bold text-xs ring-2 ring-white dark:ring-gray-900">
            {row.original.firstName[0]}{row.original.lastName[0]}
          </div>
          <div>
            <p className="font-semibold text-primary-color">Dr. {row.original.lastName} {row.original.firstName}</p>
            <p className="text-xs text-muted-color">{row.original.email}</p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: 'speciality',
      header: 'Spécialité',
      cell: ({ row }) => (
        <Badge variant="ghost">{row.original.speciality}</Badge>
      ),
    },
    {
      accessorKey: 'phone',
      header: 'Téléphone',
    },
    {
      id: 'actions',
      header: '',
      cell: ({ row }) => (
        <div className="flex items-center justify-end gap-1">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate(`/doctors/${row.original.id}`)}
            title="Voir profil"
          >
            <Eye size={16} />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => handleEdit(row.original)}
            className="text-secondary-color hover:text-secondary-dark"
            title="Modifier"
          >
            <Edit2 size={16} />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => handleDeleteClick(row.original)}
            className="text-danger hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
            title="Supprimer"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      ),
    }
  ]

  return (
    <div className="page-inner">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="page-title">Médecins</h1>
          <p className="page-subtitle mb-0">Gestion du personnel médical</p>
        </div>
        <Button onClick={handleCreate} leftIcon={<Plus size={18} />}>
          Nouveau Médecin
        </Button>
      </div>

      <div className="card mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <Input 
            placeholder="Rechercher par nom ou prénom..." 
            leftIcon={<Search size={18} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div>
          <select 
            className="input h-[42px]" 
            value={specialityFilter}
            onChange={(e) => setSpecialityFilter(e.target.value)}
          >
            <option value="">Toutes les spécialités</option>
            {MEDICAL_SPECIALITIES.map(spec => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>
        </div>
      </div>

      <DataTable 
        columns={columns} 
        data={filteredDoctors} 
        isLoading={isLoading}
        emptyTitle="Aucun médecin trouvé"
        emptyDesc={searchTerm || specialityFilter ? "Aucun médecin ne correspond à vos filtres." : "Commencez par ajouter un médecin."}
      />

      <DoctorForm 
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        initialData={selectedDoctor}
      />

      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={confirmDelete}
        title="Supprimer le médecin"
        message={<>Êtes-vous sûr de vouloir supprimer définitivement le <strong>Dr. {doctorToDelete?.lastName}</strong> de la base de données ? Cette action est irréversible.</>}
        confirmText="Supprimer"
        isDangerous={true}
        isLoading={isDeleting}
      />
    </div>
  )
}
