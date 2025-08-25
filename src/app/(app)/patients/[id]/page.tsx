import { PageHeader } from "@/components/page-header";
import { PatientDetails } from "@/components/patients/patient-details";
import { SessionHistory } from "@/components/patients/session-history";
import { mockPatients } from "@/lib/mock-data";
import { notFound } from "next/navigation";

export default function PatientDetailPage({ params }: { params: { id: string } }) {
    const patient = mockPatients.find(p => p.id === params.id);

    if (!patient) {
        notFound();
    }

    return (
        <div className="space-y-8">
            <PageHeader
                title={patient.name}
                description={`Viendo el perfil detallado y el historial de sesiones de ${patient.name}.`}
            />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1">
                    <PatientDetails patient={patient} />
                </div>
                <div className="lg:col-span-2">
                    <SessionHistory sessions={patient.sessions} />
                </div>
            </div>
        </div>
    );
}
