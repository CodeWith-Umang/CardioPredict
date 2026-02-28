import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { Mail, Lock, CheckCircle, Moon, Sun, HeartPulse } from 'lucide-react';
import ECGLine from './ui/ECGLine';
import HeartParticles from './ui/HeartParticles';
import api from '../lib/axios';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState('');
    const [success, setSuccess] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    const navigate = useNavigate();

    // Initialize theme from system preference or local storage
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            setIsDarkMode(true);
            document.documentElement.classList.add('dark');
        } else {
            setIsDarkMode(false);
            document.documentElement.classList.remove('dark');
        }

        // Check if already logged in
        if (localStorage.getItem('token')) {
            navigate('/dashboard');
        }
    }, [navigate]);

    const toggleTheme = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
        setIsDarkMode(!isDarkMode);
    };

    const validate = () => {
        const newErrors = {};
        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email address is invalid';
        }
        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError('');
        setSuccess(false);

        if (!validate()) return;

        setLoading(true);

        try {
            const response = await api.post('/login', { email, password });

            // Store token
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));

            setSuccess(true);
            setTimeout(() => {
                navigate('/dashboard');
            }, 1000);

        } catch (err) {
            setServerError(err.response?.data?.message || 'Failed to connect to the server. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex flex-col md:flex-row items-center justify-center bg-background relative overflow-hidden transition-colors duration-500">

            {/* Heart Particles Animation */}
            <HeartParticles count={25} />

            {/* Abstract Background Elements for Medical/Premium feel */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] mix-blend-screen" />
                <div className="absolute top-[40%] right-[-10%] w-[40%] h-[60%] rounded-full bg-primary-hover/10 blur-[100px] mix-blend-screen" />
                <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[40%] rounded-full bg-accent/5 blur-[120px] mix-blend-screen" />
            </div>

            <button
                onClick={toggleTheme}
                className="absolute top-6 right-6 p-3 rounded-full glass-card hover:bg-white/40 dark:hover:bg-black/40 transition-all hover:scale-105 z-50 text-foreground shadow-lg dark:shadow-primary/20"
                aria-label="Toggle theme"
            >
                {isDarkMode ? <Sun className="w-5 h-5 text-accent" /> : <Moon className="w-5 h-5 text-primary" />}
            </button>

            {/* Left Side Branding / Hero (Desktop only) */}
            <div className="hidden md:flex flex-col justify-center items-start w-1/2 min-h-screen px-12 lg:px-24 mb-16 relative z-10 space-y-8">
                <div className="inline-flex items-center justify-center space-x-3 bg-card px-5 py-2.5 rounded-full border border-primary/20 shadow-md">
                    <HeartPulse className="w-5 h-5 text-primary animate-pulse" />
                    <span className="text-sm font-semibold tracking-wide uppercase text-primary">Advanced Cardiology AI</span>
                </div>

                <h1 className="text-5xl lg:text-7xl font-heading font-black tracking-tight text-foreground leading-tight drop-shadow-sm">
                    Precision in <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent relative inline-block">
                        Every Beat.
                        <div className="absolute bottom-[-10px] left-0 w-full h-[3px] bg-gradient-to-r from-primary to-transparent" />
                    </span>
                </h1>

                <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                    Empowering medical professionals with AI-driven insights for cardiovascular health and disease prediction. Trust in technology, care in every decision.
                </p>

                {/* ECG Line visual */}
                <div className="w-full max-w-md pt-4">
                    <ECGLine />
                </div>
            </div>

            {/* Right Side Login Form */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-4 z-10">
                <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl glass-card relative mt-16 md:mt-0 border border-primary/10 shadow-2xl dark:shadow-primary/10 transition-transform duration-300">

                    <div className="flex flex-col space-y-3 text-center mb-10 md:hidden">
                        <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-hover rounded-2xl mx-auto flex items-center justify-center mb-2 shadow-lg shadow-primary/40 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
                            <HeartPulse className="w-7 h-7 text-white" />
                        </div>
                        <h1 className="text-3xl font-heading font-black tracking-tight text-foreground drop-shadow-sm">
                            CardioPrediction
                        </h1>
                        <p className="text-sm text-muted-foreground px-4">
                            AI-Driven Cardiac Health Analytics
                        </p>
                    </div>

                    <div className="hidden md:flex flex-col space-y-2 text-center mb-8">
                        <h2 className="text-2xl font-heading font-bold tracking-tight text-foreground">
                            Provider Portal
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Secure access to patient analytics
                        </p>
                    </div>

                    {success ? (
                        <div className="flex flex-col items-center justify-center space-y-5 py-10 animate-in fade-in zoom-in duration-500">
                            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-2 relative">
                                <div className="absolute inset-0 rounded-full border-4 border-primary/30 animate-ping"></div>
                                <CheckCircle className="w-10 h-10 text-primary drop-shadow-md" />
                            </div>
                            <h2 className="text-xl font-bold text-foreground">Authentication Verified</h2>
                            <p className="text-sm text-muted-foreground text-center animate-pulse">
                                Initializing secure session...
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">

                            {serverError && (
                                <div className="p-4 text-sm font-medium rounded-xl bg-destructive/10 text-destructive border border-destructive/20 flex items-center">
                                    <span className="mr-2">⚠️</span> {serverError}
                                </div>
                            )}

                            <div className="space-y-5">
                                <div className="space-y-2 relative group">
                                    <Label htmlFor="email" className="text-xs uppercase tracking-wider font-semibold text-muted-foreground ml-1">Medical ID / Email</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="provider@hospital.org"
                                            className="pl-12 h-12 bg-background/50 border-white/20 dark:border-white/10 focus:ring-primary focus:border-primary rounded-xl"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            error={errors.email}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 relative group">
                                    <div className="flex items-center justify-between ml-1">
                                        <Label htmlFor="password" className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Secure Password</Label>
                                        <a href="#" className="text-xs font-semibold text-primary hover:text-primary-hover hover:underline underline-offset-4 transition-colors">
                                            Reset Access
                                        </a>
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            id="password"
                                            type="password"
                                            placeholder="••••••••"
                                            className="pl-12 h-12 bg-background/50 border-white/20 dark:border-white/10 focus:ring-primary focus:border-primary rounded-xl"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            error={errors.password}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3 ml-1 mt-6">
                                <input
                                    type="checkbox"
                                    id="remember"
                                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary accent-primary bg-background/50"
                                />
                                <Label htmlFor="remember" className="font-medium text-sm text-muted-foreground cursor-pointer select-none">
                                    Maintain active session
                                </Label>
                            </div>

                            <div className="pt-2">
                                <Button
                                    type="submit"
                                    className="w-full h-12 text-base font-semibold rounded-xl bg-gradient-to-r from-primary to-primary-hover hover:from-primary-hover hover:to-primary text-white shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all hover:-translate-y-0.5"
                                    isLoading={loading}
                                >
                                    {loading ? 'Authenticating...' : 'Access Dashboard'}
                                </Button>
                            </div>

                            <div className="text-center text-sm pt-4 border-t border-border/50">
                                <span className="text-muted-foreground">New Provider? </span>
                                <a href="#" className="font-semibold text-foreground hover:text-primary hover:underline underline-offset-4 transition-colors">
                                    Request Credentials
                                </a>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
