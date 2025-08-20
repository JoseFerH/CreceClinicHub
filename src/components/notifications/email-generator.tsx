"use client";

import { useState } from "react";
import type { Appointment, Patient } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BellRing, Loader2, Send } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { generateReminder, sendEmail } from "@/app/actions";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { formatInTimeZone } from "date-fns-tz";
import { es } from 'date-fns/locale';

type AppointmentWithDetails = Appointment & {
  patient?: Patient;
};

type GeneratedEmail = {
    emailSubject: string;
    emailBody: string;
}

export function EmailGenerator({ appointments }: { appointments: AppointmentWithDetails[] }) {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentWithDetails | null>(null);
  const [generatedEmail, setGeneratedEmail] = useState<GeneratedEmail | null>(null);
  const [recipientEmails, setRecipientEmails] = useState("");
  const timeZone = 'America/Guatemala';
  
  const handleGenerateClick = async (appointment: AppointmentWithDetails) => {
    if (!appointment.patient) return;
    
    setSelectedAppointment(appointment);
    setIsGenerating(true);
    setRecipientEmails(appointment.patient.email || "");

    const result = await generateReminder({
      patientName: appointment.patient.name,
      appointmentDateTime: formatInTimeZone(new Date(appointment.dateTime), timeZone, "MMMM d, yyyy 'a las' h:mm a", { locale: es }),
      doctorName: "Dra. Sofía",
      clinicName: "Crece",
      clinicEmail: "contacto@crece.com",
    });

    setIsGenerating(false);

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

  const handleSendEmail = async () => {
    if (!generatedEmail) return;
    setIsSending(true);

    const result = await sendEmail({
      to: recipientEmails,
      subject: generatedEmail.emailSubject,
      body: generatedEmail.emailBody,
    });
    
    setIsSending(false);

    if (result.success) {
      toast({
          title: "¡Correo Enviado!",
          description: `Recordatorio enviado a: ${recipientEmails}.`
      });
      closeDialog();
    } else {
      toast({
        title: "Error de Envío",
        description: result.error || "Ocurrió un problema al enviar el correo.",
        variant: "destructive",
      });
    }
  }

  const closeDialog = () => {
    setGeneratedEmail(null);
    setSelectedAppointment(null);
    setRecipientEmails("");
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
                      {formatInTimeZone(new Date(appt.dateTime), timeZone, "MMMM d, yyyy 'a las' h:mm a", { locale: es })}
                    </p>
                  </div>
                  <Button onClick={() => handleGenerateClick(appt)} disabled={isGenerating && selectedAppointment?.id === appt.id}>
                    {isGenerating && selectedAppointment?.id === appt.id ? (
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
      
      <Dialog open={!!generatedEmail} onOpenChange={(open) => !open && closeDialog()}>
        <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
                <DialogTitle>Recordatorio por Correo Generado</DialogTitle>
                <DialogDescription>
                    Revisa el correo electrónico generado. Puedes editarlo y añadir destinatarios antes de enviarlo.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                    <Label htmlFor="recipients">Destinatarios</Label>
                    <Input 
                      id="recipients" 
                      value={recipientEmails}
                      onChange={(e) => setRecipientEmails(e.target.value)}
                      placeholder="email1@example.com, email2@example.com"
                    />
                    <p className="text-xs text-muted-foreground">
                      Puedes añadir múltiples correos separados por comas.
                    </p>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="subject">Asunto</Label>
                    <Input 
                        id="subject" 
                        value={generatedEmail?.emailSubject || ''} 
                        onChange={(e) => setGeneratedEmail(prev => prev ? {...prev, emailSubject: e.target.value} : null)}
                    />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="body">Cuerpo</Label>
                    <Textarea 
                        id="body" 
                        value={generatedEmail?.emailBody || ''} 
                        onChange={(e) => setGeneratedEmail(prev => prev ? {...prev, emailBody: e.target.value} : null)}
                        className="h-48"
                    />
                </div>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={closeDialog} disabled={isSending}>Cancelar</Button>
                <Button onClick={handleSendEmail} disabled={isSending}>
                    {isSending ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <Send className="mr-2 h-4 w-4"/>
                    )}
                    Enviar Correo
                </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
