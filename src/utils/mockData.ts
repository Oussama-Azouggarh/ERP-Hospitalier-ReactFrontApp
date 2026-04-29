// ============================================================
// DONNÉES MOCK — ERP Hospitalier
// Utilisées quand VITE_USE_MOCK=true
// ============================================================

import type { Patient } from '../types/patient.types'
import type { Doctor } from '../types/doctor.types'
import type { Consultation } from '../types/consultation.types'
import type { Planification } from '../types/planification.types'
import {
  ConsultationStatus,
  PlanificationStatus,
  ResourceType,
  EventType,
} from '../constants'

// ── Patients ──────────────────────────────────────────────
export const mockPatients: Patient[] = [
  {
    id: 1,
    fileNumber: 'DOS-2024-001-ABC',
    firstName: 'Mohamed',
    lastName: 'Alami',
    gender: 'M',
    dateOfBirth: '1990-05-15',
    address: '12 Rue Hassan II, Casablanca',
    email: 'm.alami@email.com',
  },
  {
    id: 2,
    fileNumber: 'DOS-2024-002-DEF',
    firstName: 'Fatima',
    lastName: 'Benali',
    gender: 'F',
    dateOfBirth: '1985-08-22',
    address: '7 Avenue Mohammed V, Rabat',
    email: 'f.benali@email.com',
  },
  {
    id: 3,
    fileNumber: 'DOS-2024-003-GHI',
    firstName: 'Youssef',
    lastName: 'Chraibi',
    gender: 'M',
    dateOfBirth: '1978-03-10',
    address: '45 Rue Ibn Battouta, Fès',
    email: 'y.chraibi@email.com',
  },
  {
    id: 4,
    fileNumber: 'DOS-2024-004-JKL',
    firstName: 'Khadija',
    lastName: 'Doukkali',
    gender: 'F',
    dateOfBirth: '1995-11-30',
    address: '23 Bd Zerktouni, Marrakech',
    email: 'k.doukkali@email.com',
  },
  {
    id: 5,
    fileNumber: 'DOS-2024-005-MNO',
    firstName: 'Hamid',
    lastName: 'El Fassi',
    gender: 'M',
    dateOfBirth: '1965-07-18',
    address: '9 Rue des Orangers, Agadir',
    email: 'h.elfassi@email.com',
  },
  {
    id: 6,
    fileNumber: 'DOS-2024-006-PQR',
    firstName: 'Nadia',
    lastName: 'Fassi',
    gender: 'F',
    dateOfBirth: '2000-01-05',
    address: '3 Avenue Bir Anzarane, Tanger',
    email: 'n.fassi@email.com',
  },
]

// ── Médecins ──────────────────────────────────────────────
export const mockDoctors: Doctor[] = [
  {
    id: 1,
    firstName: 'Dr. Ahmed',
    lastName: 'Mansouri',
    email: 'a.mansouri@hopital.ma',
    phone: '0612345678',
    speciality: 'Cardiologie',
  },
  {
    id: 2,
    firstName: 'Dr. Fatima',
    lastName: 'Rachidi',
    email: 'f.rachidi@hopital.ma',
    phone: '0623456789',
    speciality: 'Neurologie',
  },
  {
    id: 3,
    firstName: 'Dr. Karim',
    lastName: 'Tazi',
    email: 'k.tazi@hopital.ma',
    phone: '0634567890',
    speciality: 'Orthopédie',
  },
  {
    id: 4,
    firstName: 'Dr. Layla',
    lastName: 'Berrada',
    email: 'l.berrada@hopital.ma',
    phone: '0645678901',
    speciality: 'Pédiatrie',
  },
  {
    id: 5,
    firstName: 'Dr. Omar',
    lastName: 'Benjelloun',
    email: 'o.benjelloun@hopital.ma',
    phone: '0656789012',
    speciality: 'Oncologie',
  },
]

