import { useState, useEffect } from "react";
import { useTransactions } from "../context/TransactionContext";
import { Button } from "./Button";
import { Input } from "./Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./Card";
import { TRANSACTION_TYPES, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "../lib/constants";
import { PlusCircle } from "lucide-react";

export function TransactionForm({ existingTransaction = null, onSuccess }) {
    const { addTransaction, editTransaction } = useTransactions();

    const [formData, setFormData] = useState({
        type: TRANSACTION_TYPES.EXPENSE,
        amount: "",
        category: EXPENSE_CATEGORIES[0],
        date: new Date().toISOString().split("T")[0],
        description: "",
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (existingTransaction) {
            setFormData(existingTransaction);
        }
    }, [existingTransaction]);

    const categories =
        formData.type === TRANSACTION_TYPES.INCOME
            ? INCOME_CATEGORIES
            : EXPENSE_CATEGORIES;

    // Handle type change and reset category to first valid option
    const handleTypeChange = (e) => {
        const type = e.target.value;
        setFormData({
            ...formData,
            type,
            category: type === TRANSACTION_TYPES.INCOME ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0],
        });
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.amount || isNaN(formData.amount) || Number(formData.amount) <= 0) {
            newErrors.amount = "Please enter a valid positive amount";
        }
        if (!formData.description.trim()) {
            newErrors.description = "Description is required";
        }
        if (!formData.date) {
            newErrors.date = "Date is required";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            if (existingTransaction) {
                editTransaction(existingTransaction.id, {
                    ...formData,
                    amount: Number(formData.amount),
                });
            } else {
                addTransaction({
                    ...formData,
                    amount: Number(formData.amount),
                });
            }

            // Reset if adding new
            if (!existingTransaction) {
                setFormData({
                    type: TRANSACTION_TYPES.EXPENSE,
                    amount: "",
                    category: EXPENSE_CATEGORIES[0],
                    date: new Date().toISOString().split("T")[0],
                    description: "",
                });
            }

            if (onSuccess) onSuccess();
        }
    };

    return (
        <Card className="glass h-full">
            <CardHeader>
                <CardTitle>{existingTransaction ? "Edit Transaction" : "Add New Transaction"}</CardTitle>
                <CardDescription>
                    {existingTransaction ? "Update details below" : "Enter details for your new income or expense"}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2 col-span-2 sm:col-span-1">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                Type
                            </label>
                            <select
                                className="flex h-10 w-full rounded-md border border-input bg-transparent dark:bg-slate-900 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-slate-100"
                                value={formData.type}
                                onChange={handleTypeChange}
                            >
                                <option value={TRANSACTION_TYPES.INCOME} className="dark:bg-slate-800">Income 📈</option>
                                <option value={TRANSACTION_TYPES.EXPENSE} className="dark:bg-slate-800">Expense 📉</option>
                            </select>
                        </div>

                        <div className="space-y-2 col-span-2 sm:col-span-1">
                            <label className="text-sm font-medium leading-none">
                                Category
                            </label>
                            <select
                                className="flex h-10 w-full rounded-md border border-input bg-transparent dark:bg-slate-900 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-slate-100"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            >
                                {categories.map((category) => (
                                    <option key={category} value={category} className="dark:bg-slate-800">
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none">Amount</label>
                        <div className="relative">
                            <span className="absolute left-3 top-2.5 text-slate-500">$</span>
                            <Input
                                type="number"
                                step="0.01"
                                min="0"
                                placeholder="0.00"
                                className="pl-7"
                                value={formData.amount}
                                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                error={errors.amount}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none">Date</label>
                        <Input
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            error={errors.date}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none">Description</label>
                        <Input
                            placeholder="e.g., Groceries, Salary, Rent"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            error={errors.description}
                        />
                    </div>

                    <Button type="submit" className="w-full mt-2">
                        {existingTransaction ? (
                            "Save Changes"
                        ) : (
                            <>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add Transaction
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
