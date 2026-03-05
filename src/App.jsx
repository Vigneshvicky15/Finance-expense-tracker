import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { TransactionProvider } from "./context/TransactionContext";
import { AppLayout } from "./components/AppLayout";
import { SummaryCards } from "./components/SummaryCards";
import { ChartsSection } from "./components/ChartsSection";
import { TransactionForm } from "./components/TransactionForm";
import { TransactionList } from "./components/TransactionList";

function Dashboard() {
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setActiveTab("dashboard");
    // Scroll to top where form is on mobile
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFormSuccess = () => {
    setEditingTransaction(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <h1 className="text-2xl font-bold tracking-tight mb-1">Dashboard</h1>
              <p className="text-slate-500 dark:text-slate-400">Welcome back! Here's an overview of your finances.</p>
            </div>

            <SummaryCards />

            <div className="grid gap-6 grid-cols-1 lg:grid-cols-3 xl:grid-cols-4">
              <div className="lg:col-span-1 xl:col-span-1 h-full animate-in" style={{ animationDelay: "0.1s" }}>
                <TransactionForm
                  existingTransaction={editingTransaction}
                  onSuccess={handleFormSuccess}
                />
              </div>
              <div className="lg:col-span-2 xl:col-span-3 h-[500px] lg:h-auto animate-in" style={{ animationDelay: "0.2s" }}>
                <TransactionList onEdit={handleEdit} />
              </div>
            </div>

            <ChartsSection />
          </div>
        );
      case "transactions":
        return (
          <div className="space-y-6 h-[calc(100vh-120px)] animate-in fade-in zoom-in-95 duration-300">
            <div>
              <h1 className="text-2xl font-bold tracking-tight mb-1">All Transactions</h1>
              <p className="text-slate-500 dark:text-slate-400">Manage and view your complete transaction history.</p>
            </div>
            <TransactionList onEdit={handleEdit} />
          </div>
        );
      case "reports":
        return (
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <h1 className="text-2xl font-bold tracking-tight mb-1">Financial Reports</h1>
              <p className="text-slate-500 dark:text-slate-400">Detailed analytics of your income and expenses.</p>
            </div>
            <SummaryCards />
            <ChartsSection />
          </div>
        );
      case "settings":
        return (
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <h1 className="text-2xl font-bold tracking-tight mb-1">Settings</h1>
              <p className="text-slate-500 dark:text-slate-400">Manage your account preferences and application settings.</p>
            </div>
            <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm glass">
              <h3 className="text-lg font-medium mb-4">Application Preferences</h3>
              <div className="space-y-4 max-w-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Dark Mode is enabled via Header toggle</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Data Storage</span>
                  <span className="text-xs text-slate-500 px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">Local Storage</span>
                </div>
              </div>
            </div>
            <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm glass border-danger/20">
              <h3 className="text-lg font-medium text-danger mb-2">Danger Zone</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Temporarily disabled to prevent accidental data loss.</p>
              <button disabled className="bg-danger/50 text-white px-4 py-2 rounded-md cursor-not-allowed">Reset All Data</button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <AppLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppLayout>
  );
}

function App() {
  return (
    <ThemeProvider>
      <TransactionProvider>
        <Dashboard />
      </TransactionProvider>
    </ThemeProvider>
  );
}

export default App;
