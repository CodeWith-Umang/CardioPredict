import React from 'react';

export default function ECGLine({ className = "" }) {
    return (
        <div className={`relative w-full h-24 overflow-hidden flex items-center ${className}`}>
            {/* 
        This SVG represents a classic QRS complex heartbeat line.
        We apply the "animate-ecg-dash" to make it look like it's being drawn continuously.
      */}
            <svg
                viewBox="0 0 1000 100"
                className="w-full h-full stroke-primary dark:stroke-primary opacity-80"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                preserveAspectRatio="none"
            >
                {/* Glow effect filter */}
                <defs>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                <path
                    className="animate-ecg-dash"
                    filter="url(#glow)"
                    d="M 0 50 L 200 50 L 220 30 L 240 70 L 270 10 L 300 90 L 330 30 L 360 50 L 1000 50"
                />

                {/* Second identical path offset by 1000 to create seamless loop mapping string to dash array */}
                <path
                    className="animate-ecg-dash"
                    filter="url(#glow)"
                    style={{ transform: 'translateX(1000px)' }}
                    d="M 0 50 L 200 50 L 220 30 L 240 70 L 270 10 L 300 90 L 330 30 L 360 50 L 1000 50"
                />
            </svg>
        </div>
    );
}
