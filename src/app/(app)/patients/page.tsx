import { PatientTable } from "@/components/patients/patient-table";
import { PageHeader } from "@/components/page-header";
import { mockPatients } from "@/lib/mock-data";

export default function PatientsPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Pacientes"
                description="Gestiona los registros de tus pacientes aquí."
            />
            <PatientTable data={mockPatients} />
        </div>
    )
}
