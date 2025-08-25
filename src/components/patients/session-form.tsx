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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const sessionFormSchema = z.object({
  date: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Fecha inválida" }),
  modality: z.enum(["Virtual", "Presencial"]),
  type: z.enum(["Gratuita", "Precio completo", "Con descuento"]),
  price: z.coerce.number().min(0, "El precio no puede ser negativo."),
  paid: z.coerce.number().min(0, "El monto pagado no puede ser negativo."),
  attended: z.enum(["Sí", "No"]),
  notes: z.string().optional(),
}).refine(data => data.paid <= data.price, {
  message: "El monto pagado no puede ser mayor al precio de la sesión.",
  path: ["paid"],
});

type SessionFormValues = z.infer<typeof sessionFormSchema>;

export function SessionForm({ setOpen }: { setOpen: (open: boolean) => void }) {
    const { toast } = useToast();

    const form = useForm<SessionFormValues>({
    resolver: zodResolver(sessionFormSchema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      modality: "Presencial",
      type: "Precio completo",
      price: 600,
      paid: 0,
      attended: "Sí",
      notes: "",
    },
  });

  function onSubmit(data: SessionFormValues) {
    console.log(data);
    toast({
      title: "Sesión Registrada",
      description: "La nueva sesión ha sido registrada exitosamente.",
    });
    setOpen(false);
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Registrar Nueva Sesión</DialogTitle>
        <DialogDescription>
          Rellena los detalles para añadir una nueva sesión al historial del paciente.
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Fecha de la Sesión</FormLabel>
                    <FormControl>
                        <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Precio de la Sesión (Q)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="600" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="paid"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Monto Pagado (Q)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="0" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                 <FormField
                  control={form.control}
                  name="modality"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Modalidad</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Presencial">Presencial</SelectItem>
                          <SelectItem value="Virtual">Virtual</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de Sesión</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Precio completo">Precio completo</SelectItem>
                          <SelectItem value="Con descuento">Con descuento</SelectItem>
                          <SelectItem value="Gratuita">Gratuita</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
             <FormField
                control={form.control}
                name="attended"
                render={({ field }) => (
                    <FormItem className="space-y-3">
                    <FormLabel>¿Asistió a la sesión?</FormLabel>
                    <FormControl>
                        <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex space-x-4"
                        >
                        <FormItem className="flex items-center space-x-2">
                            <FormControl>
                            <RadioGroupItem value="Sí" />
                            </FormControl>
                            <FormLabel className="font-normal">Sí</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2">
                            <FormControl>
                            <RadioGroupItem value="No" />
                            </FormControl>
                            <FormLabel className="font-normal">No</FormLabel>
                        </FormItem>
                        </RadioGroup>
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notas Clínicas y Observaciones</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Añade notas sobre la sesión..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar Sesión</Button>
          </DialogFooter>
        </form>
      </Form>
    </>
  );
}
