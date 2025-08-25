"use client";

import { useState } from "react";
import { PatientTable } from "@/components/patients/patient-table";
import { PageHeader } from "@/components/page-header";
import { mockPatients } from "@/lib/mock-data";
import type { Patient } from "@/lib/types";

export default function PatientsPage() {
    const [patients, setPatients] = useState<Patient[]>(mockPatients);

    const addPatient = (newPatientData: Omit<Patient, 'id' | 'sessions'>) => {
        const newPatient: Patient = {
            id: `patient-${Date.now()}`,
            ...newPatientData,
            sessions: [],
        };
        setPatients(prevPatients => [newPatient, ...prevPatients]);
    };

    return (
        <div className="space-y-8">
            <PageHeader
                title="Pacientes"
                description="Gestiona los registros de tus pacientes aquí."
            />
            <PatientTable data={patients} onAddPatient={addPatient} />
        </div>
    )
}
