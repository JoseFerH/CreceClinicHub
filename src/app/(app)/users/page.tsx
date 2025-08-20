import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";


export default function UsersPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="User Management"
                description="Add, edit, or remove users from the system."
                action={<Button><PlusCircle className="mr-2 h-4 w-4"/>Add User</Button>}
            />
            <Card>
                <CardHeader>
                    <CardTitle>Feature Coming Soon</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>The full user management feature is currently under development. This page is only visible to administrators.</p>
                </CardContent>
            </Card>
        </div>
    );
}
