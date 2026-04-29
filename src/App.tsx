import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// Layout
import { MainLayout } from './components/layout/MainLayout'

// Pages
import { Dashboard } from './pages/Dashboard'
import { Patients } from './pages/Patients'
import { PatientDetail } from './pages/Patients/PatientDetail'
import { Doctors } from './pages/Doctors'
import { DoctorDetail } from './pages/Doctors/DoctorDetail'
import { Consultations } from './pages/Consultations'
import { ConsultationDetail } from './pages/Consultations/ConsultationDetail'
import { PlanificationCalendar } from './pages/Planification'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Dashboard */}
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Navigate to="/" replace />} />
          
          {/* Patients */}
          <Route path="patients" element={<Patients />} />
          <Route path="patients/:id" element={<PatientDetail />} />
          
          {/* Doctors */}
          <Route path="doctors" element={<Doctors />} />
          <Route path="doctors/:id" element={<DoctorDetail />} />
          
          {/* Consultations */}
          <Route path="consultations" element={<Consultations />} />
          <Route path="consultations/:id" element={<ConsultationDetail />} />
          
          {/* Planification */}
          <Route path="planification" element={<PlanificationCalendar />} />
          
          {/* Paramètres & Autres routes mockées */}
          <Route path="settings" element={
            <div className="page-inner">
              <h1 className="page-title">Paramètres</h1>
              <p className="page-subtitle text-muted-color">Module en cours de développement...</p>
            </div>
          } />
          
          {/* Catch all (404) -> Redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
