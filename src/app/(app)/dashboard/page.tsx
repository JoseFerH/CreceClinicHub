import { PageHeader } from "@/components/page-header";
import StatsCards from "@/components/dashboard/stats-cards";
import OverviewChart from "@/components/dashboard/overview-chart";
import RecentActivity from "@/components/dashboard/recent-activity";
import { Separator } from "@/components/ui/separator";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Tablero"
        description="Aquí tienes un resumen de la actividad de tu clínica."
      />
      <StatsCards />
      <Separator />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <h2 className="mb-4 text-xl font-semibold">Ingresos vs Gastos</h2>
            <OverviewChart />
        </div>
        <div className="lg:col-span-1">
            <h2 className="mb-4 text-xl font-semibold">Pacientes con Pagos Pendientes</h2>
            <RecentActivity />
        </div>
      </div>
    </div>
  );
}
