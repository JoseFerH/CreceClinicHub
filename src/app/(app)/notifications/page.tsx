import { PageHeader } from "@/components/page-header";
import { EmailGenerator } from "@/components/notifications/email-generator";
import { mockAppointments, mockPatients } from "@/lib/mock-data";

export default function NotificationsPage() {
    // In a real app, you would fetch appointments that need a reminder
    const unconfirmedAppointments = mockAppointments.filter(
        (appt) => appt.status === 'Unconfirmed'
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
        title="Email Notifications"
        description="Generate and send AI-powered appointment reminders."
      />
      <EmailGenerator appointments={appointmentsWithDetails} />
    </div>
  );
}
