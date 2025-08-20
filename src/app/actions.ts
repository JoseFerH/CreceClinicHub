'use server';

import { generateAppointmentReminderEmail, type AppointmentReminderEmailInput } from "@/ai/flows/appointment-reminder-email";
import { z } from "zod";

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
        console.error("Error generating reminder:", error);
        return { success: false, error: 'Failed to generate email reminder.' };
    }
}
