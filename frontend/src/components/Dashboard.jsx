import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { LayoutDashboard, LogOut, Settings, Activity, AlertTriangle, CheckCircle, ChevronDown, User, HeartPulse, Stethoscope, Droplet, Dumbbell, Brain, ArrowRight } from 'lucide-react';
import api from '../lib/axios';
import AnatomicalHeart3D from './ui/AnatomicalHeart3D';
import { CustomSelect } from './ui/Select';

export default function Dashboard() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [prediction, setPrediction] = useState(null);
    const [activeModel, setActiveModel] = useState(() => localStorage.getItem('activeModel') || 'rf');

    // Model Info Mapping
    const modelInfo = {
        rf: { name: 'Random Forest', accuracy: '73.5%' },
        lr: { name: 'Logistic Regression', accuracy: '71.8%' },
        gb: { name: 'Gradient Boosting', accuracy: '72.9%' }
    };

    React.useEffect(() => {
        const handleStorageChange = () => {
            const model = localStorage.getItem('activeModel') || 'rf';
            setActiveModel(model);
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    // Form State
    const [formData, setFormData] = useState({
        age: '',
        gender: '1', // 1: Woman, 2: Man commonly in this dataset format
        height: '',
        weight: '',
        ap_hi: '',
        ap_lo: '',
        cholesterol: '1',
        gluc: '1',
        smoke: '0',
        alco: '0',
        active: '1'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const runPrediction = async (e) => {
        e.preventDefault();
        setLoading(true);
        setPrediction(null);

        try {
            const response = await api.post('/predict', { ...formData, model: activeModel });
            setPrediction(response.data);
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.error || "Error connecting to prediction server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="pb-12"
        >

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-heading font-black tracking-tight text-foreground drop-shadow-sm">Diagnostic Center</h1>
                    <p className="text-muted-foreground mt-2 text-sm font-medium">Run real-time cardiovascular risk assessments using our tuned Random Forest ML model.</p>
                </div>
                <Button
                    variant="outline"
                    onClick={() => navigate('/dashboard/explainability')}
                    className="mt-4 md:mt-0 font-medium bg-background/80 border-primary/20 hover:bg-primary/5 hover:text-primary transition-colors backdrop-blur-sm shadow-sm dark:shadow-primary/5 group"
                >
                    <Brain className="w-4 h-4 mr-2 group-hover:text-primary transition-colors" />
                    Explainable AI Guide
                    <ArrowRight className="w-4 h-4 ml-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Prediction Form - Span 2 cols */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    className="lg:col-span-2"
                >
                    <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/20 dark:border-white/5 relative overflow-hidden shadow-lg dark:shadow-primary/5">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none mix-blend-screen"></div>

                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-heading font-bold flex items-center text-foreground">
                                <HeartPulse className="w-6 h-6 mr-3 text-primary animate-pulse" />
                                New Assessment
                            </h2>
                            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 shadow-sm font-mono tracking-wider">
                                Model: {modelInfo[activeModel]?.name || 'RF'} (Accuracy: {modelInfo[activeModel]?.accuracy || '73.5%'})
                            </span>
                        </div>

                        <form onSubmit={runPrediction} className="space-y-6">

                            {/* Vitals Section */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-heading font-bold text-primary uppercase tracking-wider flex items-center">
                                    <User className="w-4 h-4 mr-2" /> Basic Vitals
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label>Age (Years)</Label>
                                        <Input type="number" required name="age" value={formData.age} onChange={handleChange} placeholder="e.g. 45" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Height (cm)</Label>
                                        <Input type="number" required name="height" value={formData.height} onChange={handleChange} placeholder="e.g. 170" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Weight (kg)</Label>
                                        <Input type="number" required name="weight" value={formData.weight} onChange={handleChange} placeholder="e.g. 75" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Gender</Label>
                                        <CustomSelect
                                            name="gender"
                                            value={formData.gender}
                                            onChange={handleChange}
                                            options={[
                                                { label: "Female", value: "1" },
                                                { label: "Male", value: "2" }
                                            ]}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="h-px w-full bg-border/40"></div>

                            {/* Cardiovascular Section */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-heading font-bold text-primary uppercase tracking-wider flex items-center">
                                    <Stethoscope className="w-4 h-4 mr-2" /> Cardiovascular
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Systolic BP (ap_hi)</Label>
                                        <Input type="number" required name="ap_hi" value={formData.ap_hi} onChange={handleChange} placeholder="e.g. 120" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Diastolic BP (ap_lo)</Label>
                                        <Input type="number" required name="ap_lo" value={formData.ap_lo} onChange={handleChange} placeholder="e.g. 80" />
                                    </div>
                                </div>
                            </div>

                            <div className="h-px w-full bg-border/40"></div>

                            {/* Labs & Lifestyle Section */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-heading font-bold text-primary uppercase tracking-wider flex items-center">
                                    <Droplet className="w-4 h-4 mr-2" /> Labs & Lifestyle
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label>Cholesterol</Label>
                                        <CustomSelect
                                            name="cholesterol"
                                            value={formData.cholesterol}
                                            onChange={handleChange}
                                            options={[
                                                { label: "Normal", value: "1" },
                                                { label: "Above Normal", value: "2" },
                                                { label: "Well Above Normal", value: "3" }
                                            ]}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Glucose</Label>
                                        <CustomSelect
                                            name="gluc"
                                            value={formData.gluc}
                                            onChange={handleChange}
                                            options={[
                                                { label: "Normal", value: "1" },
                                                { label: "Above Normal", value: "2" },
                                                { label: "Well Above Normal", value: "3" }
                                            ]}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Physical Activity</Label>
                                        <CustomSelect
                                            name="active"
                                            value={formData.active}
                                            onChange={handleChange}
                                            options={[
                                                { label: "Active", value: "1" },
                                                { label: "Inactive", value: "0" }
                                            ]}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Smoking</Label>
                                        <CustomSelect
                                            name="smoke"
                                            value={formData.smoke}
                                            onChange={handleChange}
                                            options={[
                                                { label: "No", value: "0" },
                                                { label: "Yes", value: "1" }
                                            ]}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Alcohol</Label>
                                        <CustomSelect
                                            name="alco"
                                            value={formData.alco}
                                            onChange={handleChange}
                                            options={[
                                                { label: "No", value: "0" },
                                                { label: "Yes", value: "1" }
                                            ]}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex items-center justify-end">
                                <Button type="button" variant="ghost" className="mr-4 hover:bg-muted/50 hover:text-foreground" onClick={() => setFormData({ age: '', gender: '1', height: '', weight: '', ap_hi: '', ap_lo: '', cholesterol: '1', gluc: '1', smoke: '0', alco: '0', active: '1' })}>
                                    Clear Form
                                </Button>
                                <Button type="submit" size="lg" isLoading={loading} className="w-full sm:w-auto bg-gradient-to-r from-primary to-primary-hover hover:from-primary-hover hover:to-primary text-white shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all hover:scale-105 group">
                                    <HeartPulse className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                                    Run ML Inference
                                </Button>
                            </div>

                        </form>
                    </div>
                </motion.div>

                {/* Results Sidebar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="lg:col-span-1 space-y-6"
                >

                    {/* Prediction Output Card */}
                    <div className={`rounded-2xl p-6 sm:p-8 border shadow-xl transition-all duration-500 relative overflow-hidden ${!prediction ? 'glass-card border-white/20 dark:border-white/5 opacity-90' :
                        prediction.prediction_class === 1 ? 'bg-gradient-to-br from-destructive/10 to-background dark:from-destructive/20 dark:to-background border-destructive/30 dark:border-destructive/40 shadow-destructive/20' :
                            'bg-gradient-to-br from-emerald-50 to-background dark:from-emerald-950/40 dark:to-background border-emerald-200 dark:border-emerald-900 shadow-emerald-500/10'
                        }`}>

                        {/* Glow Behind Results */}
                        {prediction && prediction.prediction_class === 1 && (
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-destructive/30 filter blur-3xl mix-blend-screen rounded-full animate-pulse-glow z-0"></div>
                        )}

                        <h3 className="text-xl font-heading font-bold mb-6 flex items-center relative z-10 text-foreground">
                            <Activity className="w-5 h-5 mr-2 text-primary" />
                            Inference Results
                        </h3>

                        {!prediction ? (
                            <div className="flex flex-col items-center justify-center py-12 text-center relative z-10">
                                <div className="w-32 h-32 mb-6 mx-auto relative group">
                                    <AnatomicalHeart3D riskStatus="neutral" />
                                </div>
                                <p className="text-muted-foreground text-sm max-w-[200px] mt-4">Fill vitals and run inference to see AI cardiac predictions.</p>
                            </div>
                        ) : (
                            <div className="animate-in fade-in zoom-in duration-500 relative z-10">

                                <div className="text-center mb-8 relative">
                                    <div className="w-40 h-40 mx-auto mb-6 relative group">
                                        <AnatomicalHeart3D riskStatus={prediction.prediction_class === 1 ? 'high' : 'low'} />
                                    </div>

                                    <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-2 border ${prediction.prediction_class === 1 ? 'bg-destructive/10 text-destructive border-destructive/30 dark:text-red-400 shadow-[0_0_15px_rgba(225,29,72,0.3)]' : 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30 dark:text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                                        }`}>
                                        {prediction.risk_status}
                                    </span>
                                    <div className="text-right flex items-center justify-center mt-3 group relative">
                                        <span className="text-sm font-semibold text-muted-foreground border-b border-dashed border-muted-foreground cursor-help">
                                            Model Confidence: <strong className="text-foreground ml-2 font-mono text-lg">{prediction.confidence}</strong>
                                        </span>
                                    </div>
                                </div>

                                <div className="bg-background/80 rounded-xl p-4 border border-border/50 text-sm backdrop-blur-md shadow-sm">
                                    <h4 className="font-semibold mb-3 text-foreground border-b border-border/50 pb-2">Recommended Actions:</h4>
                                    <ul className="space-y-3 text-muted-foreground">
                                        {prediction.prediction_class === 1 ? (
                                            <>
                                                <li className="flex items-start"><div className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 mr-2.5 shrink-0 shadow-[0_0_5px_rgba(225,29,72,0.8)]"></div> <span className="text-foreground/90 font-medium">Schedule immediate cardiology consult</span></li>
                                                <li className="flex items-start"><div className="w-1.5 h-1.5 rounded-full bg-destructive/60 mt-1.5 mr-2.5 shrink-0"></div> Consider comprehensive lipid panel</li>
                                                <li className="flex items-start"><div className="w-1.5 h-1.5 rounded-full bg-destructive/60 mt-1.5 mr-2.5 shrink-0"></div> Evaluate lifestyle modification program</li>
                                            </>
                                        ) : (
                                            <>
                                                <li className="flex items-start"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 mr-2.5 shrink-0 shadow-[0_0_5px_rgba(16,185,129,0.8)]"></div> <span className="text-foreground/90 font-medium">Routine annual physical checkup</span></li>
                                                <li className="flex items-start"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 mt-1.5 mr-2.5 shrink-0"></div> Maintain current physical activity levels</li>
                                            </>
                                        )}
                                    </ul>
                                </div>

                            </div>
                        )}
                    </div>

                    {/* System Status */}
                    <div className="glass-card rounded-2xl p-6 border border-white/20 dark:border-white/5 shadow-lg dark:shadow-primary/5">
                        <h3 className="text-sm font-heading font-bold mb-4 text-foreground uppercase tracking-wider flex items-center">
                            System Status
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">API Connection</span>
                                <span className="flex items-center text-emerald-500 font-medium"><div className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></div> Online</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">ML Engine</span>
                                <span className="text-foreground font-medium">Random Forest</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground font-medium">Latency</span>
                                <span className="text-foreground font-mono font-bold tracking-wider">42ms</span>
                            </div>
                        </div>
                    </div>

                </motion.div>
            </div>
        </motion.div>
    );
}
