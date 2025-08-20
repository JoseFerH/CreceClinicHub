import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ExpensesPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Expenses"
                description="Track and manage clinic expenses."
                action={<Button><PlusCircle className="mr-2 h-4 w-4"/>Add Expense</Button>}
            />
            <Card>
                <CardHeader>
                    <CardTitle>Feature Coming Soon</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>The full expense management feature is currently under development.</p>
                </CardContent>
            </Card>
        </div>
    );
}
