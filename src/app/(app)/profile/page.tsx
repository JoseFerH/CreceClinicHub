import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfilePage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Profile"
                description="Manage your account settings."
            />
            <Card>
                <CardHeader>
                    <CardTitle>Feature Coming Soon</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>The user profile and settings page is currently under development.</p>
                </CardContent>
            </Card>
        </div>
    );
}
