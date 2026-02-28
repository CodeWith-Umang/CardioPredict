import React from 'react';
import { motion } from 'framer-motion';
import {
    Info,
    Zap,
    ArrowRight,
    Activity,
    Heart,
    Scale,
    Ruler,
    Stethoscope,
    Droplet,
    Dumbbell,
    Wind,
    Wine,
    Brain
} from 'lucide-react';
import { Button } from './ui/Button';
import { useNavigate } from 'react-router-dom';

const FeatureCard = ({ icon: Icon, title, description, influence, category }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden group shadow-lg dark:shadow-primary/5"
    >
        <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-[40px] -mr-12 -mt-12 transition-colors duration-500 ${influence === 'High' ? 'bg-red-500/20' :
                influence === 'Medium' ? 'bg-orange-500/10' : 'bg-emerald-500/10'
            }`}></div>

        <div className="flex items-start justify-between mb-4 relative z-10">
            <div className="p-3 bg-primary/10 rounded-xl">
                <Icon className="w-6 h-6 text-primary" />
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md border ${influence === 'High' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                    influence === 'Medium' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' :
                        'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                }`}>
                {influence} Impact
            </span>
        </div>

        <h3 className="text-xl font-heading font-bold mb-2 text-foreground relative z-10">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed relative z-10">{description}</p>

        <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between relative z-10">
            <span className="text-[10px] text-muted-foreground uppercase font-semibold">{category}</span>
            <div className="flex space-x-1">
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className={`w-3 h-1 rounded-full ${influence === 'High' ? (i <= 3 ? 'bg-red-500' : 'bg-border') :
                                influence === 'Medium' ? (i <= 2 ? 'bg-orange-500' : 'bg-border') :
                                    (i <= 1 ? 'bg-emerald-500' : 'bg-border')
                            }`}
                    />
                ))}
            </div>
        </div>
    </motion.div>
);

export default function Explainability() {
    const navigate = useNavigate();

    const features = [
        {
            icon: Stethoscope,
            title: "Systolic BP (ap_hi)",
            description: "The pressure in your arteries when your heart beats. This is the single most critical predictor in our model. Values above 140 mmHg significantly increase risk scores.",
            influence: "High",
            category: "Cardiovascular"
        },
        {
            icon: Brain,
            title: "Age",
            description: "Age is a fundamental biological marker. As cellular repair slows down, the vascular system becomes more susceptible to plaque and stiffening.",
            influence: "High",
            category: "Biological"
        },
        {
            icon: Droplet,
            title: "Cholesterol",
            description: "Total cholesterol levels, especially LDL 'bad' cholesterol, contribute to atherosclerosis (hardening of arteries). 'Well Above Normal' (3) is a major red flag.",
            influence: "Medium",
            category: "Blood Labs"
        },
        {
            icon: Scale,
            title: "Weight / BMI",
            description: "Excess body mass puts strain on the heart muscle and increases the total volume of blood the heart must pump per minute.",
            influence: "Medium",
            category: "Anthropometric"
        },
        {
            icon: Wind,
            title: "Smoking Status",
            description: "Nicotine increases heart rate and blood pressure, while carbon monoxide reduces oxygen supply, damaging the heart lining directly.",
            influence: "Medium",
            category: "Lifestyle"
        },
        {
            icon: Dumbbell,
            title: "Physical Activity",
            description: "Being active helps maintain vascular elasticity. In our model, 'Inactive' status acts as a risk multiplier rather than a direct cause.",
            influence: "Low",
            category: "Lifestyle"
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="pb-12"
        >
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-heading font-black tracking-tight text-foreground">Explainable AI Guide</h1>
                    <p className="text-muted-foreground mt-2 text-sm font-medium">Understanding the medical logic and feature weights behind every prediction.</p>
                </div>
                <Button onClick={() => navigate('/dashboard/prediction')} variant="ghost" className="hover:bg-primary/10">
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" /> Back to Diagnostic
                </Button>
            </div>

            {/* Critical Insight Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                <div className="lg:col-span-2 relative">
                    <div className="glass-card p-8 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent relative overflow-hidden">
                        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
                        <h2 className="text-2xl font-heading font-bold mb-6 flex items-center">
                            <Zap className="w-6 h-6 mr-3 text-primary" /> The Prediction Engine
                        </h2>
                        <div className="space-y-4 text-muted-foreground leading-relaxed">
                            <p>
                                Our platform uses a <span className="text-primary font-bold">Random Forest Classifier</span> tuned on over 70,000 patient records. Unlike simple 'Black Box' AI, we prioritize explainability.
                            </p>
                            <p>
                                The model works by creating 100+ decision trees that vote on the final risk status. This avoids bias and ensures high accuracy (73.5%) by identifying non-linear patterns between your vitals and lifestyle choices.
                            </p>
                            <div className="p-4 bg-background/50 rounded-xl border border-border/50 mt-6 italic">
                                "The most significant influencer in our current inference logic is <strong>Systolic Blood Pressure</strong>, followed closely by <strong>Age</strong> and <strong>Cholesterol</strong> levels."
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="glass-card p-8 rounded-3xl border border-white/10 h-full flex flex-col justify-center text-center">
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Activity className="w-10 h-10 text-primary" />
                        </div>
                        <h3 className="text-lg font-bold mb-2">Accuracy vs. Precision</h3>
                        <p className="text-sm text-muted-foreground">
                            Our model is optimized for <strong>Recall</strong>, meaning we aim to never miss a high-risk case, even if it requires further clinical verification.
                        </p>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-heading font-bold mb-8 flex items-center">
                <Info className="w-6 h-6 mr-3 text-primary" /> Feature Glossary & Impact
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, idx) => (
                    <FeatureCard key={idx} {...feature} />
                ))}
            </div>

            <div className="mt-12 p-8 rounded-2xl bg-muted/30 border border-border text-center">
                <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                    Note: This AI tool is designed for clinical reference and educational purposes. Always consult a healthcare professional for a formal diagnosis.
                </p>
            </div>
        </motion.div>
    );
}
