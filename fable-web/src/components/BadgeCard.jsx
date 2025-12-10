import React from 'react';
import { colors } from '../utils/colors';

const BadgeCard = ({ badge }) => {
  return (
    <div style={{
      background: colors.glass,
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '28px',
      boxShadow: '0 8px 32px rgba(139, 92, 246, 0.2)',
      textAlign: 'center',
      border: `1px solid ${colors.border}`,
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden',
      cursor: 'pointer',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-8px) scale(1.05)';
      e.currentTarget.style.boxShadow = '0 16px 48px rgba(139, 92, 246, 0.4)';
      e.currentTarget.style.borderColor = colors.primary;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0) scale(1)';
      e.currentTarget.style.boxShadow = '0 8px 32px rgba(139, 92, 246, 0.2)';
      e.currentTarget.style.borderColor = colors.border;
    }}
    >
      {/* Glow effect */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        width: '200%',
        height: '200%',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          width: '80px',
          height: '80px',
          margin: '0 auto 16px',
          background: colors.gradientWarning,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '40px',
          boxShadow: '0 12px 32px rgba(245, 158, 11, 0.4), 0 0 60px rgba(245, 158, 11, 0.2)',
          border: '3px solid rgba(255, 255, 255, 0.1)',
          animation: 'float 3s ease-in-out infinite',
        }}>
          🏆
        </div>
        <h3 style={{
          margin: '0 0 8px 0',
          fontSize: '18px',
          color: colors.textPrimary,
          fontWeight: '700',
        }}>
          {badge.name || 'Achievement Badge'}
        </h3>
        <p style={{
          margin: 0,
          fontSize: '14px',
          color: colors.textSecondary,
          fontWeight: '500',
        }}>
          {badge.description || 'Earned badge'}
        </p>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default BadgeCard;