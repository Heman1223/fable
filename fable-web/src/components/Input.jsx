import React from 'react';
import { colors } from '../utils/colors';

const Input = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder,
  required = false,
  fullWidth = true 
}) => {
  return (
    <div style={{ 
      marginBottom: '24px', 
      width: fullWidth ? '100%' : 'auto' 
    }}>
      {label && (
        <label style={{
          display: 'block',
          marginBottom: '10px',
          color: colors.textPrimary,
          fontWeight: '600',
          fontSize: '15px',
        }}>
          {label} {required && <span style={{ color: colors.danger }}>*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        style={{
          width: '100%',
          padding: '16px 20px',
          background: 'rgba(139, 92, 246, 0.05)',
          border: `2px solid ${colors.border}`,
          borderRadius: '12px',
          fontSize: '16px',
          color: colors.textPrimary,
          transition: 'all 0.3s ease',
          outline: 'none',
          boxSizing: 'border-box',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = colors.primary;
          e.target.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.3)';
          e.target.style.background = 'rgba(139, 92, 246, 0.08)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = colors.border;
          e.target.style.boxShadow = 'none';
          e.target.style.background = 'rgba(139, 92, 246, 0.05)';
        }}
      />
    </div>
  );
};

export default Input;