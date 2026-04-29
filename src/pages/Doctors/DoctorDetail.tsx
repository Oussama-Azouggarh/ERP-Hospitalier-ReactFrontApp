import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit2, Mail, Phone, Calendar as CalendarIcon, Clock } from 'lucide-react'
import { format, startOfWeek, addDays } from 'date-fns'
import { fr } from 'date-fns/locale'

import { useDoctors } from '../../hooks/useDoctors'
import { usePlanification } from '../../hooks/usePlanification'
import { Doctor } from '../../types/doctor.types'
import { Button } from '../../components/ui/Button'
import { PageSpinner, Spinner } from '../../components/ui/Spinner'
import { StatusBadge } from '../../components/shared/StatusBadge'
import { DoctorForm } from './DoctorForm'

export const DoctorDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getDoctor } = useDoctors()
  const { planifications, fetchDoctorPlanifications, isLoading: loadingPlans } = usePlanification()
  
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)

  // Données de calendrier simplifiées pour la vue médecin
  const today = new Date()
  const startOfCurrentWeek = startOfWeek(today, { weekStartsOn: 1 })
  const weekDays = [...Array(5)].map((_, i) => addDays(startOfCurrentWeek, i))

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      if (id) {
        const d = await getDoctor(Number(id))
        setDoctor(d)
        if (d) {
          fetchDoctorPlanifications(d.id)
        }
      }
      setIsLoading(false)
    }
    loadData()
  }, [id, getDoctor, fetchDoctorPlanifications])

  const handleFormClose = async () => {
    setIsFormOpen(false)
    if (id) {
      const d = await getDoctor(Number(id))
      setDoctor(d)
    }
  }

  if (isLoading) return <PageSpinner />
  if (!doctor) return (
    <div className="page-inner text-center py-20">
      <h2 className="text-2xl font-bold mb-4">Médecin non trouvé</h2>
      <Button onClick={() => navigate('/doctors')}>Retour à la liste</Button>
    </div>
  )

  return (
    <div className="page-inner">
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/doctors')}
          aria-label="Retour à la liste des médecins"
          className="border border-theme"
        >
          <ArrowLeft size={18} />
        </Button>
        <div>
          <h1 className="page-title text-xl">Profil du Médecin</h1>
          <span className="text-sm text-muted-color mt-1">Dr. {doctor.lastName}</span>
        </div>
        <div className="ml-auto">
          <Button onClick={() => setIsFormOpen(true)} leftIcon={<Edit2 size={16} />} variant="secondary">
            Modifier Profil
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Colonne d'infos */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card text-center pb-8 border-t-4 border-t-secondary">
            <div className="w-24 h-24 mx-auto bg-secondary-light/20 text-secondary-dark rounded-full flex items-center justify-center text-3xl font-bold mb-4 shadow-inner">
              {doctor.firstName[0]}{doctor.lastName[0]}
            </div>
            <h2 className="text-xl font-bold">Dr. {doctor.firstName} {doctor.lastName}</h2>
            <span className="inline-block mt-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-full text-sm font-medium border border-theme">
              {doctor.speciality}
            </span>
            
            <div className="mt-8 flex flex-col gap-3 text-left">
              <div className="flex items-center gap-3 text-sm p-3 rounded-xl bg-gray-50 dark:bg-gray-800/10 border border-theme">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-xs text-muted-color">Email Professionnel</p>
                  <p className="font-semibold text-primary-color mt-0.5">{doctor.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm p-3 rounded-xl bg-gray-50 dark:bg-gray-800/10 border border-theme">
                <div className="w-8 h-8 rounded-lg bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 flex items-center justify-center">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-xs text-muted-color">Téléphone</p>
                  <p className="font-semibold text-primary-color mt-0.5">{doctor.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Colonne Planning de la semaine (Aperçu) */}
        <div className="lg:col-span-2">
          <div className="card h-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <CalendarIcon size={20} className="text-primary-500" />
                Aperçu du Planning
              </h3>
              <Button variant="ghost" size="sm" onClick={() => navigate('/planification')} rightIcon={<ArrowLeft size={16} className="rotate-180" />}>
                Ouvrir Calendrier Complet
              </Button>
            </div>

            {loadingPlans ? (
              <div className="py-8 text-center"><Spinner className="mx-auto" /></div>
            ) : (
              <div className="space-y-4">
                {weekDays.map((day, idx) => {
                  const dayStr = format(day, 'yyyy-MM-dd')
                  const dayPlans = planifications.filter(p => p.startTime.startsWith(dayStr))
                    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())

                  return (
                    <div key={idx} className="flex flex-col md:flex-row gap-4 border-b border-theme pb-4 last:border-0 last:pb-0">
                      <div className="w-24 shrink-0 pt-1 text-center md:text-left">
                        <p className="text-xs font-bold text-muted-color uppercase mb-1">{format(day, 'EEEE', { locale: fr })}</p>
                        <p className="text-lg font-bold text-primary-color">{format(day, 'dd')}</p>
                      </div>
                      
                      <div className="flex-1 space-y-2">
                        {dayPlans.length > 0 ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {dayPlans.map(plan => (
                              <div key={plan.planificationId} className="flex items-center gap-3 p-2.5 rounded-lg border border-theme bg-surface hover:border-secondary transition-colors">
                                <div className="text-xs font-semibold text-secondary-color flex items-center gap-1">
                                  <Clock size={12} />
                                  {format(new Date(plan.startTime), 'HH:mm')}
                                </div>
                                <div className="h-4 w-px bg-theme mx-1"></div>
                                <div className="flex-1 text-sm font-medium">
                                  {plan.eventType === 'CONSULTATION' ? 'Consultation' : 'Opération'}
                                </div>
                                <div>
                                  <StatusBadge status={plan.status} />
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex items-center justify-center p-3 rounded-lg border border-dashed border-theme bg-gray-50/50 dark:bg-gray-800/10 text-muted-color text-sm">
                            Aucun créneau ce jour
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <DoctorForm 
        isOpen={isFormOpen}
        onClose={handleFormClose}
        initialData={doctor}
      />
    </div>
  )
}
