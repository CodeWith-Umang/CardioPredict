import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function HeartParticles({ count = 15 }) {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        // Generate random particles on initial mount
        const newParticles = Array.from({ length: count }).map((_, i) => ({
            id: i,
            x: Math.random() * 100, // random start horizontal %
            y: Math.random() * 100 + 100, // start below visible area
            size: Math.random() * 1.5 + 0.5, // sizes from 0.5 to 2.0
            duration: Math.random() * 8 + 6, // float duration 6-14s
            delay: Math.random() * 5, // random start delay
            opacity: Math.random() * 0.4 + 0.1, // opacity 0.1 to 0.5
        }));

        setParticles(newParticles);
    }, [count]);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute text-primary"
                    initial={{
                        x: `${p.x}vw`,
                        y: `${p.y}vh`,
                        opacity: 0,
                        scale: p.size
                    }}
                    animate={{
                        y: "-20vh", // Float completely up and out
                        opacity: [0, p.opacity, p.opacity, 0], // fade in, stay, fade out
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        delay: p.delay,
                        ease: "linear",
                    }}
                >
                    {/* Use solid heart for particles */}
                    <Heart fill="currentColor" stroke="none" className="w-6 h-6 drop-shadow-[0_0_8px_rgba(194,24,51,0.5)] dark:drop-shadow-[0_0_8px_rgba(139,0,0,0.8)]" />
                </motion.div>
            ))}
        </div>
    );
}
