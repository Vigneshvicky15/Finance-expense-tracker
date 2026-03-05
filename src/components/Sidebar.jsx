import { LayoutDashboard, ArrowLeftRight, PieChart, Settings, X, Wallet } from "lucide-react";
import { cn } from "../lib/utils";

const NAV_ITEMS = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
    { id: "reports", label: "Reports", icon: PieChart },
    { id: "settings", label: "Settings", icon: Settings },
];

export function Sidebar({ isOpen, onClose, activeTab = "dashboard", onTabChange }) {
    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar sidebar */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-[240px] transform bg-white dark:bg-slate-900 border-r border-border transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:block",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="flex h-16 items-center justify-between px-6 border-b border-border">
                    <div className="flex items-center gap-2">
                        <Wallet className="h-6 w-6 text-primary" />
                        <span className="text-xl font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                            TrackMint
                        </span>
                    </div>
                    <button
                        onClick={onClose}
                        className="md:hidden p-2 -mr-2 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="p-4 space-y-2">
                    {NAV_ITEMS.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                if (onTabChange) onTabChange(item.id);
                                if (window.innerWidth < 768) onClose(); // Auto-close on mobile
                            }}
                            className={cn(
                                "flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-slate-100 dark:hover:bg-slate-800",
                                activeTab === item.id
                                    ? "bg-primary/10 text-primary hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30"
                                    : "text-slate-600 dark:text-slate-400"
                            )}
                        >
                            <item.icon size={20} />
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="absolute bottom-4 left-4 right-4 p-4 glass rounded-xl text-xs text-center">
                    <p className="font-semibold mb-1">TrackMint Pro</p>
                    <p className="text-slate-500 dark:text-slate-400 mb-3">Upgrade for premium features</p>
                    <button className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90 transition-colors">
                        Upgrade
                    </button>
                </div>
            </aside>
        </>
    );
}
