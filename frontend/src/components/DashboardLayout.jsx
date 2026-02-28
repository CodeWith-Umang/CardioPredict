import React, { useState, useEffect, useRef } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { LayoutDashboard, Users, Activity, Settings as SettingsIcon, LogOut, ChevronDown, User, HeartPulse, Menu, X, Heart } from 'lucide-react';
import { Button } from './ui/Button';
import HeartParticles from './ui/HeartParticles';

export default function DashboardLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const dropdownRef = useRef(null);
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const isAdmin = user.role === 'admin';

    // Handle scroll shadow
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menus on route change or click outside
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsUserMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsUserMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    const navLinks = [
        { name: 'Dashboard', path: '/dashboard/prediction', icon: <HeartPulse className="w-4 h-4 mr-2" />, show: true },
        { name: 'Patients', path: '/dashboard/patients', icon: <Users className="w-4 h-4 mr-2" />, show: isAdmin },
        { name: 'Model Analytics', path: '/dashboard/analytics', icon: <Activity className="w-4 h-4 mr-2" />, show: true },
        { name: 'Settings', path: '/dashboard/settings', icon: <SettingsIcon className="w-4 h-4 mr-2" />, show: isAdmin },
    ].filter(link => link.show);

    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300 flex flex-col relative overflow-x-hidden">

            {/* Universal Background Orbs - Medical Theme */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[20%] left-[20%] w-[60%] h-[60%] flex items-center justify-center opacity-5 mix-blend-screen">
                    <Heart className="text-primary w-full h-full animate-pulse-glow" fill="currentColor" />
                </div>
                <HeartParticles count={15} />
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] mix-blend-screen" />
                <div className="absolute top-[40%] right-[-10%] w-[40%] h-[50%] rounded-full bg-primary-hover/10 blur-[130px] mix-blend-screen" />
                <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[40%] rounded-full bg-accent/5 blur-[150px] mix-blend-screen" />
            </div>

            {/* Top Navbar */}
            <header className={`border-b transition-all duration-300 fixed top-0 left-0 w-full z-[100] ${isScrolled
                ? 'border-primary/20 bg-background/95 backdrop-blur-xl shadow-md shadow-black/5 dark:shadow-black/20'
                : 'border-primary/5 bg-background/60 backdrop-blur-md shadow-sm dark:shadow-primary/5'
                }`}>
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">

                    <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-primary to-primary-hover rounded-xl flex items-center justify-center shadow-lg shadow-primary/30 relative overflow-hidden">
                            <HeartPulse className="w-5 h-5 text-white animate-pulse" />
                        </div>
                        <span className="font-heading font-black text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-primary hidden sm:block">CardioPrediction</span>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center space-x-1">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link key={link.name} to={link.path}>
                                    <Button
                                        variant={isActive ? "secondary" : "ghost"}
                                        size="sm"
                                        className={`flex items-center ${isActive ? 'bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                                    >
                                        {link.icon}
                                        {link.name}
                                    </Button>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="flex items-center space-x-4">
                        <div className="relative hidden sm:block" ref={dropdownRef}>
                            <div
                                className="flex items-center space-x-3 cursor-pointer group px-3 py-1.5 rounded-full hover:bg-muted/50 transition-colors"
                                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                            >
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary/20 to-primary/40 border-2 border-background flex items-center justify-center overflow-hidden">
                                    <User className="w-4 h-4 text-primary" />
                                </div>
                                <div className="hidden md:block text-left">
                                    <p className="text-sm font-semibold leading-none text-foreground font-sans">{user.name || 'Provider'}</p>
                                    <p className="text-[10px] text-primary/80 mt-1 uppercase tracking-wider font-semibold">{user.role || 'Cardiologist'}</p>
                                </div>
                                <ChevronDown className={`w-4 h-4 text-muted-foreground group-hover:text-primary transition-transform duration-300 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                            </div>

                            {/* Dropdown Menu */}
                            {isUserMenuOpen && (
                                <div className="absolute right-0 mt-3 w-56 rounded-2xl bg-card border border-border/50 shadow-2xl p-2 animate-in fade-in slide-in-from-top-4 duration-200 z-50 overflow-hidden">
                                    <div className="px-3 py-2 border-b border-border/50 mb-2">
                                        <p className="text-sm font-bold text-foreground">{user.name || 'Provider'}</p>
                                        <p className="text-xs text-muted-foreground">{user.email || 'provider@hospital.org'}</p>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        {isAdmin && (
                                            <>
                                                <Link to="/dashboard/settings" className="flex items-center px-3 py-2 text-sm font-medium rounded-xl hover:bg-primary/10 hover:text-primary transition-colors text-foreground group">
                                                    <SettingsIcon className="w-4 h-4 mr-3 text-muted-foreground group-hover:text-primary transition-colors" />
                                                    Account Settings
                                                </Link>
                                                <Link to="/dashboard/patients" className="flex items-center px-3 py-2 text-sm font-medium rounded-xl hover:bg-primary/10 hover:text-primary transition-colors text-foreground group">
                                                    <Users className="w-4 h-4 mr-3 text-muted-foreground group-hover:text-primary transition-colors" />
                                                    Patient Roster
                                                </Link>
                                            </>
                                        )}
                                        <div className="h-px bg-border/50 my-1"></div>
                                        <button onClick={handleLogout} className="flex items-center px-3 py-2 text-sm font-medium rounded-xl hover:bg-destructive/10 hover:text-destructive transition-colors text-destructive group w-full text-left">
                                            <LogOut className="w-4 h-4 mr-3 text-destructive/70 group-hover:text-destructive transition-colors" />
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="h-6 w-px bg-border mx-1 hidden md:block"></div>

                        {/* Mobile Menu Toggle */}
                        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </Button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <div className="md:hidden border-t border-border/50 bg-background absolute w-full py-4 px-4 shadow-xl flex flex-col space-y-2 animate-in slide-in-from-top-2 duration-200">
                        <div className="flex items-center space-x-3 mb-4 p-2 bg-muted/30 rounded-lg">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-200 to-slate-400 flex items-center justify-center">
                                <User className="w-5 h-5 text-slate-700" />
                            </div>
                            <div>
                                <p className="text-sm font-medium">{user.name || 'Provider'}</p>
                                <p className="text-xs text-muted-foreground">{user.role || 'Cardiologist'}</p>
                            </div>
                        </div>
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link key={link.name} to={link.path} className={`flex items-center p-3 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted'}`}>
                                    {link.icon}
                                    {link.name}
                                </Link>
                            );
                        })}
                        <Button variant="destructive" className="w-full mt-4 justify-start" onClick={handleLogout}>
                            <LogOut className="w-4 h-4 mr-2" />
                            Sign Out
                        </Button>
                    </div>
                )}
            </header>

            {/* Main Content Area (Dynamic based on Route) */}
            <main className="flex-1 container mx-auto px-4 pt-20 py-8 relative z-10 max-w-7xl">
                <Outlet />
            </main>

        </div>
    );
}
