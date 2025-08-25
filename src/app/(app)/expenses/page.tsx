"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { ExpensesTable } from "@/components/expenses/expenses-table";
import { mockExpenses } from "@/lib/mock-data";
import type { Expense } from "@/lib/types";

export default function ExpensesPage() {
    const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);

    const addExpense = (newExpenseData: Omit<Expense, 'id'>) => {
        const newExpense: Expense = {
            id: `exp-${Date.now()}`,
            ...newExpenseData,
        };
        setExpenses(prevExpenses => [newExpense, ...prevExpenses]);
    };

    return (
        <div className="space-y-8">
            <PageHeader
                title="Gastos"
                description="Rastrea y gestiona los gastos de la clínica."
            />
            <ExpensesTable data={expenses} onAddExpense={addExpense} />
        </div>
    );
}
