import { ArrowDownIcon, ArrowUpIcon, Wallet } from "lucide-react";
import { Card, CardContent } from "../ui/Card";
import { useTransactions } from "../../context/TransactionContext";
import { formatCurrency } from "../../lib/utils";
import { useCountUp } from "../../hooks/useCountUp";
import { motion } from "framer-motion";

function AnimatedCounter({ value, prefix = "" }) {
    const count = useCountUp(value, 1500);
    return <span>{formatCurrency(count)}</span>;
}

export function SummaryCards() {
    const { totalIncome, totalExpense, currentBalance } = useTransactions();

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                duration: 0.5,
                ease: "easeOut"
            }
        })
    };

    return (
        <div className="grid gap-6 md:grid-cols-3">
            <motion.div custom={0} initial="hidden" animate="visible" variants={cardVariants}>
                <Card className="glass glass-panel overflow-hidden border-t border-t-blue-500/50 hover:border-blue-400 group dark:bg-slate-900/40 relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full filter blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <CardContent className="p-6 relative z-10">
                        <div className="flex items-center justify-between space-y-0 pb-2">
                            <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 tracking-wide uppercase">Total Balance</h3>
                            <div className="h-10 w-10 rounded-xl bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 border border-blue-200 dark:border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                                <Wallet className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                        </div>
                        <div className="text-4xl font-extrabold tracking-tight mt-2 text-slate-900 dark:text-white">
                            <AnimatedCounter value={currentBalance} />
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">
                            Across all accounts
                        </p>
                    </CardContent>
                </Card>
            </motion.div>

            <motion.div custom={1} initial="hidden" animate="visible" variants={cardVariants}>
                <Card className="glass glass-panel overflow-hidden border-t border-t-emerald-500/50 hover:border-emerald-400 group dark:bg-slate-900/40 relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full filter blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <CardContent className="p-6 relative z-10">
                        <div className="flex items-center justify-between space-y-0 pb-2">
                            <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 tracking-wide uppercase">Total Income</h3>
                            <div className="h-10 w-10 rounded-xl bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 border border-emerald-200 dark:border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                                <ArrowUpIcon className="h-5 w-5 text-success" />
                            </div>
                        </div>
                        <div className="text-4xl font-extrabold tracking-tight mt-2 text-slate-900 dark:text-white">
                            <AnimatedCounter value={totalIncome} />
                        </div>
                        <p className="text-xs text-success flex items-center mt-2 font-medium">
                            <ArrowUpIcon className="mr-1 h-3 w-3" />
                            +{(totalIncome * 0.12).toFixed(2)}% from last month
                        </p>
                    </CardContent>
                </Card>
            </motion.div>

            <motion.div custom={2} initial="hidden" animate="visible" variants={cardVariants}>
                <Card className="glass glass-panel overflow-hidden border-t border-t-rose-500/50 hover:border-rose-400 group dark:bg-slate-900/40 relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full filter blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <CardContent className="p-6 relative z-10">
                        <div className="flex items-center justify-between space-y-0 pb-2">
                            <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 tracking-wide uppercase">Total Expenses</h3>
                            <div className="h-10 w-10 rounded-xl bg-rose-100 dark:bg-rose-500/10 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 border border-rose-200 dark:border-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.2)]">
                                <ArrowDownIcon className="h-5 w-5 text-danger" />
                            </div>
                        </div>
                        <div className="text-4xl font-extrabold tracking-tight mt-2 text-slate-900 dark:text-white">
                            <AnimatedCounter value={totalExpense} />
                        </div>
                        <p className="text-xs text-danger flex items-center mt-2 font-medium">
                            <ArrowDownIcon className="mr-1 h-3 w-3" />
                            {(totalExpense > 0 ? -2.4 : 0).toFixed(1)}% from last month
                        </p>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
