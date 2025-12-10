import React from 'react';
import { colors } from '../utils/colors';

const AvatarWithProgress = ({ name, level, currentXp, xpForNextLevel, size = 120 }) => {
    const progress = Math.min(100, Math.round((currentXp / xpForNextLevel) * 100));
    const strokeWidth = 6;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    const getInitial = (name) => {
        return name ? name.charAt(0).toUpperCase() : 'U';
    };

    return (
        <div style={{ position: 'relative', width: size, height: size }}>
            {/* Background glow */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: size + 20,
                height: size + 20,
                background: `radial-gradient(circle, ${colors.primary}40 0%, transparent 70%)`,
                borderRadius: '50%',
                filter: 'blur(15px)',
                animation: 'pulse 3s ease-in-out infinite',
            }} />

            {/* SVG Progress Ring */}
            <svg
                width={size}
                height={size}
                style={{ transform: 'rotate(-90deg)', position: 'relative', zIndex: 2 }}
            >
                {/* Background circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={`${colors.primary}20`}
                    strokeWidth={strokeWidth}
                />
                {/* Progress circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="url(#progressGradient)"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    style={{
                        transition: 'stroke-dashoffset 1s ease-in-out',
                        filter: 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.6))',
                    }}
                />
                <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8B5CF6" />
                        <stop offset="50%" stopColor="#EC4899" />
                        <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Avatar circle inside */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: size - strokeWidth * 4,
                height: size - strokeWidth * 4,
                borderRadius: '50%',
                background: colors.gradientPrimary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: size * 0.35,
                fontWeight: '800',
                color: '#fff',
                boxShadow: `0 8px 32px rgba(139, 92, 246, 0.4), inset 0 -4px 12px rgba(0,0,0,0.2)`,
                border: '3px solid rgba(255, 255, 255, 0.1)',
                zIndex: 3,
            }}>
                {getInitial(name)}
            </div>

            {/* Level badge */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: size * 0.3,
                height: size * 0.3,
                borderRadius: '50%',
                background: colors.gradientSecondary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: size * 0.14,
                fontWeight: '800',
                color: '#fff',
                boxShadow: '0 4px 12px rgba(236, 72, 153, 0.5)',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                zIndex: 4,
            }}>
                {level}
            </div>

            <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.7; transform: translate(-50%, -50%) scale(1.05); }
        }
      `}</style>
        </div>
    );
};

export default AvatarWithProgress;
