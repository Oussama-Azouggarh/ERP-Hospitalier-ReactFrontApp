import React, { useEffect, useState } from 'react'
import { Plus, Search, Eye, Edit2, FileText } from 'lucide-react'
import { ColumnDef } from '@tanstack/react-table'
import { useNavigate } from 'react-router-dom'

import { usePatients } from '../../hooks/usePatients'
import { Patient } from '../../types/patient.types'
import { DataTable } from '../../components/shared/DataTable'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PatientForm } from './PatientForm'

export const Patients = () => {
  const { patients, fetchPatients, isLoading } = usePatients()
  const [searchTerm, setSearchTerm] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<Patient | undefined>(undefined)
  const navigate = useNavigate()

  useEffect(() => {
    fetchPatients()
  }, [fetchPatients])

  const filteredPatients = patients.filter(p => 
    p.lastName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.fileNumber.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleEdit = (patient: Patient) => {
    setSelectedPatient(patient)
    setIsFormOpen(true)
  }

  const handleCreate = () => {
    setSelectedPatient(undefined)
    setIsFormOpen(true)
  }

  const columns: ColumnDef<Patient>[] = [
    {
      accessorKey: 'fileNumber',
      header: 'N° Dossier',
      cell: ({ row }) => <span className="font-file-number">{row.original.fileNumber}</span>,
    },
    {
      accessorKey: 'lastName',
      header: 'Nom Complet',
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-300 flex items-center justify-center font-bold text-xs">
            {row.original.firstName[0]}{row.original.lastName[0]}
          </div>
          <div>
            <p className="font-semibold text-primary-color">{row.original.lastName} {row.original.firstName}</p>
            <p className="text-xs text-muted-color">{row.original.email}</p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: 'gender',
      header: 'Sexe',
      cell: ({ row }) => row.original.gender === 'M' ? 'Masculin' : 'Féminin',
    },
    {
      accessorKey: 'dateOfBirth',
      header: 'Date Naissance',
      cell: ({ row }) => new Date(row.original.dateOfBirth).toLocaleDateString('fr-FR'),
    },
    {
      id: 'actions',
      header: '',
      cell: ({ row }) => (
        <div className="flex items-center justify-end gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate(`/patients/${row.original.id}`)}
            title="Voir fiche"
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
        </div>
      ),
    }
  ]

  return (
    <div className="page-inner">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="page-title">Patients</h1>
          <p className="page-subtitle mb-0">Gestion des dossiers médicaux</p>
        </div>
        <Button onClick={handleCreate} leftIcon={<Plus size={18} />}>
          Nouveau Patient
        </Button>
      </div>

      <div className="card mb-6">
        <div className="max-w-md">
          <Input 
            placeholder="Rechercher par nom, prénom ou N° dossier..." 
            leftIcon={<Search size={18} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <DataTable 
        columns={columns} 
        data={filteredPatients} 
        isLoading={isLoading}
        emptyTitle="Aucun patient trouvé"
        emptyDesc={searchTerm ? "Aucun patient ne correspond à votre recherche." : "Commencez par ajouter un nouveau patient."}
      />

      <PatientForm 
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        initialData={selectedPatient}
      />
    </div>
  )
}
