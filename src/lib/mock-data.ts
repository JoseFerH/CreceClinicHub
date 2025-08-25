import type { Patient, Appointment, Expense, User, Session } from './types';

export const mockUsers: User[] = [
  { id: 'user-1', name: 'Usuario Admin', email: 'admin@crece.com', role: 'admin' },
  { id: 'user-2', name: 'Dra. Sofia', email: 'doctora@crece.com', role: 'doctor' },
];

const sessionsPatient1: Session[] = [
  { id: 's1-1', date: '2023-10-01', modality: 'Presencial', type: 'Precio completo', price: 600, paid: 600, paymentStatus: 'Pagado', attended: 'Sí', notes: 'Primera sesión, buena conexión.' },
  { id: 's1-2', date: '2023-10-08', modality: 'Presencial', type: 'Precio completo', price: 600, paid: 600, paymentStatus: 'Pagado', attended: 'Sí', notes: 'Se exploraron temas de ansiedad.' },
  { id: 's1-3', date: '2023-10-15', modality: 'Virtual', type: 'Precio completo', price: 600, paid: 600, paymentStatus: 'Pagado', attended: 'Sí', notes: 'Paciente reporta mejoría en el sueño.' },
];

const sessionsPatient2: Session[] = [
  { id: 's2-1', date: '2023-11-05', modality: 'Virtual', type: 'Precio completo', price: 600, paid: 600, paymentStatus: 'Pagado', attended: 'Sí', notes: 'Discusión sobre estrés laboral.' },
  { id: 's2-2', date: '2023-11-12', modality: 'Virtual', type: 'Precio completo', price: 600, paid: 0, paymentStatus: 'No Pagado', attended: 'Sí', notes: 'Se asignaron tareas para la semana.' },
];

const sessionsPatient4: Session[] = [
    { id: 's4-1', date: '2023-11-20', modality: 'Presencial', type: 'Gratuita', price: 0, paid: 0, paymentStatus: 'Pagado', attended: 'Sí', notes: 'Primera consulta gratuita.' },
    { id: 's4-2', date: '2023-11-27', modality: 'Presencial', type: 'Precio completo', price: 550, paid: 0, paymentStatus: 'No Pagado', attended: 'Sí', notes: '' },
    { id: 's4-3', date: '2023-12-04', modality: 'Presencial', type: 'Precio completo', price: 550, paid: 0, paymentStatus: 'No Pagado', attended: 'Sí', notes: 'Paciente faltó a la cita.' },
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
    referredBy: 'Redes Sociales',
    status: 'Activo',
    sessions: sessionsPatient1,
  },
  {
    id: 'patient-2',
    name: 'Juan García',
    phone: '555-5678',
    address: 'Avenida Siempre Viva 742',
    email: 'juan.garcia@example.com',
    gender: 'Masculino',
    age: 35,
    referredBy: 'Referido por paciente',
    status: 'Activo',
    sessions: sessionsPatient2,
  },
  {
    id: 'patient-3',
    name: 'Maria Rodriguez',
    phone: '555-8765',
    address: 'Plaza Mayor 1',
    email: 'maria.r@example.com',
    gender: 'Femenino',
    age: 42,
    referredBy: 'Campaña "Salud Mental 2023"',
    status: 'Inactivo',
    sessions: [],
  },
  {
    id: 'patient-4',
    name: 'Carlos Martinez',
    phone: '555-4321',
    address: 'Calle Luna 45',
    email: 'carlos.m@example.com',
    gender: 'Masculino',
    age: 22,
    referredBy: 'Evento Comunitario',
    status: 'Seguimiento',
    sessions: sessionsPatient4,
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: 'appt-1',
    patientId: 'patient-1',
    patientName: 'Ana Pérez',
    dateTime: '2025-08-22T10:00:00Z',
    status: 'Sin Confirmar',
  },
  {
    id: 'appt-2',
    patientId: 'patient-2',
    patientName: 'Juan García',
    dateTime: '2025-08-24T14:30:00Z',
    status: 'Confirmada',
  },
  {
    id: 'appt-3',
    patientId: 'patient-4',
    patientName: 'Carlos Martinez',
    dateTime: '2025-08-26T11:00:00Z',
    status: 'Confirmada',
  },
   {
    id: 'appt-4',
    patientId: 'patient-3',
    patientName: 'Maria Rodriguez',
    dateTime: '2025-08-19T09:00:00Z',
    status: 'Confirmada',
  },
];

export const mockExpenses: Expense[] = [
  { id: 'exp-1', date: '2023-11-01', concept: 'Material de oficina', amount: 960, category: 'Materiales', provider: 'Office Depot', notes: 'Compra de resmas de papel y bolígrafos.' },
  { id: 'exp-2', date: '2023-11-05', concept: 'Pago de renta Noviembre', amount: 12000, category: 'Otro', provider: 'Inmobiliaria Central', notes: 'Alquiler de la oficina.' },
  { id: 'exp-3', date: '2023-11-10', concept: 'Servicio de luz', amount: 640, category: 'Plataformas', provider: 'EEGSA' },
  { id: 'exp-4', date: '2023-11-15', concept: 'Publicidad en redes', amount: 2000, category: 'Publicidad', provider: 'Meta Inc.' },
];
