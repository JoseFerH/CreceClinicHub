import { PageHeader } from "@/components/page-header";
import { UserTable } from "@/components/users/user-table";
import { mockUsers } from "@/lib/mock-data";

export default function UsersPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Gestión de Usuarios"
                description="Añade, edita o elimina usuarios del sistema."
            />
            <UserTable data={mockUsers} />
        </div>
    );
}
