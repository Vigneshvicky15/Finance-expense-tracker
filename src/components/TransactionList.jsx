import { useState, useMemo } from "react";
import { useTransactions } from "../context/TransactionContext";
import { Card, CardContent, CardHeader, CardTitle } from "./Card";
import { Button } from "./Button";
import { Input } from "./Input";
import { TRANSACTION_TYPES, ALL_CATEGORIES } from "../lib/constants";
import { formatCurrency, formatDate } from "../lib/utils";
import { Search, Filter, Trash2, Edit2, ArrowDownIcon, ArrowUpIcon, Inbox } from "lucide-react";

export function TransactionList({ onEdit }) {
    const { transactions, deleteTransaction } = useTransactions();
    const [searchTerm, setSearchTerm] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [categoryFilter, setCategoryFilter] = useState("all");

    const filteredTransactions = useMemo(() => {
        return transactions
            .filter((t) => {
                const matchesSearch = t.description
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase());
                const matchesType = typeFilter === "all" || t.type === typeFilter;
                const matchesCategory =
                    categoryFilter === "all" || t.category === categoryFilter;
                return matchesSearch && matchesType && matchesCategory;
            })
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    }, [transactions, searchTerm, typeFilter, categoryFilter]);

    return (
        <Card className="glass h-full flex flex-col">
            <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <CardTitle>Recent Transactions</CardTitle>
                    <div className="flex items-center gap-2">
                        <div className="relative w-full sm:w-48">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                            <Input
                                placeholder="Search..."
                                className="pl-8 h-9 rounded-full"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="flex gap-2">
                            <select
                                className="h-9 rounded-md border border-input bg-transparent dark:bg-slate-900 px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary dark:text-slate-100"
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                            >
                                <option value="all" className="dark:bg-slate-800">All Types</option>
                                <option value={TRANSACTION_TYPES.INCOME} className="dark:bg-slate-800">Income</option>
                                <option value={TRANSACTION_TYPES.EXPENSE} className="dark:bg-slate-800">Expense</option>
                            </select>

                            <select
                                className="h-9 rounded-md border border-input bg-transparent dark:bg-slate-900 px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary hidden sm:block dark:text-slate-100"
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                            >
                                <option value="all" className="dark:bg-slate-800">All Categories</option>
                                {ALL_CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat} className="dark:bg-slate-800">
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="flex-1 overflow-hidden flex flex-col">
                {filteredTransactions.length === 0 ? (
                    <div className="flex flex-col items-center justify-center flex-1 py-12 text-center animate-in">
                        <div className="h-16 w-16 mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                            <Inbox className="h-8 w-8 text-slate-400" />
                        </div>
                        <h3 className="text-lg font-medium">No transactions found</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-[250px] mt-1">
                            {transactions.length === 0
                                ? "You haven't added any transactions yet. Add one to get started!"
                                : "No transactions match your current filters. Try changing them."}
                        </p>
                    </div>
                ) : (
                    <div className="overflow-y-auto pr-2 pb-2 space-y-3 -mr-2">
                        {filteredTransactions.map((transaction, i) => (
                            <div
                                key={transaction.id}
                                className="group flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 rounded-lg border bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 transition-colors shadow-sm animate-in"
                                style={{ animationDelay: `${i * 0.05}s` }}
                            >
                                <div className="flex items-center gap-4 w-full sm:w-auto">
                                    <div
                                        className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${transaction.type === TRANSACTION_TYPES.INCOME
                                            ? "bg-green-100 text-green-600 dark:bg-green-900/30"
                                            : "bg-red-100 text-red-600 dark:bg-red-900/30"
                                            }`}
                                    >
                                        {transaction.type === TRANSACTION_TYPES.INCOME ? (
                                            <ArrowUpIcon className="h-5 w-5" />
                                        ) : (
                                            <ArrowDownIcon className="h-5 w-5" />
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0 pr-4">
                                        <p className="font-medium truncate">{transaction.description}</p>
                                        <div className="flex items-center text-xs text-slate-500 gap-2 mt-0.5">
                                            <span className="bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded">
                                                {transaction.category}
                                            </span>
                                            <span>•</span>
                                            <span>{formatDate(transaction.date)}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between w-full sm:w-auto mt-3 sm:mt-0">
                                    <span
                                        className={`font-semibold text-lg sm:mr-4 ${transaction.type === TRANSACTION_TYPES.INCOME
                                            ? "text-success"
                                            : "text-foreground"
                                            }`}
                                    >
                                        {transaction.type === TRANSACTION_TYPES.INCOME ? "+" : "-"}
                                        {formatCurrency(transaction.amount)}
                                    </span>

                                    <div className="flex opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity gap-1">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-slate-500 hover:text-primary"
                                            onClick={() => onEdit(transaction)}
                                            title="Edit transaction"
                                        >
                                            <Edit2 size={16} />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-slate-500 hover:text-danger hover:bg-red-50 dark:hover:bg-red-900/20"
                                            onClick={() => deleteTransaction(transaction.id)}
                                            title="Delete transaction"
                                        >
                                            <Trash2 size={16} />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
