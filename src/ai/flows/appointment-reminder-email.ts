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
  patientName: z.string().describe('The name of the patient.'),
  appointmentDateTime: z.string().describe('The date and time of the appointment (e.g., 2024-07-22 10:00).'),
  doctorName: z.string().describe('The name of the doctor.'),
  clinicName: z.string().describe('The name of the clinic.'),
  clinicEmail: z.string().describe('The email address of the clinic for contact.'),
});
export type AppointmentReminderEmailInput = z.infer<typeof AppointmentReminderEmailInputSchema>;

const AppointmentReminderEmailOutputSchema = z.object({
  emailSubject: z.string().describe('The subject of the appointment reminder email.'),
  emailBody: z.string().describe('The body of the appointment reminder email.'),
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
  prompt: `You are an AI assistant tasked with drafting appointment reminder emails for a clinic.

  Given the following information, generate a friendly and professional email to remind the patient of their upcoming appointment.

  Patient Name: {{{patientName}}}
  Appointment Date and Time: {{{appointmentDateTime}}}
  Doctor Name: {{{doctorName}}}
  Clinic Name: {{{clinicName}}}
  Clinic Email: {{{clinicEmail}}}

  The email should:
  - Clearly state the appointment details.
  - Request confirmation of their attendance.
  - Provide contact information for rescheduling or cancellation.
  - Use a professional but friendly tone.

  Output the email subject and body as separate fields.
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
