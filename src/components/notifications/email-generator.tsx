"use client";

import { useState } from "react";
import type { Appointment, Patient } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { es } from 'date-fns/locale';
import { BellRing, Loader2, Send } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { generateReminder } from "@/app/actions";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

type AppointmentWithDetails = Appointment & {
  patient?: Patient;
};

type GeneratedEmail = {
    emailSubject: string;
    emailBody: string;
}

export function EmailGenerator({ appointments }: { appointments: AppointmentWithDetails[] }) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentWithDetails | null>(null);
  const [generatedEmail, setGeneratedEmail] = useState<GeneratedEmail | null>(null);
  
  const handleGenerateClick = async (appointment: AppointmentWithDetails) => {
    if (!appointment.patient) return;
    
    setSelectedAppointment(appointment);
    setIsLoading(true);

    const result = await generateReminder({
      patientName: appointment.patient.name,
      appointmentDateTime: format(new Date(appointment.dateTime), "MMMM d, yyyy 'a las' h:mm a", { locale: es }),
      doctorName: "Dra. Sofía",
      clinicName: "Clínica de Psicología Crece",
      clinicEmail: "contacto@crece.com",
    });

    setIsLoading(false);

    if (result.success && result.data) {
      setGeneratedEmail(result.data);
    } else {
        toast({
            title: "Error",
            description: result.error || "No se pudo generar el correo electrónico.",
            variant: "destructive",
        })
      setSelectedAppointment(null);
    }
  };

  const handleSendEmail = () => {
    toast({
        title: "¡Correo Enviado!",
        description: `Recordatorio enviado a ${selectedAppointment?.patient?.name}.`
    });
    setGeneratedEmail(null);
    setSelectedAppointment(null);
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Citas sin Confirmar</CardTitle>
          <CardDescription>
            Genera recordatorios para citas que aún no han sido confirmadas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {appointments.length > 0 ? (
            <ul className="space-y-4">
              {appointments.map((appt) => (
                <li
                  key={appt.id}
                  className="flex flex-col items-start justify-between gap-4 rounded-md border p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-semibold">{appt.patient?.name}</p>
                    <p className="text-sm text-muted-foreground capitalize">
                      {format(new Date(appt.dateTime), "MMMM d, yyyy 'a las' h:mm a", { locale: es })}
                    </p>
                  </div>
                  <Button onClick={() => handleGenerateClick(appt)} disabled={isLoading && selectedAppointment?.id === appt.id}>
                    {isLoading && selectedAppointment?.id === appt.id ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Generando...
                        </>
                    ) : (
                        <>
                            <BellRing className="mr-2 h-4 w-4" />
                            Generar Recordatorio
                        </>
                    )}
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-muted-foreground">
              No hay citas sin confirmar que necesiten recordatorios en este momento.
            </p>
          )}
        </CardContent>
      </Card>
      
      <Dialog open={!!generatedEmail} onOpenChange={() => { setGeneratedEmail(null); setSelectedAppointment(null); }}>
        <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
                <DialogTitle>Recordatorio por Correo Generado</DialogTitle>
                <DialogDescription>
                    Revisa el correo electrónico generado por IA a continuación. Puedes hacer ediciones antes de enviarlo.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                    <Label htmlFor="subject">Asunto</Label>
                    <Input id="subject" value={generatedEmail?.emailSubject} />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="body">Cuerpo</Label>
                    <Textarea id="body" value={generatedEmail?.emailBody} className="h-64"/>
                </div>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => { setGeneratedEmail(null); setSelectedAppointment(null); }}>Cancelar</Button>
                <Button onClick={handleSendEmail}>
                    <Send className="mr-2 h-4 w-4"/>
                    Enviar Correo
                </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
