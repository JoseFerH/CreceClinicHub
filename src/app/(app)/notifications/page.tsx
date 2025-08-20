import { PageHeader } from "@/components/page-header";
import { EmailGenerator } from "@/components/notifications/email-generator";
import { mockAppointments, mockPatients } from "@/lib/mock-data";

export default function NotificationsPage() {
    // In a real app, you would fetch appointments that need a reminder
    const unconfirmedAppointments = mockAppointments.filter(
        (appt) => appt.status === 'Sin Confirmar'
    );
    
    const appointmentsWithDetails = unconfirmedAppointments.map(appt => {
        const patient = mockPatients.find(p => p.id === appt.patientId);
        return {
            ...appt,
            patient,
        };
    }).filter(item => item.patient);


  return (
    <div className="space-y-8">
      <PageHeader
        title="Notificaciones por Correo"
        description="Genera y envía recordatorios de citas con IA."
      />
      <EmailGenerator appointments={appointmentsWithDetails} />
    </div>
  );
}
