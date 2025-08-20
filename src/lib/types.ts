export type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'doctor';
};

export type Patient = {
  id: string;
  name: string;
  phone: string;
  address: string;
  email: string;
  gender: 'Masculino' | 'Femenino' | 'Otro';
  age: number;
  sessions: {
    count: number;
    dates: string[];
  };
  payment: {
    pricePerSession: number;
    advanceRequired: boolean;
    pending: number;
    billingStatus: 'Pending' | 'Completed';
  };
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
  category: 'Supplies' | 'Rent' | 'Utilities' | 'Marketing' | 'Other';
};
