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
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";
import type { Expense } from "@/lib/types";

const expenseFormSchema = z.object({
  concept: z.string().min(3, "El concepto debe tener al menos 3 caracteres."),
  amount: z.coerce.number().positive("El monto debe ser un número positivo."),
  category: z.enum(['Marketing', 'Materiales', 'Honorarios', 'Plataformas', 'Publicidad', 'Otro']),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Fecha inválida" }),
  provider: z.string().min(2, "El proveedor es requerido."),
  notes: z.string().optional(),
});

type ExpenseFormValues = z.infer<typeof expenseFormSchema>;

interface ExpenseFormProps {
    setOpen: (open: boolean) => void;
    onAddExpense: (expense: Omit<Expense, 'id'>) => void;
}

export function ExpenseForm({ setOpen, onAddExpense }: ExpenseFormProps) {
    const { toast } = useToast();

    const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: {
      concept: "",
      amount: 0,
      category: "Otro",
      date: new Date().toISOString().split('T')[0],
      provider: "",
      notes: "",
    },
  });

  function onSubmit(data: ExpenseFormValues) {
    onAddExpense(data);
    toast({
      title: "Gasto Añadido",
      description: `El gasto "${data.concept}" ha sido añadido exitosamente.`,
    });
    setOpen(false);
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Añadir Nuevo Gasto</DialogTitle>
        <DialogDescription>
          Rellena los detalles para añadir un nuevo gasto.
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="concept"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Concepto</FormLabel>
                  <FormControl>
                    <Input placeholder="Material de oficina" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Monto (Q)</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="960" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Fecha</FormLabel>
                    <FormControl>
                        <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Categoría</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona una categoría" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Marketing">Marketing Digital</SelectItem>
                        <SelectItem value="Materiales">Materiales</SelectItem>
                        <SelectItem value="Honorarios">Honorarios Externos</SelectItem>
                        <SelectItem value="Plataformas">Plataformas / Servicios</SelectItem>
                        <SelectItem value="Publicidad">Publicidad Pagada</SelectItem>
                        <SelectItem value="Otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
              control={form.control}
              name="provider"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Proveedor</FormLabel>
                  <FormControl>
                    <Input placeholder="Office Depot" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            </div>
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observaciones</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Añade una nota sobre el gasto..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Añadir Gasto</Button>
          </DialogFooter>
        </form>
      </Form>
    </>
  );
}
