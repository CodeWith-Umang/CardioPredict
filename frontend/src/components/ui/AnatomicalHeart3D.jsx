import React from 'react';
import { motion } from 'framer-motion';

export default function AnatomicalHeart3D({ riskStatus = 'neutral' }) {
    // Determine glow color class based on the ML risk assessment
    const getGlowStyles = () => {
        switch (riskStatus) {
            case 'high':
                return 'shadow-[0_0_60px_rgba(225,29,72,0.6)] bg-destructive/20 text-destructive';
            case 'low':
                return 'shadow-[0_0_60px_rgba(16,185,129,0.5)] bg-emerald-500/20 text-emerald-500';
            default:
                return 'shadow-[0_0_40px_rgba(255,255,255,0.1)] bg-primary/10 text-primary';
        }
    };

    const isHighRisk = riskStatus === 'high';
    const colorHex = isHighRisk ? '#e11d48' : (riskStatus === 'low' ? '#10b981' : '#f43f5e');

    return (
        <div className="relative w-full h-full flex items-center justify-center group overflow-visible">
            {/* Dynamic Colored Glowing Aura (Inhale-Exhale Pulse) */}
            <motion.div
                className={`absolute inset-0 rounded-full blur-3xl mix-blend-screen transition-all duration-1000 ${getGlowStyles().split(' ')[1]}`}
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                    duration: isHighRisk ? 1.5 : 2.5, // Faster pulse for high risk
                    ease: "easeInOut",
                    repeat: Infinity,
                }}
            />

            {/* SVG Animated Heart with Veins */}
            <div className={`relative z-10 w-full h-full transform scale-125 transition-transform duration-700 ease-out group-hover:scale-110 pointer-events-auto flex items-center justify-center ${getGlowStyles().split(' ')[2]}`}>
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl overflow-visible">
                    {/* Background Glow */}
                    <motion.circle
                        cx="50" cy="50" r="30"
                        fill={colorHex}
                        opacity="0.2"
                        filter="blur(10px)"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                        transition={{ duration: isHighRisk ? 0.75 : 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Blood Veins (Animated Dashes to simulate blood flow) */}
                    <g fill="none" stroke={colorHex} strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
                        {/* Upper Right Vein */}
                        <motion.path
                            d="M60 30 Q70 20 80 25 T85 10"
                            strokeDasharray="4 8"
                            animate={{ strokeDashoffset: [24, 0] }}
                            transition={{ duration: isHighRisk ? 1 : 2, repeat: Infinity, ease: "linear" }}
                        />
                        {/* Upper Left Vein */}
                        <motion.path
                            d="M40 30 Q30 20 20 25 T15 10"
                            strokeDasharray="4 8"
                            animate={{ strokeDashoffset: [24, 0] }}
                            transition={{ duration: isHighRisk ? 1 : 2, repeat: Infinity, ease: "linear" }}
                        />
                        {/* Lower Right Vein */}
                        <motion.path
                            d="M55 70 Q65 80 75 75 T85 90"
                            strokeDasharray="4 8"
                            animate={{ strokeDashoffset: [0, 24] }} // Flows outwards
                            transition={{ duration: isHighRisk ? 1 : 2, repeat: Infinity, ease: "linear" }}
                        />
                        {/* Lower Left Vein */}
                        <motion.path
                            d="M45 70 Q35 80 25 75 T15 90"
                            strokeDasharray="4 8"
                            animate={{ strokeDashoffset: [0, 24] }} // Flows outwards
                            transition={{ duration: isHighRisk ? 1 : 2, repeat: Infinity, ease: "linear" }}
                        />
                    </g>

                    {/* Main Heart Shape (Pumping) */}
                    <motion.path
                        d="M50 85s-35-24-35-42C15 31 24 22 35.5 22c6.5 0 12.5 3 14.5 9 2-6 8-9 14.5-9C76 22 85 31 85 43c0 18-35 42-35 42Z"
                        fill="currentColor"
                        animate={{
                            scale: [1, 1.15, 1, 1.05, 1],
                        }}
                        transition={{
                            duration: isHighRisk ? 0.8 : 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            times: [0, 0.2, 0.4, 0.6, 1]
                        }}
                        style={{ originX: 0.5, originY: 0.5 }}
                    />
                </svg>
            </div>

        </div>
    );
}
