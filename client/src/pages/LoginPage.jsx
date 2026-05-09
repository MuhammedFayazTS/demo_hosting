import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function LoginPage() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!phone.trim()) {
      setError('Please enter your phone number');
      return;
    }

    setLoading(true);
    try {
      // Send phone to server — server will find or create the user
      const res = await api.post('/auth/login', { phone });

      // Store userId and phone in localStorage
      // userId is sent as x-user-id header on every future request
      localStorage.setItem('userId', res.data.userId);
      localStorage.setItem('phone', res.data.phone);

      // Go to notes page
      navigate('/notes');
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h1 style={styles.title}>📝 Notes App</h1>
        <p style={styles.subtitle}>Enter your phone number to continue</p>

        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={styles.input}
          />
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Logging in...' : 'Continue'}
          </button>
        </form>

        <p style={styles.note}>No password needed. Just your phone number.</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    fontFamily: 'sans-serif',
  },
  box: {
    backgroundColor: '#fff',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '380px',
    textAlign: 'center',
  },
  title: { margin: '0 0 8px', fontSize: '28px' },
  subtitle: { color: '#666', margin: '0 0 24px' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  input: {
    padding: '12px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    outline: 'none',
  },
  button: {
    padding: '12px',
    fontSize: '16px',
    backgroundColor: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  error: { color: 'red', margin: '0', fontSize: '14px' },
  note: { color: '#999', fontSize: '13px', marginTop: '16px' },
};

export default LoginPage;
