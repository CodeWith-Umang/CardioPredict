import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, BrainCircuit, CheckCircle, Target, Zap, Clock, Search, Filter, BarChart3, TrendingUp, PieChart } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Cell, Legend } from 'recharts';

export default function Analytics() {
    const [activeModel] = useState(() => localStorage.getItem('activeModel') || 'rf');
    const isRF = activeModel === 'rf';

    const metrics = isRF ? [
        { title: "Model Accuracy", value: "73.5%", icon: <Target className="w-5 h-5 text-emerald-500" />, desc: "Based on balanced test set" },
        { title: "Precision", value: "74.1%", icon: <CheckCircle className="w-5 h-5 text-red-500" />, desc: "High confidence in POS predictions" },
        { title: "Recall", value: "76.4%", icon: <Activity className="w-5 h-5 text-orange-500" />, desc: "Ability to find positive cases" },
        { title: "Inference Speed", value: "42ms", icon: <Zap className="w-5 h-5 text-yellow-500" />, desc: "Average API response time" },
    ] : [
        { title: "Model Accuracy", value: "68.2%", icon: <Target className="w-5 h-5 text-emerald-500" />, desc: "Based on balanced test set" },
        { title: "Precision", value: "65.1%", icon: <CheckCircle className="w-5 h-5 text-red-500" />, desc: "Moderate confidence in POS predictions" },
        { title: "Recall", value: "70.4%", icon: <Activity className="w-5 h-5 text-orange-500" />, desc: "Ability to find positive cases" },
        { title: "Inference Speed", value: "12ms", icon: <Zap className="w-5 h-5 text-yellow-500" />, desc: "Average API response time" },
    ];

    // Chart Data
    const trendData = isRF ? [
        { name: 'Model v1.0', accuracy: 68, f1: 65 },
        { name: 'Model v1.1', accuracy: 71, f1: 69 },
        { name: 'Model v1.2', accuracy: 73.5, f1: 72 },
    ] : [
        { name: 'Model v1.0', accuracy: 63, f1: 61 },
        { name: 'Model v1.1', accuracy: 65, f1: 64 },
        { name: 'Model v1.2', accuracy: 68.2, f1: 67 },
    ];

    const prData = isRF ? [
        { name: 'Precision', value: 74.1, fill: '#ef4444' }, // red-500
        { name: 'Recall', value: 76.4, fill: '#f87171' },    // red-400
        { name: 'F1-Score', value: 75.2, fill: '#fca5a5' },  // red-300
    ] : [
        { name: 'Precision', value: 65.1, fill: '#ef4444' },
        { name: 'Recall', value: 70.4, fill: '#f87171' },
        { name: 'F1-Score', value: 67.6, fill: '#fca5a5' },
    ];

    const cmData = isRF ? {
        tn: 4235, fp: 890,
        fn: 710, tp: 3645
    } : {
        tn: 3800, fp: 1325,
        fn: 950, tp: 3405
    };

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-popover text-popover-foreground border border-border shadow-md rounded-lg p-3 text-sm">
                    <p className="font-semibold mb-1">{label}</p>
                    {payload.map((entry, index) => (
                        <p key={index} style={{ color: entry.color || entry.fill }}>
                            {entry.name}: {entry.value}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-8 pb-12"
        >
            <div>
                <h1 className="text-4xl font-heading font-black tracking-tight drop-shadow-sm text-foreground">Model Analytics</h1>
                <p className="text-muted-foreground mt-2 font-medium">Detailed metrics and performance history for the active Machine Learning models.</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {metrics.map((m, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: i * 0.1 }}
                        className="glass-card p-6 rounded-2xl border border-border bg-card shadow-sm"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-medium text-sm text-muted-foreground">{m.title}</h3>
                            <div className="p-2 bg-background/50 rounded-lg">{m.icon}</div>
                        </div>
                        <div className="text-3xl font-mono font-bold mb-1 tracking-wider text-foreground">{m.value}</div>
                        <p className="text-xs text-muted-foreground font-medium">{m.desc}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Model Architecture Info */}
                <div className="lg:col-span-2 glass-card p-8 rounded-2xl border border-white/10">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-heading font-bold flex items-center text-foreground">
                            <BrainCircuit className="w-6 h-6 mr-3 text-primary animate-pulse" />
                            Current Pipeline Architecture
                        </h2>
                        <span className="px-3 py-1.5 bg-primary/10 text-primary text-xs font-mono font-bold rounded-full border border-primary/20 shadow-sm">{isRF ? "Active v1.2" : "Fallback v1.0"}</span>
                    </div>

                    <div className="space-y-6">
                        <div className="p-5 rounded-2xl bg-background/80 shadow-sm border border-border/60 transition-all hover:border-primary/30">
                            <h3 className="text-base font-heading font-bold text-foreground mb-2 flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-blue-500 mr-3 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></span> 1. Data Preprocessing</h3>
                            <p className="text-sm text-muted-foreground font-medium">Standardized continuous variables (Age, Height, Weight, Blood Pressure) using `StandardScaler`. Categorical outliers handled via Interquartile Range (IQR) clipping.</p>
                        </div>
                        <div className="flex justify-center"><div className="w-px h-5 bg-border"></div></div>
                        <div className="p-5 rounded-2xl bg-background/80 shadow-sm border border-border/60 transition-all hover:border-primary/30">
                            <h3 className="text-base font-heading font-bold text-foreground mb-2 flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-purple-500 mr-3 shadow-[0_0_8px_rgba(168,85,247,0.6)]"></span> 2. Inference Engine</h3>
                            <p className="text-sm text-muted-foreground font-medium">{isRF ? "Operating a fine-tuned `RandomForestClassifier`. Hyperparameters dynamically tuned via `RandomizedSearchCV` (CV=3, n_estimators=100)." : "Operating a linear `LogisticRegression` model. Used primarily as a baseline and fallback for fast latency inferences."}</p>
                        </div>
                        <div className="flex justify-center"><div className="w-px h-5 bg-border"></div></div>
                        <div className="p-5 rounded-2xl bg-background/80 shadow-sm border border-border/60 transition-all hover:border-primary/30">
                            <h3 className="text-base font-heading font-bold text-foreground mb-2 flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-3 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span> 3. Output Confidence</h3>
                            <p className="text-sm text-muted-foreground font-medium">Returns binary classification mapping along with `predict_proba` probability arrays to grade severity risk from 0.00 to 1.00.</p>
                        </div>
                    </div>
                </div>

                {/* Feature Importance Mockup */}
                <div className="lg:col-span-1 glass-card p-8 rounded-2xl border border-white/10 flex flex-col h-full max-h-[700px]">
                    <h2 className="text-2xl font-heading font-bold mb-6 flex items-center text-foreground">
                        Feature Importance
                    </h2>
                    <div className="space-y-4 overflow-y-auto pr-2 scrollbar-hide flex-1 pb-4">
                        {(isRF ? [
                            { name: "ap_hi (Systolic BP)", pct: 38.5, color: "bg-red-500", glow: "shadow-[0_0_12px_rgba(239,68,68,0.8)]" },
                            { name: "ap_lo (Diastolic BP)", pct: 21.2, color: "bg-orange-500", glow: "shadow-[0_0_10px_rgba(249,115,22,0.6)]" },
                            { name: "age", pct: 15.6, color: "bg-yellow-500", glow: "shadow-[0_0_10px_rgba(234,179,8,0.6)]" },
                            { name: "cholesterol", pct: 9.8, color: "bg-blue-500", glow: "shadow-[0_0_10px_rgba(59,130,246,0.6)]" },
                            { name: "weight", pct: 6.4, color: "bg-teal-500", glow: "shadow-[0_0_10px_rgba(20,184,166,0.6)]" },
                            { name: "height", pct: 3.2, color: "bg-emerald-500", glow: "shadow-[0_0_10px_rgba(16,185,129,0.5)]" },
                            { name: "gluc (Glucose)", pct: 2.1, color: "bg-cyan-500", glow: "shadow-[0_0_10px_rgba(6,182,212,0.5)]" },
                            { name: "active", pct: 1.2, color: "bg-indigo-500", glow: "shadow-[0_0_10px_rgba(99,102,241,0.5)]" },
                        ] : [
                            { name: "age", pct: 41.2, color: "bg-yellow-500", glow: "shadow-[0_0_10px_rgba(234,179,8,0.6)]" },
                            { name: "cholesterol", pct: 28.5, color: "bg-blue-500", glow: "shadow-[0_0_10px_rgba(59,130,246,0.6)]" },
                            { name: "ap_hi (Systolic BP)", pct: 12.5, color: "bg-red-500", glow: "shadow-[0_0_12px_rgba(239,68,68,0.8)]" },
                            { name: "weight", pct: 8.4, color: "bg-teal-500", glow: "shadow-[0_0_10px_rgba(20,184,166,0.6)]" },
                            { name: "active", pct: 5.2, color: "bg-indigo-500", glow: "shadow-[0_0_10px_rgba(99,102,241,0.5)]" },
                            { name: "gluc (Glucose)", pct: 4.1, color: "bg-cyan-500", glow: "shadow-[0_0_10px_rgba(6,182,212,0.5)]" },
                        ]).map((f, i) => (
                            <div key={i} className="flex flex-col">
                                <div className="flex justify-between text-sm mb-2 font-sans">
                                    <span className="font-semibold text-muted-foreground truncate pr-2">{f.name}</span>
                                    <span className="font-mono font-bold tracking-wider">{f.pct}%</span>
                                </div>
                                <div className="w-full h-2.5 bg-background/50 rounded-full overflow-hidden border border-white/5 shadow-inner relative">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${f.pct}%` }}
                                        transition={{ duration: 1.5, delay: 0.1 + (i * 0.05), ease: "easeOut" }}
                                        className={`absolute top-0 left-0 h-full rounded-full ${f.color} ${f.glow} ${f.pct > 30 ? 'animate-pulse' : ''}`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-4 bg-primary/5 rounded-xl border border-primary/20 shrink-0">
                        <p className="text-xs text-muted-foreground text-center font-medium leading-relaxed">
                            {isRF ? "Model strictly weights Systolic Blood Pressure and Age as primary risk determinates." : "Logistic Regresson distributes weight heavily towards Age and Cholesterol inputs."}
                        </p>
                    </div>
                </div>

                {/* Visual Graphs Section */}
                <div className="lg:col-span-3 grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">

                    {/* Trend Line Chart */}
                    <div className="glass-card p-6 rounded-2xl border border-border bg-card shadow-sm col-span-1 lg:col-span-2">
                        <h2 className="text-xl font-heading font-bold mb-6 flex items-center text-foreground">
                            <TrendingUp className="w-5 h-5 mr-3 text-red-500" />
                            Model Performance Trend
                        </h2>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={trendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                    <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis domain={['auto', 'auto']} stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(tick) => `${tick}%`} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Area type="monotone" dataKey="accuracy" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorAcc)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Confusion Matrix Overlay */}
                    <div className="glass-card p-6 rounded-2xl border border-border bg-card shadow-sm">
                        <h2 className="text-xl font-heading font-bold mb-6 flex items-center text-foreground">
                            <PieChart className="w-5 h-5 mr-3 text-red-500" />
                            Confusion Matrix
                        </h2>
                        <div className="w-full flex items-center justify-center h-[250px]">
                            <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
                                {/* True Negative */}
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-red-500/20 transition-colors"
                                >
                                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">True Negative</span>
                                    <span className="text-2xl font-mono font-bold text-foreground">{cmData.tn}</span>
                                </motion.div>

                                {/* False Positive */}
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.3, delay: 0.1 }}
                                    className="bg-red-900/10 border border-red-900/20 p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-red-900/20 transition-colors"
                                >
                                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">False Positive</span>
                                    <span className="text-2xl font-mono font-bold text-red-500">{cmData.fp}</span>
                                </motion.div>

                                {/* False Negative */}
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.3, delay: 0.2 }}
                                    className="bg-red-900/10 border border-red-900/20 p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-red-900/20 transition-colors"
                                >
                                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">False Negative</span>
                                    <span className="text-2xl font-mono font-bold text-red-500">{cmData.fn}</span>
                                </motion.div>

                                {/* True Positive */}
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.3, delay: 0.3 }}
                                    className="bg-red-500/20 border border-red-500/30 p-4 rounded-xl flex flex-col items-center justify-center text-center hover:bg-red-500/30 transition-colors relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-red-500/5 animate-pulse"></div>
                                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 relative z-10">True Positive</span>
                                    <span className="text-2xl font-mono font-bold text-foreground relative z-10">{cmData.tp}</span>
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    {/* Precision vs Recall */}
                    <div className="glass-card p-6 rounded-2xl border border-border bg-card shadow-sm">
                        <h2 className="text-xl font-heading font-bold mb-6 flex items-center text-foreground">
                            <BarChart3 className="w-5 h-5 mr-3 text-red-500" />
                            Precision vs Recall
                        </h2>
                        <div className="h-[250px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={prData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                    <XAxis dataKey="name" stroke="var(--foreground)" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis domain={[0, 100]} stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(tick) => `${tick}%`} />
                                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--muted)' }} />
                                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                        {prData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.fill} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                </div>
            </div>

        </motion.div>
    );
}
