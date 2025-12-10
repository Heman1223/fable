import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { profileAPI } from '../api';
import { colors } from '../utils/colors';

const categories = [
  { name: 'Fitness', icon: '◈' },
  { name: 'Learning', icon: '◇' },
  { name: 'Career', icon: '◆' },
  { name: 'Creative', icon: '○' },
  { name: 'Adventure', icon: '◎' },
  { name: 'Social', icon: '●' },
  { name: 'Travel', icon: '◎' },
  { name: 'Finance', icon: '◆' },
  { name: 'Health', icon: '♡' },
  { name: 'Gaming', icon: '◈' },
];

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [age, setAge] = useState('');
  const [selected, setSelected] = useState([]);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const toggleCategory = (category) => {
    if (selected.includes(category)) {
      setSelected(selected.filter(c => c !== category));
    } else {
      setSelected([...selected, category]);
    }
  };

  const handleAgeNext = () => {
    if (age && parseInt(age) >= 5 && parseInt(age) <= 120) {
      setStep(2);
    }
  };

  const handleContinue = async () => {
    setSaving(true);
    try {
      // Save to backend
      await profileAPI.update({
        age: parseInt(age),
        interests: selected
      });

      // Also store in localStorage for immediate use
      localStorage.setItem('userAge', age);
      localStorage.setItem('selectedCategories', JSON.stringify(selected));

      navigate('/recommendations');
    } catch (error) {
      console.error('Failed to save preferences:', error);
      // Still navigate even if save fails
      localStorage.setItem('userAge', age);
      localStorage.setItem('selectedCategories', JSON.stringify(selected));
      navigate('/recommendations');
    } finally {
      setSaving(false);
    }
  };

  const handleSkip = () => {
    navigate('/dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: colors.gradientSuccess,
      padding: '40px 20px',
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
      }}>
        {/* Progress Indicator */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '40px',
        }}>
          {[1, 2].map((s) => (
            <div
              key={s}
              style={{
                width: '40px',
                height: '6px',
                borderRadius: '3px',
                background: step >= s ? colors.primary : colors.border,
                transition: 'background 0.3s ease',
              }}
            />
          ))}
        </div>

        {/* Step 1: Age */}
        {step === 1 && (
          <>
            <h1 style={{
              fontSize: '40px',
              fontWeight: '700',
              textAlign: 'center',
              color: colors.textPrimary,
              marginBottom: '12px',
            }}>
              How old are you?
            </h1>
            <p style={{
              textAlign: 'center',
              color: colors.textSecondary,
              fontSize: '18px',
              marginBottom: '48px',
            }}>
              We'll personalize recommendations for your age
            </p>

            <div style={{
              maxWidth: '300px',
              margin: '0 auto 48px',
            }}>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter your age"
                min="5"
                max="120"
                style={{
                  width: '100%',
                  padding: '20px',
                  fontSize: '24px',
                  fontWeight: '600',
                  textAlign: 'center',
                  background: colors.cardBg,
                  border: `3px solid ${colors.border}`,
                  borderRadius: '16px',
                  color: colors.textPrimary,
                  outline: 'none',
                  transition: 'all 0.2s ease',
                  boxSizing: 'border-box',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = colors.primary;
                  e.target.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.3)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = colors.border;
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
            }}>
              <Button
                variant="secondary"
                onClick={handleSkip}
              >
                Skip for now
              </Button>
              <Button
                onClick={handleAgeNext}
                disabled={!age || parseInt(age) < 5 || parseInt(age) > 120}
              >
                Continue
              </Button>
            </div>
          </>
        )}

        {/* Step 2: Interests */}
        {step === 2 && (
          <>
            <h1 style={{
              fontSize: '40px',
              fontWeight: '700',
              textAlign: 'center',
              color: colors.textPrimary,
              marginBottom: '12px',
            }}>
              What interests you?
            </h1>
            <p style={{
              textAlign: 'center',
              color: colors.textSecondary,
              fontSize: '18px',
              marginBottom: '48px',
            }}>
              Select the types of achievements you want to unlock
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '16px',
              marginBottom: '48px',
            }}>
              {categories.map((cat) => {
                const isSelected = selected.includes(cat.name);
                return (
                  <div
                    key={cat.name}
                    onClick={() => toggleCategory(cat.name)}
                    style={{
                      background: isSelected ? colors.primary : colors.cardBg,
                      color: isSelected ? '#fff' : colors.textPrimary,
                      border: `3px solid ${isSelected ? colors.primary : colors.border}`,
                      borderRadius: '16px',
                      padding: '24px',
                      textAlign: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: isSelected ? '0 8px 20px rgba(99,102,241,0.3)' : '0 4px 12px rgba(0,0,0,0.08)',
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.borderColor = colors.primary;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.borderColor = colors.border;
                      }
                    }}
                  >
                    <div style={{
                      fontSize: '40px',
                      marginBottom: '12px',
                    }}>
                      {cat.icon}
                    </div>
                    <div style={{
                      fontSize: '16px',
                      fontWeight: '600',
                    }}>
                      {cat.name}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
            }}>
              <Button
                variant="secondary"
                onClick={() => setStep(1)}
              >
                Back
              </Button>
              <Button
                onClick={handleContinue}
                disabled={selected.length === 0 || saving}
              >
                {saving ? 'Saving...' : `Continue (${selected.length} selected)`}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Onboarding;