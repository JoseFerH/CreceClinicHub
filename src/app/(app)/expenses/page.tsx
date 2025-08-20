import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ExpensesPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Gastos"
                description="Rastrea y gestiona los gastos de la clínica."
                action={<Button><PlusCircle className="mr-2 h-4 w-4"/>Añadir Gasto</Button>}
            />
            <Card>
                <CardHeader>
                    <CardTitle>Función Próximamente</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>La función completa de gestión de gastos está actualmente en desarrollo.</p>
                </CardContent>
            </Card>
        </div>
    );
}
