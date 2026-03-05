import { useMemo } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from "recharts";
import { useTransactions } from "../context/TransactionContext";
import { useTheme } from "../context/ThemeContext";
import { Card, CardContent, CardHeader, CardTitle } from "./Card";
import { TRANSACTION_TYPES } from "../lib/constants";

// Futuristic UI Chart Colors
const COLORS = [
    "#00f2fe", "#4facfe", "#f43f5e", "#10b981",
    "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b"
];

// Helper to group by month
const groupByMonth = (transactions) => {
    const grouped = transactions.reduce((acc, curr) => {
        const date = new Date(curr.date);
        const monthYear = date.toLocaleDateString("en-US", { month: "short", year: "2-digit" });

        if (!acc[monthYear]) {
            acc[monthYear] = { name: monthYear, income: 0, expense: 0, sortKey: `${date.getFullYear()}-${String(date.getMonth()).padStart(2, '0')}` };
        }

        if (curr.type === TRANSACTION_TYPES.INCOME) {
            acc[monthYear].income += Number(curr.amount);
        } else {
            acc[monthYear].expense += Number(curr.amount);
        }

        return acc;
    }, {});

    return Object.values(grouped).sort((a, b) => a.sortKey.localeCompare(b.sortKey)).slice(-6);
};

const groupExpensesByCategory = (transactions) => {
    const expenses = transactions.filter(t => t.type === TRANSACTION_TYPES.EXPENSE);

    const grouped = expenses.reduce((acc, curr) => {
        if (!acc[curr.category]) {
            acc[curr.category] = 0;
        }
        acc[curr.category] += Number(curr.amount);
        return acc;
    }, {});

    return Object.entries(grouped)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);
};

// Sleek Custom Tooltip
const CustomTooltip = ({ active, payload, label, theme }) => {
    if (active && payload && payload.length) {
        return (
            <div className={`p-4 rounded-xl border shadow-glass backdrop-blur-xl ${theme === 'dark' ? 'bg-[#161b2a]/90 border-white/10 text-white' : 'bg-white/90 border-slate-200 text-slate-800'}`}>
                <p className="font-bold text-lg mb-2">{label}</p>
                <div className="space-y-1">
                    {payload.map((entry, index) => (
                        <p key={index} style={{ color: entry.color }} className="text-sm font-semibold flex items-center justify-between gap-4">
                            <span>{entry.name}</span>
                            <span>${entry.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        </p>
                    ))}
                </div>
            </div>
        );
    }
    return null;
};

export function ChartsSection() {
    const { transactions } = useTransactions();
    const { theme } = useTheme();

    const monthlyData = useMemo(() => groupByMonth(transactions), [transactions]);
    const categoryData = useMemo(() => groupExpensesByCategory(transactions), [transactions]);

    const textColor = theme === "dark" ? "#94a3b8" : "#64748b";
    const gridColor = theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";

    if (transactions.length === 0) {
        return (
            <div className="space-y-4 animate-in">
                <h2 className="text-xl font-bold tracking-tight">Analytics & Insights</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    <Card className="glass h-[350px] flex flex-col items-center justify-center p-6 text-center border-dashed border-2 dark:border-white/5 border-slate-300 dark:bg-[#161b2a]/40 bg-white/40">
                        <div className="w-16 h-16 rounded-full bg-slate-200/50 dark:bg-slate-800/50 flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-primary opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002-2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <p className="text-slate-500 font-medium">Add transactions to visualize cashflow</p>
                    </Card>
                    <Card className="glass h-[350px] flex flex-col items-center justify-center p-6 text-center border-dashed border-2 dark:border-white/5 border-slate-300 dark:bg-[#161b2a]/40 bg-white/40">
                        <div className="w-16 h-16 rounded-full bg-slate-200/50 dark:bg-slate-800/50 flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-primary opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                            </svg>
                        </div>
                        <p className="text-slate-500 font-medium">Add expenses to map categories</p>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4 animate-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-xl font-bold tracking-tight">Analytics & Insights</h2>

            <div className="grid gap-6 md:grid-cols-5">
                <Card className="glass md:col-span-3 h-[420px] transition-shadow duration-300 dark:bg-[#161b2a]/60">
                    <CardHeader className="pb-4 border-b border-border/50">
                        <CardTitle className="text-lg font-bold">Income vs Expense Flow</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[340px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.9} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.4} />
                                    </linearGradient>
                                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.9} />
                                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.4} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: textColor, fontSize: 13, fontWeight: 600, fontFamily: 'Outfit, sans-serif' }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: textColor, fontSize: 12, fontWeight: 600 }}
                                    tickFormatter={(value) => `$${value >= 1000 ? (value / 1000).toFixed(1) + 'k' : value}`}
                                />
                                <Tooltip content={<CustomTooltip theme={theme} />} cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }} />
                                <Legend iconType="circle" wrapperStyle={{ fontSize: '13px', paddingTop: '15px', fontWeight: 600 }} />
                                <Bar dataKey="income" name="Income" fill="url(#colorIncome)" radius={[6, 6, 0, 0]} maxBarSize={45} />
                                <Bar dataKey="expense" name="Expense" fill="url(#colorExpense)" radius={[6, 6, 0, 0]} maxBarSize={45} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="glass md:col-span-2 h-[420px] transition-shadow duration-300 dark:bg-[#161b2a]/60">
                    <CardHeader className="pb-4 border-b border-border/50">
                        <CardTitle className="text-lg font-bold">Top Expenses Spread</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[340px] w-full flex items-center justify-center pt-4">
                        {categoryData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Tooltip content={<CustomTooltip theme={theme} />} />
                                    <Legend
                                        layout="horizontal"
                                        verticalAlign="bottom"
                                        align="center"
                                        iconType="circle"
                                        wrapperStyle={{ fontSize: '12.5px', paddingTop: '10px', fontWeight: 600, color: textColor }}
                                    />
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="45%"
                                        innerRadius={70}
                                        outerRadius={105}
                                        paddingAngle={3}
                                        dataKey="value"
                                        stroke={theme === 'dark' ? '#161b2a' : '#ffffff'}
                                        strokeWidth={4}
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <p className="text-slate-500 font-medium">No expenses recorded yet.</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
