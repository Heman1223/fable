import React from 'react';
import { colors } from '../utils/colors';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  fullWidth = false,
  disabled = false,
  type = 'button',
  size = 'md'
}) => {
  const variants = {
    primary: {
      background: colors.gradientPrimary,
      color: '#fff',
      border: 'none',
      boxShadow: '0 8px 24px rgba(139, 92, 246, 0.4)',
      hoverShadow: '0 12px 32px rgba(139, 92, 246, 0.6)',
    },
    secondary: {
      background: 'rgba(139, 92, 246, 0.1)',
      color: colors.textPrimary,
      border: `2px solid ${colors.border}`,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      hoverShadow: '0 8px 20px rgba(139, 92, 246, 0.2)',
    },
    success: {
      background: colors.gradientSuccess,
      color: '#fff',
      border: 'none',
      boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)',
      hoverShadow: '0 12px 32px rgba(16, 185, 129, 0.6)',
    },
  };

  const sizes = {
    sm: { padding: '10px 20px', fontSize: '14px' },
    md: { padding: '14px 28px', fontSize: '16px' },
    lg: { padding: '18px 36px', fontSize: '18px' },
  };

  const style = {
    ...sizes[size],
    width: fullWidth ? '100%' : 'auto',
    background: variants[variant].background,
    color: variants[variant].color,
    border: variants[variant].border || 'none',
    borderRadius: '14px',
    fontWeight: '700',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: variants[variant].boxShadow,
    position: 'relative',
    overflow: 'hidden',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.target.style.transform = 'translateY(-2px) scale(1.02)';
          e.target.style.boxShadow = variants[variant].hoverShadow;
        }
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0) scale(1)';
        e.target.style.boxShadow = variants[variant].boxShadow;
      }}
    >
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
      {/* Shine effect on hover */}
      {!disabled && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
          transition: 'left 0.5s ease',
        }} 
        onMouseEnter={(e) => {
          e.target.style.left = '100%';
        }}
        />
      )}
    </button>
  );
};

export default Button;