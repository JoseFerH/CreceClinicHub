'use server';

/**
 * @fileOverview An AI agent for generating appointment reminder emails.
 *
 * - generateAppointmentReminderEmail - A function that generates an appointment reminder email.
 * - AppointmentReminderEmailInput - The input type for the generateAppointmentReminderEmail function.
 * - AppointmentReminderEmailOutput - The return type for the generateAppointmentReminderEmail function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AppointmentReminderEmailInputSchema = z.object({
  patientName: z.string().describe('El nombre del paciente.'),
  appointmentDateTime: z.string().describe('La fecha y hora de la cita (e.g., 2024-07-22 10:00).'),
  doctorName: z.string().describe('El nombre del doctor/a.'),
  clinicName: z.string().describe('El nombre de la clínica.'),
  clinicEmail: z.string().describe('La dirección de correo electrónico de la clínica para contacto.'),
});
export type AppointmentReminderEmailInput = z.infer<typeof AppointmentReminderEmailInputSchema>;

const AppointmentReminderEmailOutputSchema = z.object({
  emailSubject: z.string().describe('El asunto del correo electrónico de recordatorio de cita.'),
  emailBody: z.string().describe('El cuerpo del correo electrónico de recordatorio de cita.'),
});
export type AppointmentReminderEmailOutput = z.infer<typeof AppointmentReminderEmailOutputSchema>;

export async function generateAppointmentReminderEmail(
  input: AppointmentReminderEmailInput
): Promise<AppointmentReminderEmailOutput> {
  return appointmentReminderEmailFlow(input);
}

const prompt = ai.definePrompt({
  name: 'appointmentReminderEmailPrompt',
  input: {schema: AppointmentReminderEmailInputSchema},
  output: {schema: AppointmentReminderEmailOutputSchema},
  prompt: `Eres un asistente de IA encargado de redactar correos electrónicos de recordatorio de citas para una clínica.

  Dada la siguiente información, genera un correo electrónico amigable y profesional para recordarle al paciente su próxima cita.

  Nombre del Paciente: {{{patientName}}}
  Fecha y Hora de la Cita: {{{appointmentDateTime}}}
  Nombre del Doctor/a: {{{doctorName}}}
  Nombre de la Clínica: {{{clinicName}}}
  Correo de la Clínica: {{{clinicEmail}}}

  El correo electrónico debe:
  - Indicar claramente los detalles de la cita.
  - Solicitar la confirmación de su asistencia.
  - Proporcionar información de contacto para reprogramar o cancelar.
  - Usar un tono profesional pero amigable.

  Genera el asunto y el cuerpo del correo como campos separados.
`,
});

const appointmentReminderEmailFlow = ai.defineFlow(
  {
    name: 'appointmentReminderEmailFlow',
    inputSchema: AppointmentReminderEmailInputSchema,
    outputSchema: AppointmentReminderEmailOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
