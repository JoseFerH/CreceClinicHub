import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockAppointments } from "@/lib/mock-data";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { PlusCircle } from "lucide-react";


export default function AppointmentsPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Appointments"
                description="Manage patient appointments here."
                action={<Button><PlusCircle className="mr-2 h-4 w-4"/>Schedule Appointment</Button>}
            />
            <Card>
                <CardHeader>
                    <CardTitle>Upcoming Appointments</CardTitle>
                    <CardDescription>A list of upcoming appointments.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {mockAppointments.map(appt => (
                            <li key={appt.id} className="flex items-center justify-between rounded-md border p-4">
                                <div>
                                    <p className="font-semibold">{appt.patientName}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {format(new Date(appt.dateTime), "MMMM d, yyyy 'at' h:mm a")}
                                    </p>
                                </div>
                                <Badge variant={appt.status === 'Confirmed' ? 'default' : 'secondary'} className={appt.status === 'Confirmed' ? 'bg-green-100 text-green-800' : ''}>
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
