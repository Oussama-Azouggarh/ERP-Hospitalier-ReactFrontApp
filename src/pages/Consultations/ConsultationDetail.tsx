import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle, XCircle, Clock, FileText, User, Stethoscope, ShieldPlus, Plus } from 'lucide-react'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

import { useConsultations } from '../../hooks/useConsultations'
import { Consultation } from '../../types/consultation.types'
import { Button } from '../../components/ui/Button'
import { PageSpinner } from '../../components/ui/Spinner'
import { StatusBadge } from '../../components/shared/StatusBadge'
import { ConfirmDialog } from '../../components/shared/ConfirmDialog'

export const ConsultationDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getConsultation, cancelConsultation, completeConsultation, addReport } = useConsultations()
  
  const [consultation, setConsultation] = useState<Consultation | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Modals pour actions
  const [isCancelOpen, setIsCancelOpen] = useState(false)
  const [isCompleteOpen, setIsCompleteOpen] = useState(false)
  
  // Compte rendu form
  const [isEditingReport, setIsEditingReport] = useState(false)
  const [reportValue, setReportValue] = useState('')

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      if (id) {
        const c = await getConsultation(Number(id))
        setConsultation(c)
        if (c?.compteRendu) setReportValue(c.compteRendu)
      }
      setIsLoading(false)
    }
    loadData()
  }, [id, getConsultation])

  const handleCancel = async () => {
    if (id) {
      await cancelConsultation(Number(id))
      // Refresh
      const c = await getConsultation(Number(id))
      setConsultation(c)
      setIsCancelOpen(false)
    }
  }

  const handleComplete = async () => {
    if (id) {
      await completeConsultation(Number(id))
      const c = await getConsultation(Number(id))
      setConsultation(c)
      setIsCompleteOpen(false)
    }
  }

  const handleSaveReport = async () => {
    if (id && reportValue.trim()) {
      await addReport(Number(id), reportValue)
      const c = await getConsultation(Number(id))
      setConsultation(c)
      setIsEditingReport(false)
    }
  }

  if (isLoading) return <PageSpinner />
  if (!consultation) return (
    <div className="page-inner text-center py-20">
      <h2 className="text-2xl font-bold mb-4">Consultation non trouvée</h2>
      <Button onClick={() => navigate('/consultations')}>Retour à la liste</Button>
    </div>
  )

  const isScheduled = consultation.status === 'SCHEDULED'

  return (
    <div className="page-inner">
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/consultations')}
          aria-label="Retour à la liste des consultations"
          className="border border-theme"
        >
          <ArrowLeft size={18} />
        </Button>
        <div>
          <h1 className="page-title text-xl">Détails Consultation</h1>
          <span className="text-sm text-muted-color mt-1">Réf. #{consultation.id}</span>
        </div>
        <div className="ml-auto flex gap-2">
          {isScheduled && (
            <>
              <Button 
                variant="danger" 
                onClick={() => setIsCancelOpen(true)} 
                leftIcon={<XCircle size={16} />}
              >
                Annuler
              </Button>
              <Button 
                variant="success" 
                onClick={() => setIsCompleteOpen(true)} 
                leftIcon={<CheckCircle size={16} />}
              >
                Clôturer
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="card">
            <h3 className="font-bold flex items-center gap-2 mb-4 text-primary-color border-b border-theme pb-2">
              <Clock size={16} /> Résumé
            </h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-color">Date & Heure</p>
                <p className="font-semibold text-sm">
                  {format(new Date(consultation.dateHeure), "eeee dd MMMM yyyy 'à' HH:mm", { locale: fr })}
                </p>
              </div>
              
              <div>
                <p className="text-xs text-muted-color">Statut</p>
                <div className="mt-1">
                  <StatusBadge status={consultation.status} />
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-color">Motif</p>
                <p className="text-sm border border-theme bg-gray-50 dark:bg-gray-800/30 p-2 rounded-lg mt-1">
                  {consultation.motif}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-color">Couverture</p>
                <div className="mt-1 flex items-center gap-1.5 text-sm font-medium">
                  <ShieldPlus size={16} className={consultation.statutCouverture === 'ASSURE' ? 'text-green-500' : 'text-danger'} />
                  {consultation.statutCouverture === 'ASSURE' ? 'Assuré(e)' : 'Non Assuré(e)'}
                </div>
              </div>
            </div>
          </div>

          <div className="card space-y-4">
            <h3 className="font-bold border-b border-theme pb-2 flex items-center gap-2">
              <User size={16} className="text-primary-500" /> Patient
            </h3>
            <div>
              <p className="font-semibold">{consultation.patient?.firstName} {consultation.patient?.lastName}</p>
              <Button variant="ghost" size="sm" className="mt-2 -ml-3 text-xs" onClick={() => navigate(`/patients/${consultation.idPatient}`)}>
                Voir le dossier
              </Button>
            </div>
          </div>

          <div className="card space-y-4">
            <h3 className="font-bold border-b border-theme pb-2 flex items-center gap-2">
              <Stethoscope size={16} className="text-secondary" /> Médecin
            </h3>
            <div>
              <p className="font-semibold">Dr. {consultation.doctor?.lastName} {consultation.doctor?.firstName}</p>
              <p className="text-sm text-muted-color">{consultation.doctor?.speciality}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="card h-full min-h-[400px] flex flex-col">
            <div className="flex justify-between items-center border-b border-theme pb-4 mb-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <FileText size={20} className="text-primary-500" />
                Compte Rendu
              </h3>
              {!isScheduled && !isEditingReport && (
                <Button variant="ghost" size="sm" onClick={() => setIsEditingReport(true)}>
                  Modifier
                </Button>
              )}
            </div>

            <div className="flex-1 flex flex-col">
              {isScheduled ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-muted-color">
                  <FileText size={48} className="opacity-20 mb-4" />
                  <p>La consultation n'est pas encore terminée.</p>
                  <p className="text-sm">Vous pourrez rédiger le compte rendu une fois clôturée.</p>
                </div>
              ) : isEditingReport ? (
                <div className="flex-1 flex flex-col">
                  <textarea 
                    className="input flex-1 p-4 resize-none min-h-[300px]"
                    placeholder="Rédigez le compte rendu médical ici..."
                    value={reportValue}
                    onChange={(e) => setReportValue(e.target.value)}
                  />
                  <div className="flex justify-end gap-2 mt-4">
                    <Button variant="ghost" onClick={() => {
                      setIsEditingReport(false)
                      setReportValue(consultation.compteRendu || '')
                    }}>Annuler</Button>
                    <Button onClick={handleSaveReport}>Enregistrer</Button>
                  </div>
                </div>
              ) : (
                <div className="flex-1">
                  {consultation.compteRendu ? (
                    <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed p-4 bg-gray-50 dark:bg-gray-800/10 rounded-xl border border-theme">
                      {consultation.compteRendu.split('\n').map((line, i) => (
                        <p key={i} className="mb-2 last:mb-0">{line}</p>
                      ))}
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center h-full min-h-[200px] bg-gray-50/50 dark:bg-gray-800/5 rounded-xl border border-dashed border-theme">
                      <p className="text-muted-color mb-4">Aucun compte rendu n'a été rédigé.</p>
                      <Button onClick={() => setIsEditingReport(true)} leftIcon={<Plus size={16} />}>
                        Ajouter un compte rendu
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={isCancelOpen}
        onClose={() => setIsCancelOpen(false)}
        onConfirm={handleCancel}
        title="Annuler la consultation"
        message="Êtes-vous sûr de vouloir annuler cette consultation ? Le statut passera à Annulé et le créneau sera libéré."
        confirmText="Confirmer l'annulation"
        isDangerous={true}
      />

      <ConfirmDialog
        isOpen={isCompleteOpen}
        onClose={() => setIsCompleteOpen(false)}
        onConfirm={handleComplete}
        title="Clôturer la consultation"
        message="Confirmez-vous que la consultation a bien eu lieu ? Vous pourrez ensuite rédiger le compte rendu médical."
        confirmText="Clôturer"
      />
    </div>
  )
}
