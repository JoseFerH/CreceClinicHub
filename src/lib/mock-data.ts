import type { Patient, Appointment, Expense, User } from './types';

export const mockUsers: User[] = [
  { id: 'user-1', name: 'Usuario Admin', email: 'admin@crece.com', role: 'admin' },
  { id: 'user-2', name: 'Dra. Sofia', email: 'doctora@crece.com', role: 'doctor' },
];

export const mockPatients: Patient[] = [
  {
    id: 'patient-1',
    name: 'Ana Pérez',
    phone: '555-1234',
    address: 'Calle Falsa 123, Ciudad',
    email: 'ana.perez@example.com',
    gender: 'Femenino',
    age: 28,
    sessions: { count: 5, dates: ['2023-10-01', '2023-10-08', '2023-10-15', '2023-10-22', '2023-10-29'] },
    payment: { pricePerSession: 600, advanceRequired: true, pending: 0, billingStatus: 'Completed' },
  },
  {
    id: 'patient-2',
    name: 'Juan García',
    phone: '555-5678',
    address: 'Avenida Siempre Viva 742',
    email: 'juan.garcia@example.com',
    gender: 'Masculino',
    age: 35,
    sessions: { count: 3, dates: ['2023-11-05', '2023-11-12', '2023-11-19'] },
    payment: { pricePerSession: 600, advanceRequired: false, pending: 600, billingStatus: 'Pending' },
  },
  {
    id: 'patient-3',
    name: 'Maria Rodriguez',
    phone: '555-8765',
    address: 'Plaza Mayor 1',
    email: 'maria.r@example.com',
    gender: 'Femenino',
    age: 42,
    sessions: { count: 10, dates: [] },
    payment: { pricePerSession: 700, advanceRequired: true, pending: 0, billingStatus: 'Completed' },
  },
  {
    id: 'patient-4',
    name: 'Carlos Martinez',
    phone: '555-4321',
    address: 'Calle Luna 45',
    email: 'carlos.m@example.com',
    gender: 'Masculino',
    age: 22,
    sessions: { count: 1, dates: ['2023-11-20'] },
    payment: { pricePerSession: 550, advanceRequired: false, pending: 1100, billingStatus: 'Pending' },
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: 'appt-1',
    patientId: 'patient-1',
    patientName: 'Ana Pérez',
    dateTime: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(),
    status: 'Sin Confirmar',
  },
  {
    id: 'appt-2',
    patientId: 'patient-2',
    patientName: 'Juan García',
    dateTime: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString(),
    status: 'Confirmada',
  },
  {
    id: 'appt-3',
    patientId: 'patient-4',
    patientName: 'Carlos Martinez',
    dateTime: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString(),
    status: 'Confirmada',
  },
   {
    id: 'appt-4',
    patientId: 'patient-3',
    patientName: 'Maria Rodriguez',
    dateTime: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
    status: 'Confirmada',
  },
];

export const mockExpenses: Expense[] = [
  { id: 'exp-1', date: '2023-11-01', concept: 'Material de oficina', amount: 960, category: 'Supplies' },
  { id: 'exp-2', date: '2023-11-05', concept: 'Pago de renta Noviembre', amount: 12000, category: 'Rent' },
  { id: 'exp-3', date: '2023-11-10', concept: 'Servicio de luz', amount: 640, category: 'Utilities' },
  { id: 'exp-4', date: '2023-11-15', concept: 'Publicidad en redes', amount: 2000, category: 'Marketing' },
];
