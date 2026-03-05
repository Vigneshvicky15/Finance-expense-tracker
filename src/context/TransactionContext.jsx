import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { TRANSACTION_TYPES } from "../lib/constants";

const TransactionContext = createContext();

export function TransactionProvider({ children }) {
    // Use custom hook to persist data to localStorage
    const [transactions, setTransactions] = useLocalStorage(
        "finance-tracker-transactions",
        []
    );

    const addTransaction = (transaction) => {
        setTransactions([
            { ...transaction, id: crypto.randomUUID() },
            ...transactions,
        ]);
    };

    const editTransaction = (id, updatedTransaction) => {
        setTransactions(
            transactions.map((t) =>
                t.id === id ? { ...t, ...updatedTransaction } : t
            )
        );
    };

    const deleteTransaction = (id) => {
        setTransactions(transactions.filter((t) => t.id !== id));
    };

    // Memoize aggregates to avoid recalculating on every render if transactions don't change
    const { totalIncome, totalExpense } = useMemo(() => {
        return transactions.reduce(
            (acc, curr) => {
                if (curr.type === TRANSACTION_TYPES.INCOME) {
                    acc.totalIncome += Number(curr.amount);
                } else if (curr.type === TRANSACTION_TYPES.EXPENSE) {
                    acc.totalExpense += Number(curr.amount);
                }
                return acc;
            },
            { totalIncome: 0, totalExpense: 0 }
        );
    }, [transactions]);

    const currentBalance = totalIncome - totalExpense;

    return (
        <TransactionContext.Provider
            value={{
                transactions,
                addTransaction,
                editTransaction,
                deleteTransaction,
                totalIncome,
                totalExpense,
                currentBalance,
            }}
        >
            {children}
        </TransactionContext.Provider>
    );
}

export const useTransactions = () => {
    const context = useContext(TransactionContext);
    if (context === undefined) {
        throw new Error("useTransactions must be used within a TransactionProvider");
    }
    return context;
};
