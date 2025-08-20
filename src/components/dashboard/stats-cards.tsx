import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ArrowDown, ArrowUp } from "lucide-react";

export default function StatsCards() {
    const totalIncome = 433840.00;
    const totalExpenses = 172000.00;
    const profit = totalIncome - totalExpenses;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Q{totalIncome.toLocaleString('es-GT')}</div>
          <p className="text-xs text-muted-foreground">+20.1% del último mes</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Gastos Totales</CardTitle>
          <ArrowDown className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Q{totalExpenses.toLocaleString('es-GT')}</div>
          <p className="text-xs text-muted-foreground">+1.2% del último mes</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Ganancia</CardTitle>
          <ArrowUp className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Q{profit.toLocaleString('es-GT')}</div>
          <p className="text-xs text-muted-foreground">Calculado de ingresos y gastos totales</p>
        </CardContent>
      </Card>
    </div>
  );
}
