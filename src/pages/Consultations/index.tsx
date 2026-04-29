import React, { useEffect, useState } from 'react'
import { Plus, Search, Eye, Filter } from 'lucide-react'
import { ColumnDef } from '@tanstack/react-table'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

import { useConsultations } from '../../hooks/useConsultations'
import { Consultation } from '../../types/consultation.types'
import { DataTable } from '../../components/shared/DataTable'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { StatusBadge } from '../../components/shared/StatusBadge'
import { ConsultationForm } from './ConsultationForm'

export const Consultations = () => {
  const { consultations, fetchConsultations, isLoading } = useConsultations()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  
  const navigate = useNavigate()

  useEffect(() => {
    fetchConsultations()
  }, [fetchConsultations])

  const filteredConsultations = consultations.filter(c => {
    const patientName = `${c.patient?.firstName} ${c.patient?.lastName}`.toLowerCase()
    const doctorName = `${c.doctor?.firstName} ${c.doctor?.lastName}`.toLowerCase()
    
    const matchesSearch = patientName.includes(searchTerm.toLowerCase()) || doctorName.includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter ? c.status === statusFilter : true
    
    return matchesSearch && matchesStatus
  })

  const columns: ColumnDef<Consultation>[] = [
    {
      accessorKey: 'dateHeure',
      header: 'Date & Heure',
      cell: ({ row }) => (
        <span className="font-medium text-primary-color">
          {format(new Date(row.original.dateHeure), 'dd MMM yyyy à HH:mm', { locale: fr })}
        </span>
      ),
    },
    {
      accessorKey: 'patient',
      header: 'Patient',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-[10px] font-bold">
            {row.original.patient?.firstName?.[0]}{row.original.patient?.lastName?.[0]}
          </div>
          <span>{row.original.patient?.firstName} {row.original.patient?.lastName}</span>
        </div>
      ),
    },
    {
      accessorKey: 'doctor',
      header: 'Médecin',
      cell: ({ row }) => <span>Dr. {row.original.doctor?.lastName}</span>,
    },
    {
      accessorKey: 'status',
      header: 'Statut',
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    {
      id: 'actions',
      header: '',
      cell: ({ row }) => (
        <div className="flex justify-end">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate(`/consultations/${row.original.id}`)}
            title="Détails de la consultation"
          >
            <Eye size={16} />
          </Button>
        </div>
      ),
    }
  ]

  return (
    <div className="page-inner">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="page-title">Consultations</h1>
          <p className="page-subtitle mb-0">Historique et agenda des consultations</p>
        </div>
        <Button onClick={() => setIsFormOpen(true)} leftIcon={<Plus size={18} />}>
          Planifier
        </Button>
      </div>

      <div className="card mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <Input 
            placeholder="Rechercher un patient ou un médecin..." 
            leftIcon={<Search size={18} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-color">
            <Filter size={18} />
          </div>
          <select 
            className="input pl-10 h-[42px]" 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Tous les statuts</option>
            <option value="SCHEDULED">Planifiée</option>
            <option value="COMPLETED">Complétée</option>
            <option value="CANCELLED">Annulée</option>
          </select>
        </div>
      </div>

      <DataTable 
        columns={columns} 
        data={filteredConsultations} 
        isLoading={isLoading}
        emptyTitle="Aucune consultation trouvée"
        emptyDesc={searchTerm || statusFilter ? "Aucune consultation ne correspond à vos filtres." : "Planifiez une nouvelle consultation."}
      />

      <ConsultationForm 
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />
    </div>
  )
}
