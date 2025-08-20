import { PageHeader } from "@/components/page-header";
import { ExpensesTable } from "@/components/expenses/expenses-table";
import { mockExpenses } from "@/lib/mock-data";

export default function ExpensesPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Gastos"
                description="Rastrea y gestiona los gastos de la clínica."
            />
            <ExpensesTable data={mockExpenses} />
        </div>
    );
}
