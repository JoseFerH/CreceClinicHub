"use client";

import type { Session } from "@/lib/types";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { SessionForm } from "./session-form";

export function SessionHistory({ sessions }: { sessions: Session[] }) {
    const [isFormOpen, setIsFormOpen] = useState(false);

    const getPaymentStatusBadge = (status: Session['paymentStatus']) => {
        switch (status) {
            case 'Pagado':
                return <Badge variant="secondary" className="bg-green-100 text-green-800">Pagado</Badge>;
            case 'No Pagado':
                return <Badge variant="destructive">No Pagado</Badge>;
            case 'Parcial':
                return <Badge variant="outline" className="border-yellow-500 text-yellow-600">Parcial</Badge>;
            default:
                return <Badge>{status}</Badge>;
        }
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Historial de Sesiones</CardTitle>
                    <CardDescription>Un registro de todas las sesiones del paciente.</CardDescription>
                </div>
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogTrigger asChild>
                         <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Registrar Sesión
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                        <SessionForm setOpen={setIsFormOpen} />
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Fecha</TableHead>
                            <TableHead>Modalidad</TableHead>
                            <TableHead className="text-right">Precio</TableHead>
                            <TableHead className="text-right">Pagado</TableHead>
                            <TableHead className="text-center">Estado Pago</TableHead>
                            <TableHead className="text-center">Asistió</TableHead>
                            <TableHead><span className="sr-only">Acciones</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sessions.length > 0 ? (
                            sessions.map(session => (
                                <TableRow key={session.id}>
                                    <TableCell className="font-medium">
                                        {format(new Date(session.date), "d 'de' MMMM, yyyy", { locale: es })}
                                    </TableCell>
                                    <TableCell>{session.modality}</TableCell>
                                    <TableCell className="text-right">Q{session.price.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">Q{session.paid.toFixed(2)}</TableCell>
                                    <TableCell className="text-center">{getPaymentStatusBadge(session.paymentStatus)}</TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant={session.attended === 'Sí' ? 'default' : 'secondary'}>{session.attended}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Abrir menú</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                                                <DropdownMenuItem>Editar Sesión</DropdownMenuItem>
                                                <DropdownMenuItem>Ver Notas</DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem className="text-destructive">Eliminar</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                             <TableRow>
                                <TableCell colSpan={7} className="h-24 text-center">
                                    No hay sesiones registradas.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
                </div>
            </CardContent>
        </Card>
    )
}
