"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockAppointments as initialAppointments, mockPatients } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { formatInTimeZone } from "date-fns-tz";
import { es } from 'date-fns/locale';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import type { Appointment } from "@/lib/types";
import { AppointmentForm } from "@/components/appointments/appointment-form";

export default function AppointmentsPage() {
    const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const timeZone = 'America/Guatemala';

    const handleStatusChange = (appointmentId: string, newStatus: "Confirmada" | "Sin Confirmar") => {
        setAppointments(currentAppointments =>
            currentAppointments.map(appt =>
                appt.id === appointmentId ? { ...appt, status: newStatus } : appt
            )
        );
    };

    const addAppointment = (newAppointmentData: Omit<Appointment, 'id' | 'status' | 'patientName'> & { patientId: string }) => {
        const patient = mockPatients.find(p => p.id === newAppointmentData.patientId);
        if (!patient) return;

        const newAppointment: Appointment = {
            id: `appt-${Date.now()}`,
            ...newAppointmentData,
            status: 'Sin Confirmar',
            patientName: patient.name,
        };
        setAppointments(prevAppointments => [newAppointment, ...prevAppointments]);
    };

    return (
        <div className="space-y-8">
            <PageHeader
                title="Citas"
                description="Gestiona las citas de los pacientes aquí."
                action={
                    <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                        <DialogTrigger asChild>
                            <Button><PlusCircle className="mr-2 h-4 w-4"/>Agendar Cita</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-lg">
                            <AppointmentForm 
                                setOpen={setIsFormOpen} 
                                patients={mockPatients}
                                onAddAppointment={addAppointment}
                            />
                        </DialogContent>
                    </Dialog>
                }
            />
            <Card>
                <CardHeader>
                    <CardTitle>Próximas Citas</CardTitle>
                    <CardDescription>Una lista de las próximas citas.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {appointments.sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()).map(appt => (
                            <li key={appt.id} className="flex items-center justify-between rounded-md border p-4">
                                <div className="flex-1">
                                    <p className="font-semibold">{appt.patientName}</p>
                                    <p className="text-sm text-muted-foreground capitalize">
                                        {formatInTimeZone(new Date(appt.dateTime), timeZone, "MMMM d, yyyy 'a las' h:mm a", { locale: es })}
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Badge variant={appt.status === 'Confirmada' ? 'default' : 'secondary'} className={appt.status === 'Confirmada' ? 'bg-green-100 text-green-800' : ''}>
                                        {appt.status}
                                    </Badge>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <span className="sr-only">Abrir menú</span>
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem
                                                onClick={() => handleStatusChange(appt.id, 'Confirmada')}
                                                disabled={appt.status === 'Confirmada'}
                                            >
                                                Marcar como Confirmada
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onClick={() => handleStatusChange(appt.id, 'Sin Confirmar')}
                                                disabled={appt.status === 'Sin Confirmar'}
                                            >
                                                Marcar como Sin Confirmar
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
