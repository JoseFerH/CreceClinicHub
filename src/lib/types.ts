export type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'doctor';
};

export type Session = {
  id: string;
  date: string;
  modality: 'Virtual' | 'Presencial';
  type: 'Gratuita' | 'Precio completo' | 'Con descuento';
  price: number;
  paid: number;
  paymentStatus: 'Pagado' | 'No Pagado' | 'Parcial';
  attended: 'Sí' | 'No';
  notes: string;
};

export type Patient = {
  id: string;
  name: string;
  phone: string;
  address: string;
  email: string;
  gender: 'Masculino' | 'Femenino' | 'Otro';
  age: number;
  referredBy: string;
  status: 'Activo' | 'Inactivo' | 'Seguimiento';
  sessions: Session[];
};

export type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  dateTime: string;
  status: 'Confirmada' | 'Sin Confirmar';
};

export type Expense = {
  id: string;
  date: string;
  concept: string;
  amount: number;
  category: 'Marketing' | 'Materiales' | 'Honorarios' | 'Plataformas' | 'Publicidad' | 'Otro';
  provider: string;
  notes?: string;
};
