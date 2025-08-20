import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockAppointments } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";
import { formatInTimeZone } from "date-fns-tz";
import { es } from 'date-fns/locale';


export default function AppointmentsPage() {
    const timeZone = 'America/Guatemala';

    return (
        <div className="space-y-8">
            <PageHeader
                title="Citas"
                description="Gestiona las citas de los pacientes aquí."
                action={<Button><PlusCircle className="mr-2 h-4 w-4"/>Agendar Cita</Button>}
            />
            <Card>
                <CardHeader>
                    <CardTitle>Próximas Citas</CardTitle>
                    <CardDescription>Una lista de las próximas citas.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {mockAppointments.map(appt => (
                            <li key={appt.id} className="flex items-center justify-between rounded-md border p-4">
                                <div>
                                    <p className="font-semibold">{appt.patientName}</p>
                                    <p className="text-sm text-muted-foreground capitalize">
                                        {formatInTimeZone(new Date(appt.dateTime), timeZone, "MMMM d, yyyy 'a las' h:mm a", { locale: es })}
                                    </p>
                                </div>
                                <Badge variant={appt.status === 'Confirmada' ? 'default' : 'secondary'} className={appt.status === 'Confirmada' ? 'bg-green-100 text-green-800' : ''}>
                                    {appt.status}
                                </Badge>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
