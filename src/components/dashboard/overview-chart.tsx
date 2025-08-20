"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Card, CardContent } from "@/components/ui/card";

const data = [
  { name: "Ene", income: 32000, expenses: 19200 },
  { name: "Feb", income: 24000, expenses: 11184 },
  { name: "Mar", income: 16000, expenses: 78400 },
  { name: "Abr", income: 22240, expenses: 31264 },
  { name: "May", income: 15120, expenses: 38400 },
  { name: "Jun", income: 19120, expenses: 30400 },
  { name: "Jul", income: 27920, expenses: 34400 },
  { name: "Ago", income: 27920, expenses: 34400 },
  { name: "Sep", income: 27920, expenses: 34400 },
  { name: "Oct", income: 27920, expenses: 34400 },
  { name: "Nov", income: 43384, expenses: 17200 },
  { name: "Dic", income: 32000, expenses: 24000 },
];

export default function OverviewChart() {
  return (
    <Card className="h-[400px] p-4">
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <XAxis
                dataKey="name"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                />
                <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `Q${value}`}
                />
                <Tooltip 
                    cursor={{fill: 'hsl(var(--accent))', radius: 'var(--radius)'}}
                    contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        borderColor: 'hsl(var(--border))',
                        borderRadius: 'var(--radius)',
                    }}
                />
                <Bar dataKey="income" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    </Card>
  );
}
