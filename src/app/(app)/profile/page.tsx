import { PageHeader } from "@/components/page-header";
import { PasswordForm } from "@/components/profile/password-form";
import { ProfileForm } from "@/components/profile/profile-form";
import { Separator } from "@/components/ui/separator";

export default function ProfilePage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Perfil y Configuración"
                description="Gestiona la configuración de tu cuenta y establece tus preferencias."
            />
            <div className="space-y-8">
                <ProfileForm />
                <Separator />
                <PasswordForm />
            </div>
        </div>
    );
}
