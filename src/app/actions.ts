'use server';

import {
  generateAppointmentReminderEmail,
  type AppointmentReminderEmailInput,
} from '@/ai/flows/appointment-reminder-email';
import { z } from 'zod';
import { Resend } from 'resend';

const inputSchema = z.object({
  patientName: z.string(),
  appointmentDateTime: z.string(),
  doctorName: z.string(),
  clinicName: z.string(),
  clinicEmail: z.string(),
});

export async function generateReminder(input: AppointmentReminderEmailInput) {
  const parsedInput = inputSchema.safeParse(input);
  if (!parsedInput.success) {
    return { success: false, error: 'Invalid input.' };
  }

  try {
    const result = await generateAppointmentReminderEmail(parsedInput.data);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating reminder:', error);
    return { success: false, error: 'Failed to generate email reminder.' };
  }
}

const sendEmailSchema = z.object({
  to: z.string(),
  subject: z.string(),
  body: z.string(),
});

export async function sendEmail(input: { to: string, subject: string, body: string }) {
    const parsed = sendEmailSchema.safeParse(input);
    if (!parsed.success) {
        return { success: false, error: 'Entrada inválida.' };
    }

    const { to, subject, body } = parsed.data;

    if (!process.env.RESEND_API_KEY) {
        console.warn(`No se ha configurado la clave de API de Resend. El correo no se enviará. 
        Añade RESEND_API_KEY a tu archivo .env.local.`);
        // Para desarrollo, simulamos un éxito aunque no se envíe el correo.
        return { success: true };
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    try {
        await resend.emails.send({
            from: 'Crece <creceinterno@gmail.com>',
            to: to.split(',').map(email => email.trim()),
            subject: subject,
            text: body, // Usamos 'text' para el cuerpo del correo. Para HTML usarías 'html: body'
        });
        return { success: true };
    } catch (error) {
        console.error('Error al enviar el correo:', error);
        return { success: false, error: 'No se pudo enviar el correo electrónico.' };
    }
}
