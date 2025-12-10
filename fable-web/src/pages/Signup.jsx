import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import { colors } from '../utils/colors';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setLoading(true);

  const result = await signup(name, email, password);

  if (result.success) {
    navigate('/onboarding');
  } else {
    setError(result.message || "Signup failed");
  }

  setLoading(false);
};


  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: colors.gradientSuccess,
      padding: '20px',
    }}>
      <div style={{
        background: colors.cardBg,
        borderRadius: '20px',
        padding: '40px',
        width: '100%',
        maxWidth: '400px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
      }}>
        <h1 style={{
          margin: '0 0 8px 0',
          fontSize: '32px',
          fontWeight: '700',
          textAlign: 'center',
          background: colors.gradientPrimary,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Join Fable
        </h1>
        <p style={{
          margin: '0 0 32px 0',
          textAlign: 'center',
          color: colors.textSecondary,
        }}>
          Start tracking your achievements
        </p>

        {error && (
          <div style={{
            background: `${colors.danger}10`,
            color: colors.danger,
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '20px',
            fontSize: '14px',
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <Input
            label="Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
          />
          
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
          
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />

          <Button 
            type="submit" 
            fullWidth 
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </Button>
        </form>

        <p style={{
          marginTop: '24px',
          textAlign: 'center',
          color: colors.textSecondary,
          fontSize: '14px',
        }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: colors.primary, fontWeight: '600' }}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;