// ── Consultations ──────────────────────────────────────────
export const mockConsultations: Consultation[] = [
  {
    id: 1,
    idPatient: 1,
    idDoctor: 1,
    dateHeure: '2024-03-15T09:00:00',
    status: ConsultationStatus.SCHEDULED,
    doctor: mockDoctors[0],
    patient: mockPatients[0],
  },
  {
    id: 2,
    idPatient: 2,
    idDoctor: 2,
    dateHeure: '2024-03-15T10:30:00',
    status: ConsultationStatus.COMPLETED,
    compteRendu: 'Patient présentant des maux de tête. Prescription d\'antalgiques recommandée. RDV dans 2 semaines.',
    doctor: mockDoctors[1],
    patient: mockPatients[1],
  },
  {
    id: 3,
    idPatient: 3,
    idDoctor: 3,
    dateHeure: '2024-03-14T14:00:00',
    status: ConsultationStatus.CANCELLED,
    doctor: mockDoctors[2],
    patient: mockPatients[2],
  },
  {
    id: 4,
    idPatient: 4,
    idDoctor: 1,
    dateHeure: '2024-03-16T08:30:00',
    status: ConsultationStatus.SCHEDULED,
    doctor: mockDoctors[0],
    patient: mockPatients[3],
  },
  {
    id: 5,
    idPatient: 5,
    idDoctor: 4,
    dateHeure: '2024-03-13T11:00:00',
    status: ConsultationStatus.COMPLETED,
    compteRendu: 'Bilan de santé général satisfaisant. Suivi annuel recommandé.',
    doctor: mockDoctors[3],
    patient: mockPatients[4],
  },
  {
    id: 6,
    idPatient: 6,
    idDoctor: 5,
    dateHeure: '2024-03-15T15:00:00',
    status: ConsultationStatus.SCHEDULED,
    doctor: mockDoctors[4],
    patient: mockPatients[5],
  },
  {
    id: 7,
    idPatient: 1,
    idDoctor: 2,
    dateHeure: '2024-03-17T09:30:00',
    status: ConsultationStatus.SCHEDULED,
    doctor: mockDoctors[1],
    patient: mockPatients[0],
  },
]

// ── Planifications ──────────────────────────────────────────
export const mockPlanifications: Planification[] = [
  {
    planificationId: 1,
    resourceId: 1,
    resourceType: ResourceType.DOCTOR,
    startTime: '2024-03-15T08:00:00',
    endTime: '2024-03-15T12:00:00',
    eventId: 1,
    eventType: EventType.CONSULTATION,
    status: PlanificationStatus.BOOKED,
  },
  {
    planificationId: 2,
    resourceId: 2,
    resourceType: ResourceType.DOCTOR,
    startTime: '2024-03-15T10:00:00',
    endTime: '2024-03-15T11:00:00',
    eventId: 2,
    eventType: EventType.CONSULTATION,
    status: PlanificationStatus.BOOKED,
  },
  {
    planificationId: 3,
    resourceId: 1,
    resourceType: ResourceType.BLOCK,
    startTime: '2024-03-16T08:00:00',
    endTime: '2024-03-16T10:00:00',
    eventType: EventType.OPERATION,
    status: PlanificationStatus.AVAILABLE,
  },
  {
    planificationId: 4,
    resourceId: 3,
    resourceType: ResourceType.DOCTOR,
    startTime: '2024-03-17T14:00:00',
    endTime: '2024-03-17T16:00:00',
    eventType: EventType.CONSULTATION,
    status: PlanificationStatus.AVAILABLE,
  },
  {
    planificationId: 5,
    resourceId: 2,
    resourceType: ResourceType.BLOCK,
    startTime: '2024-03-18T09:00:00',
    endTime: '2024-03-18T13:00:00',
    eventType: EventType.OPERATION,
    status: PlanificationStatus.CANCELED,
  },
]

// ── KPIs simulés pour le Dashboard ────────────────────────
export const mockKPIs = {
  totalPatients: mockPatients.length,
  totalDoctors: mockDoctors.length,
  todayConsultations: mockConsultations.filter(
    (c) => c.dateHeure.startsWith('2024-03-15')
  ).length,
  completionRate: Math.round(
    (mockConsultations.filter((c) => c.status === ConsultationStatus.COMPLETED).length /
      mockConsultations.length) *
      100
  ),
}

// ── Données graphique semaine ──────────────────────────────
export const mockWeeklyData = [
  { day: 'Lun', consultations: 5, completed: 3 },
  { day: 'Mar', consultations: 8, completed: 6 },
  { day: 'Mer', consultations: 6, completed: 5 },
  { day: 'Jeu', consultations: 9, completed: 7 },
  { day: 'Ven', consultations: 7, completed: 4 },
  { day: 'Sam', consultations: 3, completed: 3 },
  { day: 'Dim', consultations: 1, completed: 1 },
]
