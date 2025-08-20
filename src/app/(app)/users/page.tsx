import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";


export default function UsersPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Gestión de Usuarios"
                description="Añade, edita o elimina usuarios del sistema."
                action={<Button><PlusCircle className="mr-2 h-4 w-4"/>Añadir Usuario</Button>}
            />
            <Card>
                <CardHeader>
                    <CardTitle>Función Próximamente</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>La función completa de gestión de usuarios está actualmente en desarrollo. Esta página solo es visible para administradores.</p>
                </CardContent>
            </Card>
        </div>
    );
}
