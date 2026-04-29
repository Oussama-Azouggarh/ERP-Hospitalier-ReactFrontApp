import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit2, Calendar, MapPin, Mail, Phone, FileText } from 'lucide-react'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

import { usePatients } from '../../hooks/usePatients'
import { useConsultations } from '../../hooks/useConsultations'
import { Patient } from '../../types/patient.types'
import { Button } from '../../components/ui/Button'
import { PageSpinner, Spinner } from '../../components/ui/Spinner'
import { StatusBadge } from '../../components/shared/StatusBadge'
import { PatientForm } from './PatientForm'

export const PatientDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getPatient } = usePatients()
  const { consultations, fetchConsultations, isLoading: loadingCons } = useConsultations()
  
  const [patient, setPatient] = useState<Patient | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      if (id) {
        const p = await getPatient(Number(id))
        setPatient(p)
        if (p) {
          // Charger l'historique des consultations du patient
          fetchConsultations({ IdPatient: p.id })
        }
      }
      setIsLoading(false)
    }
    loadData()
  }, [id, getPatient, fetchConsultations])

  // Callée après une mise à jour dans le formulaire
  const handleFormClose = async () => {
    setIsFormOpen(false)
    if (id) {
      const p = await getPatient(Number(id))
      setPatient(p)
    }
  }

  if (isLoading) return <PageSpinner />
  if (!patient) return (
    <div className="page-inner text-center py-20">
      <h2 className="text-2xl font-bold mb-4">Patient non trouvé</h2>
      <Button onClick={() => navigate('/patients')}>Retour à la liste</Button>
    </div>
  )

  return (
    <div className="page-inner">
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/patients')}
          aria-label="Retour à la liste des patients"
          className="border border-theme"
        >
          <ArrowLeft size={18} />
        </Button>
        <div>
          <h1 className="page-title text-xl">Dossier Patient</h1>
          <span className="font-file-number mt-1">{patient.fileNumber}</span>
        </div>
        <div className="ml-auto">
          <Button onClick={() => setIsFormOpen(true)} leftIcon={<Edit2 size={16} />} variant="secondary">
            Modifier
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne d'infos */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card text-center pb-8 border-t-4 border-t-primary-500">
            <div className="w-24 h-24 mx-auto bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-300 rounded-full flex items-center justify-center text-3xl font-bold mb-4 shadow-inner">
              {patient.firstName[0]}{patient.lastName[0]}
            </div>
            <h2 className="text-xl font-bold">{patient.firstName} {patient.lastName}</h2>
            <p className="text-muted-color text-sm mt-1">{patient.gender === 'M' ? 'Homme' : 'Femme'}</p>
            
            <div className="mt-6 flex flex-col gap-3 text-left bg-gray-50 dark:bg-gray-800/20 p-4 rounded-xl">
              <div className="flex items-center gap-3 text-sm">
                <Calendar size={16} className="text-secondary-color" />
                <span>{format(new Date(patient.dateOfBirth), 'dd MMMM yyyy', { locale: fr })}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-secondary-color" />
                <span>{patient.email || 'Non renseigné'}</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-secondary-color flex-shrink-0 mt-0.5" />
                <span>{patient.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Colonne historique médical */}
        <div className="lg:col-span-2">
          <div className="card h-full">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              Historique des Consultations
              <span className="badge bg-primary-100 text-primary-700">{consultations.length}</span>
            </h3>

            {loadingCons ? (
              <div className="py-8 text-center"><Spinner className="mx-auto" /></div>
            ) : consultations.length > 0 ? (
              <div className="space-y-4 relative pl-6 before:absolute before:left-4 before:top-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                {consultations.map((cons, index) => (
                  <div key={cons.id} className="relative flex items-start gap-4">
                    
                    {/* Icone timeline */}
                    <div className="absolute -left-3.5 flex items-center justify-center w-7 h-7 rounded-full border-2 border-surface bg-primary-100 dark:bg-primary-900 text-primary-500 shadow shrink-0 z-10 mt-0.5">
                      <FileText size={14} />
                    </div>

                    {/* Contenu */}
                    <div className="flex-1 card !p-4 hover:border-primary-300">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold text-secondary-color">
                          {format(new Date(cons.dateHeure), 'dd MMM yyyy - HH:mm', { locale: fr })}
                        </span>
                        <StatusBadge status={cons.status} />
                      </div>
                      <p className="text-sm font-semibold mb-2">Dr. {cons.doctor?.lastName}</p>
                      
                      {cons.compteRendu ? (
                        <p className="text-xs text-muted-color line-clamp-3 bg-gray-50 dark:bg-gray-800/30 p-2 rounded-lg border border-theme">
                          {cons.compteRendu}
                        </p>
                      ) : (
                        <p className="text-xs italic text-muted-color opacity-70">
                          Aucun compte rendu disponible.
                        </p>
                      )}
                      
                      <Button variant="ghost" size="sm" className="mt-3 w-full text-xs" onClick={() => navigate(`/consultations/${cons.id}`)}>
                        Voir détails
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 bg-gray-50 dark:bg-gray-800/10 rounded-xl border border-dashed border-theme">
                <FileText size={40} className="mx-auto text-muted-color/50 mb-3" />
                <p className="text-muted-color text-sm">Aucune consultation dans l'historique de ce patient.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <PatientForm 
        isOpen={isFormOpen}
        onClose={handleFormClose}
        initialData={patient}
      />
    </div>
  )
}
