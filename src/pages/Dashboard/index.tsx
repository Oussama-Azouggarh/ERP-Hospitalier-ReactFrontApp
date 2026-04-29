import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  Stethoscope, 
  CalendarCheck, 
  Activity, 
  AlertCircle 
} from 'lucide-react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

import { usePatients } from '../../hooks/usePatients'
import { useDoctors } from '../../hooks/useDoctors'
import { useConsultations } from '../../hooks/useConsultations'
import { StatusBadge } from '../../components/shared/StatusBadge'
import { PageSpinner } from '../../components/ui/Spinner'
import { mockKPIs, mockWeeklyData } from '../../utils/mockData'
import { USE_MOCK } from '../../constants'

export const Dashboard = () => {
  const { patients, fetchPatients, isLoading: loadingPatients } = usePatients()
  const { doctors, fetchDoctors, isLoading: loadingDoctors } = useDoctors()
  const { consultations, fetchConsultations, isLoading: loadingConsultations } = useConsultations()

  // Dans un vrai dashboard, le backend renverrait ces stats directement via un endpoint /api/dashboard.
  // Pour l'instant, on dérive depuis les données mockées ou depuis les tableaux chargés.
  const [kpi, setKpi] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    todayConsultations: 0,
    completionRate: 0,
  })

  useEffect(() => {
    fetchPatients()
    fetchDoctors()
    fetchConsultations()
  }, [fetchPatients, fetchDoctors, fetchConsultations])

  useEffect(() => {
    if (USE_MOCK) {
      setKpi(mockKPIs)
    } else {
      // Calcul simpliste basé sur la liste chargée (non optimisé pour prod, l'API devrait le faire)
      const today = new Date().toISOString().split('T')[0]
      const todayCons = consultations.filter(c => c.dateHeure.startsWith(today))
      const completedCons = consultations.filter(c => c.status === 'COMPLETED')
      
      setKpi({
        totalPatients: patients.length,
        totalDoctors: doctors.length,
        todayConsultations: todayCons.length,
        completionRate: consultations.length ? Math.round((completedCons.length / consultations.length) * 100) : 0,
      })
    }
  }, [patients, doctors, consultations])

  const isLoading = loadingPatients || loadingDoctors || loadingConsultations

  if (isLoading && !consultations.length) {
    return <PageSpinner />
  }

  const upcomingConsultations = consultations
    .filter(c => c.status === 'SCHEDULED' && new Date(c.dateHeure) >= new Date())
    .sort((a, b) => new Date(a.dateHeure).getTime() - new Date(b.dateHeure).getTime())
    .slice(0, 5)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="page-inner">
      <h1 className="page-title">Tableau de bord</h1>
      <p className="page-subtitle">Aperçu général de l'activité de l'hôpital</p>

      {/* KPI Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="kpi-card relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-primary-100 dark:bg-primary-900 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="kpi-label">Total Patients</p>
              <h3 className="kpi-value">{kpi.totalPatients}</h3>
              <p className="kpi-change text-success mt-2 flex items-center gap-1">
                +12% <span className="text-muted-color">ce mois</span>
              </p>
            </div>
            <div className="kpi-icon bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-300">
              <Users size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="kpi-card relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-secondary-light/20 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="kpi-label">Médecins Actifs</p>
              <h3 className="kpi-value">{kpi.totalDoctors}</h3>
              <p className="kpi-change text-primary-500 mt-2 flex items-center gap-1">
                3 <span className="text-muted-color">en congé</span>
              </p>
            </div>
            <div className="kpi-icon bg-secondary-light/20 text-secondary-dark dark:bg-secondary-dark/30 dark:text-secondary-light">
              <Stethoscope size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="kpi-card relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-100 dark:bg-blue-900/30 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="kpi-label">Consultations du jour</p>
              <h3 className="kpi-value">{kpi.todayConsultations}</h3>
              <p className="kpi-change text-warning mt-2 flex items-center gap-1">
                2 <span className="text-muted-color">en attente</span>
              </p>
            </div>
            <div className="kpi-icon bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400">
              <CalendarCheck size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="kpi-card relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="kpi-label">Taux de Complétion</p>
              <h3 className="kpi-value">{kpi.completionRate}%</h3>
              <p className="kpi-change text-success mt-2 flex items-center gap-1">
                +4% <span className="text-muted-color">vs hier</span>
              </p>
            </div>
            <div className="kpi-icon bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
              <Activity size={24} />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart Section */}
        <motion.div 
          className="lg:col-span-2 card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Activité de la semaine</h2>
            <select className="input text-sm h-auto py-1 px-3">
              <option>Cette semaine</option>
              <option>Semaine dernière</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockWeeklyData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }} 
                  dy={10} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }} 
                />
                <RechartsTooltip 
                  cursor={{ fill: 'var(--color-bg)' }}
                  contentStyle={{ 
                    backgroundColor: 'var(--color-surface)', 
                    borderColor: 'var(--color-border)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    color: 'var(--color-text-primary)'
                  }}
                />
                <Bar dataKey="consultations" name="Total" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} barSize={12} />
                <Bar dataKey="completed" name="Complétées" fill="var(--color-accent)" radius={[4, 4, 0, 0]} barSize={12} />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: '12px', color: 'var(--color-text-muted)' }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Prochaines consultations */}
        <motion.div 
          className="card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Consultations à venir</h2>
          </div>
          
          <div className="space-y-4">
            {upcomingConsultations.length > 0 ? (
              upcomingConsultations.map((cons) => (
                <div key={cons.id} className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors border border-transparent hover:border-theme">
                  <div className="flex flex-col items-center justify-center bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-300 w-12 h-12 rounded-lg font-bold text-sm flex-shrink-0">
                    <span>{format(new Date(cons.dateHeure), 'HH:mm')}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">
                      {cons.patient?.firstName} {cons.patient?.lastName}
                    </p>
                    <p className="text-xs text-muted-color truncate mt-0.5">
                      Dr. {cons.doctor?.lastName} • {cons.doctor?.speciality}
                    </p>
                  </div>
                  <div>
                    <StatusBadge status={cons.status} />
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <CalendarCheck size={32} className="text-muted-color/50 mb-3" />
                <p className="text-sm text-secondary-color">Aucune consultation prévue pour aujourd'hui.</p>
              </div>
            )}
          </div>
          
          {upcomingConsultations.length > 0 && (
            <button className="w-full mt-4 py-2 text-sm font-semibold text-primary-500 hover:text-primary-700 transition-colors border-t border-theme pt-4">
              Voir tout l'agenda
            </button>
          )}
        </motion.div>

      </div>
    </div>
  )
}
