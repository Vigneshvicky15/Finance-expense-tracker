export const TRANSACTION_TYPES = {
    INCOME: "income",
    EXPENSE: "expense",
};

export const INCOME_CATEGORIES = [
    "Salary",
    "Freelance",
    "Investments",
    "Business",
    "Other Income",
];

export const EXPENSE_CATEGORIES = [
    "Housing",
    "Food & Dining",
    "Transportation",
    "Utilities",
    "Insurance",
    "Medical",
    "Savings & Investments",
    "Personal Care",
    "Entertainment",
    "Education",
    "Miscellaneous",
];

export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];
