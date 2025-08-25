import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ArrowDown, ArrowUp, Stethoscope } from "lucide-react";
import { mockPatients } from "@/lib/mock-data";

export default function StatsCards() {
    const activePatients = mockPatients.filter(p => p.status === 'Activo').length;
    const totalIncome = mockPatients.flatMap(p => p.sessions).reduce((acc, s) => acc + s.paid, 0);
    const totalPending = mockPatients.flatMap(p => p.sessions).reduce((acc, s) => acc + (s.price - s.paid), 0);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Ingresos Totales (Pagado)</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Q{totalIncome.toLocaleString('es-GT')}</div>
          <p className="text-xs text-muted-foreground">Suma de todos los pagos de sesiones</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Saldo Pendiente</CardTitle>
          <ArrowDown className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Q{totalPending.toLocaleString('es-GT')}</div>
          <p className="text-xs text-muted-foreground">Total por cobrar a pacientes</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pacientes Activos</CardTitle>
          <Stethoscope className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activePatients}</div>
          <p className="text-xs text-muted-foreground">Pacientes con estado "Activo"</p>
        </CardContent>
      </Card>
    </div>
  );
}
