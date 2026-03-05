import { useState, useRef, useEffect } from "react";
import { Moon, Sun, Menu, Bell, Search, User, Settings, LogOut, CheckCircle2 } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export function Header({ onMenuClick }) {
    const { theme, toggleTheme } = useTheme();

    // State for popups
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const searchRef = useRef(null);
    const notifRef = useRef(null);
    const profileRef = useRef(null);

    // Close popups when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (searchRef.current && !searchRef.current.contains(event.target)) setIsSearchOpen(false);
            if (notifRef.current && !notifRef.current.contains(event.target)) setIsNotificationsOpen(false);
            if (profileRef.current && !profileRef.current.contains(event.target)) setIsProfileOpen(false);
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Placeholder Notifications
    const notifications = [
        { id: 1, title: "System Updated", time: "10 min ago", unread: true },
        { id: 2, title: "Monthly Goal Reached!", time: "2 hrs ago", unread: false },
        { id: 3, title: "New Feature available", time: "1 day ago", unread: false },
    ];

    return (
        <header className="sticky top-0 z-40 border-b border-white/20 dark:border-white/5 bg-white/40 dark:bg-[#0b0f19]/60 backdrop-blur-2xl">
            <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 relative">
                <div className="flex items-center gap-2">
                    <button
                        onClick={onMenuClick}
                        className="p-2 hover:bg-white/20 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary rounded-lg lg:hidden transition-colors"
                    >
                        <Menu size={20} />
                    </button>
                    {/* Only show TrackMint on mobile when sidebar is hidden */}
                    <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent lg:hidden ml-2">TrackMint</h1>
                </div>

                <div className="flex items-center gap-2 sm:gap-4">
                    {/* Search Section */}
                    <div className="relative" ref={searchRef}>
                        <button
                            onClick={() => { setIsSearchOpen(!isSearchOpen); setIsNotificationsOpen(false); setIsProfileOpen(false); }}
                            className="p-2 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors hover:bg-white/20 dark:hover:bg-white/5 rounded-lg"
                        >
                            <Search size={20} />
                        </button>

                        {isSearchOpen && (
                            <div className="absolute right-0 top-full mt-2 w-wk sm:w-80 rounded-xl glass border border-white/20 dark:border-white/10 shadow-glass overflow-hidden animate-in">
                                <div className="p-3">
                                    <div className="relative">
                                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="text"
                                            placeholder="Search transactions, reports..."
                                            className="w-full pl-9 pr-4 py-2 bg-slate-100 dark:bg-[#161b2a] border border-slate-200 dark:border-slate-800 rounded-lg text-sm focus:outline-none focus:border-primary/50 text-slate-900 dark:text-white"
                                            autoFocus
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Notifications Section */}
                    <div className="relative" ref={notifRef}>
                        <button
                            onClick={() => { setIsNotificationsOpen(!isNotificationsOpen); setIsSearchOpen(false); setIsProfileOpen(false); }}
                            className="p-2 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors relative hover:bg-white/20 dark:hover:bg-white/5 rounded-lg"
                        >
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full animate-pulse-slow"></span>
                        </button>

                        {isNotificationsOpen && (
                            <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 rounded-xl glass border border-white/20 dark:border-white/10 shadow-glass overflow-hidden animate-in flex flex-col">
                                <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-white/50 dark:bg-[#161b2a]/50">
                                    <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
                                    <span className="text-xs text-primary cursor-pointer hover:underline">Mark all read</span>
                                </div>
                                <div className="max-h-80 overflow-y-auto">
                                    {notifications.map((notif) => (
                                        <div key={notif.id} className="p-4 border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-[#161b2a] cursor-pointer transition-colors flex gap-3">
                                            <div className="mt-1">
                                                <div className={`w-2 h-2 rounded-full ${notif.unread ? 'bg-primary' : 'bg-transparent'}`}></div>
                                            </div>
                                            <div>
                                                <p className={`text-sm ${notif.unread ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>{notif.title}</p>
                                                <p className="text-xs text-slate-500 mt-1">{notif.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button className="p-3 text-sm text-center font-medium text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary hover:bg-slate-50 dark:hover:bg-[#161b2a] transition-colors">
                                    View All
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="p-2 hover:bg-white/20 dark:hover:bg-white/5 rounded-lg transition-colors border border-transparent hover:border-white/20 hidden sm:block"
                        title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                    >
                        {theme === "light" ? (
                            <Moon size={20} className="text-slate-600 hover:text-primary transition-colors" />
                        ) : (
                            <Sun size={20} className="text-yellow-400 hover:text-yellow-300 transition-colors drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
                        )}
                    </button>

                    {/* Profile Section */}
                    <div className="relative" ref={profileRef}>
                        <div
                            onClick={() => { setIsProfileOpen(!isProfileOpen); setIsSearchOpen(false); setIsNotificationsOpen(false); }}
                            className="w-9 h-9 sm:w-10 sm:h-10 ml-2 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 p-[2px] cursor-pointer hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] transition-shadow active:scale-95 transform"
                        >
                            <img src="https://ui-avatars.com/api/?name=User&background=0b0f19&color=00f2fe" alt="Profile" className="w-full h-full rounded-full border border-white dark:border-slate-800" />
                        </div>

                        {isProfileOpen && (
                            <div className="absolute right-0 top-full mt-2 w-64 rounded-xl glass border border-white/20 dark:border-white/10 shadow-glass overflow-hidden animate-in">
                                <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center bg-white/50 dark:bg-[#161b2a]/50">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 p-[3px] mb-3">
                                        <img src="https://ui-avatars.com/api/?name=User&background=0b0f19&color=00f2fe" alt="Profile" className="w-full h-full rounded-full border-2 border-white dark:border-slate-800" />
                                    </div>
                                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Pro User</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
                                        <CheckCircle2 size={14} className="text-success" /> TrackMint Premium
                                    </p>
                                </div>
                                <div className="p-2">
                                    <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#161b2a] rounded-lg transition-colors text-left">
                                        <User size={18} className="text-slate-400" /> My Profile
                                    </button>
                                    <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#161b2a] rounded-lg transition-colors text-left">
                                        <Settings size={18} className="text-slate-400" /> Account Settings
                                    </button>

                                    {/* Mobile Theme Toggle inside profile */}
                                    <button
                                        onClick={toggleTheme}
                                        className="sm:hidden w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#161b2a] rounded-lg transition-colors text-left"
                                    >
                                        {theme === "light" ? <Moon size={18} className="text-slate-400" /> : <Sun size={18} className="text-yellow-400" />}
                                        {theme === "light" ? "Dark Mode" : "Light Mode"}
                                    </button>

                                    <div className="my-1 border-t border-slate-200 dark:border-slate-800"></div>
                                    <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-danger hover:bg-danger/10 rounded-lg transition-colors text-left">
                                        <LogOut size={18} /> Sign Out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
