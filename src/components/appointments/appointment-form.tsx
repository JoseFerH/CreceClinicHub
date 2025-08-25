"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import type { Patient, Appointment } from "@/lib/types";

const appointmentFormSchema = z.object({
  patientId: z.string({ required_error: "Por favor selecciona un paciente." }),
  dateTime: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Por favor ingresa una fecha y hora válidas.",
  }),
});

type AppointmentFormValues = z.infer<typeof appointmentFormSchema>;

interface AppointmentFormProps {
  setOpen: (open: boolean) => void;
  patients: Patient[];
  onAddAppointment: (appointment: Omit<Appointment, 'id' | 'status' | 'patientName'>) => void;
}

export function AppointmentForm({ setOpen, patients, onAddAppointment }: AppointmentFormProps) {
  const { toast } = useToast();

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues: {
      dateTime: "",
    },
  });

  function onSubmit(data: AppointmentFormValues) {
    onAddAppointment(data);
    const patient = patients.find(p => p.id === data.patientId);
    toast({
      title: "Cita Agendada",
      description: `La cita para ${patient?.name} ha sido agendada exitosamente.`,
    });
    setOpen(false);
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Agendar Nueva Cita</DialogTitle>
        <DialogDescription>
          Completa los detalles para programar una nueva cita.
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
          <FormField
            control={form.control}
            name="patientId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Paciente</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un paciente" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.id}>
                        {patient.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="dateTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fecha y Hora</FormLabel>
                <FormControl>
                  <Input type="datetime-local" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancelar
            </Button>
            <Button type="submit">Agendar Cita</Button>
          </DialogFooter>
        </form>
      </Form>
    </>
  );
}
