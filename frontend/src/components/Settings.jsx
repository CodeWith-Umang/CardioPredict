import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Save, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/Button';
import { CustomSelect } from './ui/Select';

export default function Settings() {
    const navigate = useNavigate();
    const [isAdmin] = useState(() => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        return user.role === 'admin';
    });

    const [isDarkMode, setIsDarkMode] = useState(false);
    const [activeModel, setActiveModel] = useState(() => localStorage.getItem('activeModel') || 'rf');

    useEffect(() => {
        if (!isAdmin) {
            navigate('/dashboard');
            return;
        }
        // Initial setup
        const h = document.documentElement;
        setIsDarkMode(h.classList.contains('dark'));

        // Listen for changes from outside Settings component
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    setIsDarkMode(h.classList.contains('dark'));
                }
            });
        });

        observer.observe(h, { attributes: true });

        return () => observer.disconnect();
    }, []);

    const handleModelChange = (e) => {
        const val = e.target.value;
        setActiveModel(val);
        localStorage.setItem('activeModel', val);
    };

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

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl space-y-8"
        >
            <div>
                <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
                <p className="text-muted-foreground mt-2 text-sm">Manage cardiovascular prediction preferences and your clinic account.</p>
            </div>

            <div className="grid grid-cols-1 gap-8">

                {/* Main Settings Content */}
                <div className="space-y-8">

                    {/* Section 1: Appearance */}
                    <div className="glass-card p-6 rounded-2xl border border-border bg-card shadow-sm">
                        <h3 className="text-lg font-semibold flex items-center mb-6">
                            Appearance
                        </h3>
                        <div className="flex items-center justify-between p-4 bg-muted/20 border border-border/50 rounded-xl">
                            <div>
                                <h4 className="font-medium">Interface Theme</h4>
                                <p className="text-xs text-muted-foreground mt-1">Select or customize your dashboard color theme.</p>
                            </div>
                            <div className="flex items-center p-1 bg-background border border-border/50 rounded-lg">
                                <button
                                    onClick={() => !isDarkMode && toggleTheme()}
                                    className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${!isDarkMode ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`}
                                >
                                    <Sun className="w-4 h-4 inline mr-2" /> Light
                                </button>
                                <button
                                    onClick={() => isDarkMode && toggleTheme()}
                                    className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${isDarkMode ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`}
                                >
                                    <Moon className="w-4 h-4 inline mr-2" /> Dark
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Model Configuration */}
                    <div className="glass-card p-6 rounded-2xl border border-border bg-card shadow-sm">
                        <h3 className="text-lg font-semibold flex items-center mb-6">
                            Prediction Pipeline
                        </h3>
                        <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-muted/20 border border-border/50 rounded-xl gap-4">
                                <div>
                                    <h4 className="font-medium text-sm">Active Inference Engine</h4>
                                    <p className="text-xs text-muted-foreground mt-1">The compiled scikit-learn model executing /api/predict requests.</p>
                                </div>
                                <div className="w-full h-11 sm:w-64 shrink-0">
                                    <CustomSelect
                                        name="activeModel"
                                        value={activeModel}
                                        onChange={handleModelChange}
                                        options={[
                                            { label: "RandomForest v1.2", value: "rf" },
                                            { label: "LogisticRegression (Fallback)", value: "lr" }
                                        ]}
                                        className="bg-background !h-11"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-muted/20 border border-border/50 rounded-xl opacity-60">
                                <div>
                                    <h4 className="font-medium text-sm flex items-center">Auto-retrain Model <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] bg-primary/20 text-primary uppercase font-bold tracking-wider">Pro</span></h4>
                                    <p className="text-xs text-muted-foreground mt-1">Automatically pipeline new patient data onto the model weekly.</p>
                                </div>
                                <div className="w-10 h-5 bg-border rounded-full relative cursor-not-allowed">
                                    <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5 shadow-sm"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button className="shadow-lg shadow-primary/20">
                            <Save className="w-4 h-4 mr-2" /> Save Preferences
                        </Button>
                    </div>

                </div>
            </div>
        </motion.div>
    );
}
