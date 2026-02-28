import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    HeartPulse, Activity, ShieldCheck, Zap, Users, ArrowRight,
    Sun, Moon, CheckCircle2, ChevronRight, Play, Server,
    Search, AlertCircle, BarChart3, Lock, Shield, Stethoscope,
    Heart, Briefcase, Info, MessageCircle, FileText, Phone
} from 'lucide-react';
import { Button } from './ui/Button';
import HeartParticles from './ui/HeartParticles';
import ECGLine from './ui/ECGLine';

const Landing = () => {
    const navigate = useNavigate();
    const [isDarkMode, setIsDarkMode] = useState(false);
    const featuresRef = useRef(null);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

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
    }, []);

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

    const scrollToFeatures = () => {
        featuresRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const problems = [
        {
            icon: <AlertCircle className="w-8 h-8 text-primary" />,
            title: "Delayed Diagnosis",
            description: "Traditional assessments can take days for results, increasing the risk of cardiac events."
        },
        {
            icon: <AlertCircle className="w-8 h-8 text-primary" />,
            title: "Subjective Analysis",
            description: "Human interpretation of complex clinical data can lead to inconsistent risk evaluations."
        },
        {
            icon: <AlertCircle className="w-8 h-8 text-primary" />,
            title: "Data Silos",
            description: "Fragmented patient information prevents a holistic view of cardiovascular health trends."
        }
    ];

    const features = [
        {
            icon: <Zap className="w-6 h-6 text-primary" />,
            title: "Real-time Inference",
            description: "Lightning-fast risk assessment powered by optimized ML engines."
        },
        {
            icon: <CheckCircle2 className="w-6 h-6 text-primary" />,
            title: "ML Model Accuracy",
            description: "Validated Random Forest models delivering 73.5% prediction accuracy."
        },
        {
            icon: <Users className="w-6 h-6 text-primary" />,
            title: "Patient Tracking",
            description: "Comprehensive repository of patient history and risk evolution over time."
        },
        {
            icon: <BarChart3 className="w-6 h-6 text-primary" />,
            title: "Dashboard Analytics",
            description: "Interactive visualizations of population-level and individual cardiac data."
        },
        {
            icon: <Lock className="w-6 h-6 text-primary" />,
            title: "Secure Access",
            description: "Enterprise-grade encryption ensuring patient data privacy and compliance."
        },
        {
            icon: <Stethoscope className="w-6 h-6 text-primary" />,
            title: "Doctor-Friendly UI",
            description: "Intuitive interface designed for clinical workflows and rapid decision-making."
        }
    ];

    const steps = [
        { title: "Enter Patient Data", desc: "Input clinical parameters like age, BP, and cholesterol level." },
        { title: "AI Model Analyzes", desc: "Our Random Forest engine processes the data against global patterns." },
        { title: "Get Risk Prediction", desc: "Receive an instant, probability-based cardiovascular risk score." },
        { title: "Store & Monitor", desc: "Save results to the patient repository for long-term health tracking." }
    ];

    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden pt-20">
            {/* Progress Bar */}
            <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-primary z-[100] origin-left" style={{ scaleX }} />

            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <HeartParticles count={15} />
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] mix-blend-screen animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[150px] mix-blend-screen" />
            </div>

            {/* Navbar */}
            <nav className="fixed top-0 left-0 w-full z-50 border-b border-border/50 bg-background/60 backdrop-blur-xl">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => navigate('/')}>
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-hover rounded-xl flex items-center justify-center shadow-lg shadow-primary/30 transform group-hover:scale-110 transition-transform">
                            <HeartPulse className="w-6 h-6 text-white animate-pulse" />
                        </div>
                        <span className="font-heading font-black text-2xl tracking-tight hidden sm:block">CardioPrediction</span>
                    </div>

                    <div className="flex items-center space-x-6">
                        <button onClick={toggleTheme} className="p-2.5 rounded-full hover:bg-muted transition-all text-muted-foreground hover:text-foreground hover:rotate-12">
                            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                        <Button
                            variant="ghost"
                            className="hidden md:flex font-semibold hover:text-primary transition-colors"
                            onClick={() => navigate('/login')}
                        >
                            Sign In
                        </Button>
                        <Button
                            className="bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/20 px-8 py-6 h-auto rounded-xl font-bold transition-all hover:scale-105 active:scale-95"
                            onClick={() => {
                                const token = localStorage.getItem('token');
                                navigate(token ? '/dashboard' : '/login');
                            }}
                        >
                            Start Prediction
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-40 px-6">
                <div className="container mx-auto flex flex-col items-center text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-[0.2em] border border-primary/20 mb-8"
                    >
                        <Activity className="w-4 h-4 animate-ping" />
                        <span>AI-Powered Medical Intelligence</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="text-6xl md:text-8xl lg:text-9xl font-heading font-black leading-[0.9] mb-12 tracking-tighter"
                    >
                        AI-Powered <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#D32F2F] to-primary-hover drop-shadow-xl animate-gradient-x p-2">Cardiovascular</span> <br />
                        Risk Prediction
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="text-xl md:text-2xl text-muted-foreground max-w-3xl mb-16 leading-relaxed font-medium"
                    >
                        Empowering healthcare professionals with real-time,
                        machine-learning driven risk detection for early heart disease prevention.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 w-full"
                    >
                        <Button
                            className="w-full sm:w-auto px-12 py-8 h-auto rounded-2xl text-xl font-black bg-primary hover:bg-primary-hover text-white shadow-[0_0_50px_rgba(177,18,38,0.3)] group relative overflow-hidden transition-all hover:scale-110 active:scale-95"
                            onClick={() => {
                                const token = localStorage.getItem('token');
                                navigate(token ? '/dashboard' : '/login');
                            }}
                        >
                            <span className="relative z-10 flex items-center">
                                Start Prediction <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
                        </Button>
                        <Button
                            variant="outline"
                            className="w-full sm:w-auto px-12 py-8 h-auto rounded-2xl text-xl font-bold border-2 hover:bg-muted/50 transition-all hover:scale-105 active:scale-95"
                            onClick={scrollToFeatures}
                        >
                            Learn More
                        </Button>
                    </motion.div>

                    {/* ECG Interactive Visual */}
                    <div className="w-full max-w-5xl mt-32 opacity-30 select-none pointer-events-none">
                        <ECGLine color="#B11226" />
                    </div>
                </div>

                {/* Vertical Wave Divider */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
            </section>

            {/* About / Purpose Section */}
            <section className="py-32 relative bg-muted/20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-10"
                        >
                            <div className="inline-block p-4 bg-primary/10 rounded-2xl">
                                <Stethoscope className="w-10 h-10 text-primary" />
                            </div>
                            <h2 className="text-5xl md:text-6xl font-heading font-black leading-tight">
                                Built for <span className="text-primary">Clinical Excellence</span>
                            </h2>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                CardioPrediction is more than just an app; it's a mission-critical tool for cardiologists.
                                Our platform leverages a high-performance **Random Forest AI model**, trained on diverse
                                clinical datasets to identify high-risk patients before they reach the emergency room.
                            </p>
                            <div className="flex items-center space-x-6 p-8 bg-card rounded-[2.5rem] border border-border/50 shadow-2xl">
                                <div className="text-5xl font-black text-primary">73.5%</div>
                                <div className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                                    Validated <br /> Model Accuracy
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative group"
                        >
                            <div className="absolute inset-0 bg-primary/30 rounded-[3rem] blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
                            <div className="glass-card relative z-10 p-12 rounded-[3.5rem] overflow-hidden border-primary/20">
                                <div className="flex items-center justify-between mb-12">
                                    <h3 className="text-2xl font-bold">Predictive Engine</h3>
                                    <div className="px-4 py-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full text-xs font-black uppercase">Active</div>
                                </div>
                                <div className="space-y-10">
                                    <div className="h-40 bg-muted/30 rounded-3xl relative overflow-hidden flex items-center">
                                        <ECGLine color="var(--primary)" speed={1} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <p className="text-xs font-black text-muted-foreground uppercase">Processing Speed</p>
                                            <p className="text-3xl font-black">0.42ms</p>
                                        </div>
                                        <div className="space-y-2">
                                            <p className="text-xs font-black text-muted-foreground uppercase">Reliability</p>
                                            <p className="text-3xl font-black">99.9%</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Problem Section */}
            <section className="py-32 px-6">
                <div className="container mx-auto text-center max-w-4xl mb-20">
                    <h2 className="text-5xl font-heading font-black mb-8 leading-tight">The Problem with <span className="text-primary italic">Status Quo</span></h2>
                    <p className="text-xl text-muted-foreground">Traditional cardiac screening is often reactive, slow, and prone to human variability. We address these critical gaps.</p>
                </div>
                <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                    {problems.map((prob, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-card p-12 rounded-[2.5rem] border border-border/50 hover:border-primary/40 transition-all hover:shadow-2xl hover:-translate-y-2 flex flex-col items-center text-center group"
                        >
                            <div className="mb-8 p-6 bg-primary/5 rounded-3xl group-hover:scale-110 transition-transform">
                                {prob.icon}
                            </div>
                            <h3 className="text-2xl font-black mb-4">{prob.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{prob.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section ref={featuresRef} className="py-40 bg-primary/5 relative overflow-hidden">
                <div className="container mx-auto px-6 mb-24 flex flex-col items-center text-center">
                    <h2 className="text-6xl font-heading font-black mb-8">Platform Features</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl">A unified ecosystem for advanced cardiovascular diagnostic intelligence.</p>
                </div>
                <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-10 bg-background rounded-3xl border border-border/50 hover:border-primary/60 transition-all group hover:shadow-xl"
                        >
                            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 border border-primary/20 transition-all group-hover:bg-primary group-hover:text-white group-hover:rotate-[360deg] duration-500">
                                {React.cloneElement(feature.icon, { className: "w-7 h-7" })}
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-40 relative">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-32">
                        <h2 className="text-6xl font-heading font-black mb-8">How it Works</h2>
                        <p className="text-xl text-muted-foreground">Four simple steps to cardiac precision.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-10 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent z-0" />

                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex flex-col items-center text-center relative z-10"
                            >
                                <div className="w-20 h-20 bg-primary text-white text-3xl font-black rounded-3xl flex items-center justify-center mb-10 shadow-xl shadow-primary/30 transform hover:rotate-12 transition-transform">
                                    {i + 1}
                                </div>
                                <h4 className="text-2xl font-black mb-4">{step.title}</h4>
                                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust & Accuracy Section */}
            <section className="py-40 bg-zinc-950 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <HeartParticles count={10} />
                </div>
                <div className="container mx-auto px-6 flex flex-col items-center text-center relative z-10">
                    <h2 className="text-5xl md:text-7xl font-heading font-black mb-16">Unmatched Accuracy</h2>

                    <div className="w-full max-w-4xl relative mb-20 group">
                        <div className="flex justify-between mb-6">
                            <span className="text-xl font-black uppercase tracking-widest text-primary">Model Precision</span>
                            <span className="text-xl font-black text-primary">73.5%</span>
                        </div>
                        <div className="h-6 w-full bg-white/10 rounded-full overflow-hidden p-1 border border-white/5">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: '73.5%' }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="h-full bg-gradient-to-r from-primary to-primary-hover rounded-full relative"
                            >
                                <div className="absolute top-0 right-0 h-full w-20 bg-white/20 blur-md animate-pulse" />
                            </motion.div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center space-y-6">
                        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl max-w-lg backdrop-blur-md">
                            <p className="text-zinc-400 text-sm italic font-medium">
                                "Our Random Forest architecture has been rigorouslly benchmarked against major healthcare datasets,
                                providing clinicians with a high-confidence signal for risk identification."
                            </p>
                        </div>
                        <div className="flex items-center space-x-2 text-zinc-500 text-xs font-bold uppercase tracking-[0.2em] pt-8">
                            <AlertCircle className="w-4 h-4" />
                            <span>For professional clinical assistance only</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="py-40 relative px-6 overflow-hidden">
                <div className="container mx-auto flex flex-col items-center text-center relative z-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-6xl md:text-8xl font-heading font-black leading-tight mb-16 max-w-4xl"
                    >
                        Start Predicting <span className="text-primary italic">Smarter</span> Today
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <Button
                            className="px-16 py-9 h-auto rounded-[2.5rem] text-2xl font-black bg-primary hover:bg-primary-hover text-white shadow-3xl shadow-primary/40 transform hover:scale-110 active:scale-95 transition-all group"
                            onClick={() => {
                                const token = localStorage.getItem('token');
                                navigate(token ? '/dashboard' : '/login');
                            }}
                        >
                            Go to Prediction Page <ChevronRight className="ml-3 w-8 h-8 group-hover:translate-x-2 transition-transform" />
                        </Button>
                    </motion.div>
                </div>

                {/* Visual decoration */}
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary/10 -z-10" />
            </section>

            {/* Footer */}
            <footer className="py-32 border-t border-border/50 bg-muted/20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
                        <div className="col-span-1 md:col-span-2 space-y-8">
                            <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => navigate('/')}>
                                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                                    <HeartPulse className="w-6 h-6 text-white" />
                                </div>
                                <span className="font-heading font-black text-2xl tracking-tight">CardioPrediction</span>
                            </div>
                            <p className="text-muted-foreground text-lg max-w-sm leading-relaxed">
                                Advanced machine learning for cardiac medicine.
                                We are bridging the gap between data and patient care.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <h5 className="font-bold text-lg uppercase tracking-widest text-primary">Product</h5>
                            <ul className="space-y-4">
                                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">About AI</a></li>
                                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Features</a></li>
                                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Case Studies</a></li>
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <h5 className="font-bold text-lg uppercase tracking-widest text-primary">Company</h5>
                            <ul className="space-y-4">
                                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Contact</a></li>
                                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Privacy Policy</a></li>
                                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Legal</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-12 border-t border-border/50 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
                        <p className="text-muted-foreground text-sm font-bold">
                            © 2026 CardioPrediction AI. All clinical rights reserved.
                        </p>
                        <div className="flex space-x-8">
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><MessageCircle className="w-5 h-5" /></a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Briefcase className="w-5 h-5" /></a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Info className="w-5 h-5" /></a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
