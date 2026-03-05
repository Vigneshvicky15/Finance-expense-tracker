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
import { useTransactions } from "../../context/TransactionContext";
import { useTheme } from "../../context/ThemeContext";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { TRANSACTION_TYPES } from "../../lib/constants";
import { motion } from "framer-motion";

// Brand Neons and Pastels Array
const COLORS = [
    "#00f2fe", "#4facfe", "#f43f5e", "#f59e0b",
    "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"
];

// Helper to group by month
const groupByMonth = (transactions) => {
    const grouped = transactions.reduce((acc, curr) => {
        // Format "Jan 23"
        const date = new Date(curr.date);
        const monthYear = date.toLocaleDateString("en-US", { month: "short", year: "2-digit" });

        if (!acc[monthYear]) {
            acc[monthYear] = { name: monthYear, income: 0, expense: 0, sortKey: `${date.getFullYear()}-${date.getMonth()}` };
        }

        if (curr.type === TRANSACTION_TYPES.INCOME) {
            acc[monthYear].income += Number(curr.amount);
        } else {
            acc[monthYear].expense += Number(curr.amount);
        }

        return acc;
    }, {});

    // Convert to array and sort chronologically
    return Object.values(grouped).sort((a, b) => a.sortKey.localeCompare(b.sortKey)).slice(-6); // Last 6 months
};

// Helper to group expenses by category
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
        .slice(0, 5); // Top 5 categories
};

const CustomTooltip = ({ active, payload, label, theme }) => {
    if (active && payload && payload.length) {
        return (
            <div className={`p-3 rounded-lg border shadow-xl backdrop-blur-md ${theme === 'dark' ? 'bg-slate-900/90 border-slate-700/50 text-white' : 'bg-white/90 border-slate-200 text-slate-800'}`}>
                <p className="font-semibold mb-1">{label}</p>
                {payload.map((entry, index) => (
                    <p key={index} style={{ color: entry.color }} className="text-sm font-medium">
                        {entry.name}: ${entry.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                ))}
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
    const incomeBarColor = theme === "dark" ? "#10b981" : "#10b981";
    const expenseBarColor = theme === "dark" ? "#f43f5e" : "#ef4444";

    if (transactions.length === 0) {
        return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight">Analytics & Insights</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    <Card className="glass h-80 flex flex-col items-center justify-center p-6 text-center border-dashed border-2">
                        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <p className="text-slate-500 font-medium">Add transactions to visualize cashflow</p>
                    </Card>
                    <Card className="glass h-80 flex flex-col items-center justify-center p-6 text-center border-dashed border-2">
                        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                            </svg>
                        </div>
                        <p className="text-slate-500 font-medium">Add expenses to map categories</p>
                    </Card>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight">Analytics & Insights</h2>

            <div className="grid gap-6 md:grid-cols-5">
                {/* Monthly Bar Chart */}
                <Card className="glass md:col-span-3 h-[380px] hover:shadow-lg transition-shadow duration-300">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-bold">Income vs Expense</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px] w-full mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: textColor, fontSize: 13, fontWeight: 500 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: textColor, fontSize: 12, fontWeight: 500 }}
                                    tickFormatter={(value) => `$${value >= 1000 ? (value / 1000).toFixed(1) + 'k' : value}`}
                                />
                                <Tooltip content={<CustomTooltip theme={theme} />} cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }} />
                                <Legend iconType="circle" wrapperStyle={{ fontSize: '13px', paddingTop: '15px', fontWeight: 500 }} />
                                <Bar dataKey="income" name="Income" fill={incomeBarColor} radius={[6, 6, 0, 0]} maxBarSize={45} />
                                <Bar dataKey="expense" name="Expense" fill={expenseBarColor} radius={[6, 6, 0, 0]} maxBarSize={45} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Expense Category Pie Chart */}
                <Card className="glass md:col-span-2 h-[380px] hover:shadow-lg transition-shadow duration-300">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-bold">Top Expenses</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px] w-full flex items-center justify-center">
                        {categoryData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Tooltip content={<CustomTooltip theme={theme} />} />
                                    <Legend
                                        layout="horizontal"
                                        verticalAlign="bottom"
                                        align="center"
                                        iconType="circle"
                                        wrapperStyle={{ fontSize: '12px', paddingTop: '10px', fontWeight: 500 }}
                                    />
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="45%"
                                        innerRadius={65}
                                        outerRadius={95}
                                        paddingAngle={3}
                                        dataKey="value"
                                        stroke={theme === 'dark' ? '#0b0f19' : '#ffffff'}
                                        strokeWidth={3}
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
        </motion.div>
    );
}
