import React, { useEffect, useState } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import frLocale from '@fullcalendar/core/locales/fr'
import { Plus } from 'lucide-react'

import { usePlanification } from '../../hooks/usePlanification'
import { useDoctors } from '../../hooks/useDoctors'
import { Planification, PlanificationStatus } from '../../types/planification.types'
import { Button } from '../../components/ui/Button'
import { PageSpinner, Spinner } from '../../components/ui/Spinner'
import { PlanificationModal } from './PlanificationModal'

export const PlanificationCalendar = () => {
  const { planifications, fetchDoctorPlanifications, isLoading: loadingPlans } = usePlanification()
  const { doctors, fetchDoctors, isLoading: loadingDoctors } = useDoctors()
  
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | ''>('')
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<Planification | undefined>(undefined)
  const [selectedDates, setSelectedDates] = useState<{start: string, end: string} | null>(null)

  useEffect(() => {
    fetchDoctors()
  }, [fetchDoctors])

  useEffect(() => {
    // Par défaut, sélectionner le 1er médecin dispo
    if (doctors.length > 0 && selectedDoctorId === '') {
      setSelectedDoctorId(doctors[0].id)
    }
  }, [doctors, selectedDoctorId])

  useEffect(() => {
    if (selectedDoctorId) {
      fetchDoctorPlanifications(Number(selectedDoctorId))
    }
  }, [selectedDoctorId, fetchDoctorPlanifications])

  // Conversion en événements FullCalendar
  const events = planifications.map(p => {
    let color = 'var(--color-primary-500)'
    let title = p.eventType === 'CONSULTATION' ? 'Consultation' : 'Bloc Opératoire'
    
    if (p.status === 'AVAILABLE') {
      color = 'var(--color-success)'
      title = 'Dispo : ' + title
    } else if (p.status === 'BOOKED') {
      color = 'var(--color-secondary)'
      title = 'Réservé : ' + title
    } else if (p.status === 'CANCELED') {
      color = 'var(--color-danger)'
      title = 'Annulé : ' + title
    }

    return {
      id: p.planificationId.toString(),
      title: title,
      start: p.startTime,
      end: p.endTime,
      backgroundColor: color,
      borderColor: color,
      extendedProps: p
    }
  })

  const handleEventClick = (clickInfo: any) => {
    setSelectedEvent(clickInfo.event.extendedProps as Planification)
    setSelectedDates(null)
    setIsModalOpen(true)
  }

  const handleDateSelect = (selectInfo: any) => {
    if (!selectedDoctorId) return
    setSelectedEvent(undefined)
    setSelectedDates({
      start: selectInfo.startStr,
      end: selectInfo.endStr
    })
    setIsModalOpen(true)
  }

  const handleCreateNew = () => {
    setSelectedEvent(undefined)
    setSelectedDates(null)
    setIsModalOpen(true)
  }

  if (loadingDoctors && doctors.length === 0) return <PageSpinner />

  return (
    <div className="page-inner h-[calc(100vh-64px)] overflow-hidden flex flex-col !pb-0">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-4 shrink-0">
        <div>
          <h1 className="page-title text-xl mb-1">Agenda & Planification</h1>
          <p className="page-subtitle mb-0">Vue globale des plannings (Médecins & Blocs)</p>
        </div>
        
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-full sm:w-64">
            <select 
              className="input h-[42px] bg-surface"
              value={selectedDoctorId}
              onChange={(e) => setSelectedDoctorId(e.target.value ? Number(e.target.value) : '')}
            >
              <option value="" disabled>Sélectionner un médecin</option>
              {doctors.map(d => (
                <option key={d.id} value={d.id}>Dr. {d.lastName} {d.firstName} - {d.speciality}</option>
              ))}
            </select>
          </div>
          <Button onClick={handleCreateNew} leftIcon={<Plus size={18} />} disabled={!selectedDoctorId}>
            Créneau
          </Button>
        </div>
      </div>

      <div className="card flex-1 overflow-auto relative">
        {loadingPlans && (
          <div className="absolute inset-0 z-10 bg-surface/50 backdrop-blur-sm flex items-center justify-center">
            <Spinner size="lg" />
          </div>
        )}
        
        {/* Container FullCalendar avec des styles surchargés via CSS global (.fc) */}
        <div className="h-full min-h-[600px] fc-wrapper">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: 'dayGridMonth,timeGridWeek,timeGridDay'
            }}
            initialView="timeGridWeek"
            locales={[frLocale]}
            locale="fr"
            allDaySlot={false}
            slotMinTime="07:00:00"
            slotMaxTime="20:00:00"
            events={events}
            selectable={!!selectedDoctorId}
            selectMirror={true}
            dayMaxEvents={true}
            weekends={true}
            eventClick={handleEventClick}
            select={handleDateSelect}
            height="100%"
            expandRows={true}
          />
        </div>
      </div>

      {isModalOpen && (
        <PlanificationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          event={selectedEvent}
          prefillDates={selectedDates}
          doctorId={Number(selectedDoctorId) || undefined}
        />
      )}
    </div>
  )
}

export default PlanificationCalendar
