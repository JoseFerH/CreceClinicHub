import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfilePage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Perfil"
                description="Gestiona la configuración de tu cuenta."
            />
            <Card>
                <CardHeader>
                    <CardTitle>Función Próximamente</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>La página de perfil de usuario y configuración está actualmente en desarrollo.</p>
                </CardContent>
            </Card>
        </div>
    );
}
