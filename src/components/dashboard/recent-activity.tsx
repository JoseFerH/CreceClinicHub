import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { mockPatients } from "@/lib/mock-data";

export default function RecentActivity() {
  const patientsWithDebt = mockPatients.filter(p => p.payment.pending > 0);

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-6">
          {patientsWithDebt.map((patient) => (
            <div key={patient.id} className="flex items-center">
              <Avatar className="h-9 w-9">
                <AvatarImage src={`https://placehold.co/100x100.png`} alt={patient.name} data-ai-hint="profile picture"/>
                <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{patient.name}</p>
                <p className="text-sm text-muted-foreground">{patient.email}</p>
              </div>
              <div className="ml-auto font-medium text-destructive">
                -${patient.payment.pending.toLocaleString('en-US')}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
