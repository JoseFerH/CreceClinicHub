import type { Patient } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Home, User, BarChart, Calendar } from "lucide-react";

export function PatientDetails({ patient }: { patient: Patient }) {
    const totalPaid = patient.sessions.reduce((acc, s) => acc + s.paid, 0);
    const totalCost = patient.sessions.reduce((acc, s) => acc + s.price, 0);
    const pendingAmount = totalCost - totalPaid;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Información del Paciente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm">{patient.email}</span>
                </div>
                <div className="flex items-center gap-4">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm">{patient.phone}</span>
                </div>
                <div className="flex items-center gap-4">
                    <Home className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm">{patient.address}</span>
                </div>
                <div className="flex items-center gap-4">
                    <User className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm">{patient.gender}, {patient.age} años</span>
                </div>
                 <div className="flex items-center gap-4">
                    <BarChart className="h-5 w-5 text-muted-foreground" />
                    <Badge variant={patient.status === 'Activo' ? 'default' : 'secondary'} className={patient.status === 'Activo' ? 'bg-green-100 text-green-800' : ''}>
                        {patient.status}
                    </Badge>
                </div>
                <div className="flex items-center gap-4">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm">Referido por: {patient.referredBy}</span>
                </div>
                <div className="mt-6 space-y-2 border-t pt-4">
                    <h3 className="font-semibold">Resumen Financiero</h3>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Sesiones:</span>
                        <span>{patient.sessions.length}</span>
                    </div>
                     <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Monto Total:</span>
                        <span>Q{totalCost.toLocaleString('es-GT')}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Pagado:</span>
                        <span className="text-green-600">Q{totalPaid.toLocaleString('es-GT')}</span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold">
                        <span className="text-muted-foreground">Saldo Pendiente:</span>
                        <span className={pendingAmount > 0 ? "text-destructive" : ""}>
                            Q{pendingAmount.toLocaleString('es-GT')}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
