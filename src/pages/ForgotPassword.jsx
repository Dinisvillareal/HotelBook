import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [username, setUsername] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [demoCode, setDemoCode] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  const handleRequestCode = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      const res = await axios.post(`${apiUrl}/api/Auth/forgot-password`, { username: username.trim() });
      setDemoCode(res.data.resetCode || '');
      setMessage({ type: 'success', text: res.data.message });
      setStep(2);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to request reset code.' });
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${apiUrl}/api/Auth/reset-password`, {
        username: username.trim(),
        resetToken: resetToken.trim(),
        newPassword,
      });
      setMessage({ type: 'success', text: res.data.message });
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to reset password.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#F6F4EE', fontFamily: "'Inter', sans-serif", padding: '20px' }}>
      <div style={{ backgroundColor: 'white', padding: '35px', borderRadius: '16px', width: '100%', maxWidth: '420px', border: '1px solid #e5e2da', boxShadow: '0 4px 20px rgba(13,43,38,0.06)' }}>
        <h2 style={{ fontFamily: "'Fraunces', serif", color: '#0D2B26', marginTop: 0 }}>Reset Password</h2>

        {message && (
          <div style={{ padding: '12px 14px', borderRadius: '8px', marginBottom: '18px', fontSize: '14px', fontWeight: 600, backgroundColor: message.type === 'success' ? '#EAF3ED' : '#FFF2F1', color: message.type === 'success' ? '#123028' : '#B3413B' }}>
            {message.text}
            {demoCode && <div style={{ marginTop: '6px' }}>Reset Code: <strong>{demoCode}</strong></div>}
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleRequestCode} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px', color: '#495057' }}>Username</label>
              <input type="text" required value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter your username" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1.5px solid #e5e2da', backgroundColor: '#F6F4EE' }} />
            </div>
            <button type="submit" disabled={loading} style={{ padding: '13px', borderRadius: '8px', border: 'none', backgroundColor: '#1F5D4F', color: '#FBF8F1', fontWeight: 700, cursor: 'pointer' }}>
              {loading ? 'Sending...' : 'Request Reset Code'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px', color: '#495057' }}>6-Digit Reset Code</label>
              <input type="text" required value={resetToken} onChange={(e) => setResetToken(e.target.value)} placeholder="Enter 6-digit code" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1.5px solid #e5e2da', backgroundColor: '#F6F4EE' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px', color: '#495057' }}>New Password</label>
              <input type="password" required minLength={6} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="At least 6 characters" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1.5px solid #e5e2da', backgroundColor: '#F6F4EE' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px', color: '#495057' }}>Confirm New Password</label>
              <input type="password" required minLength={6} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter new password" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1.5px solid #e5e2da', backgroundColor: '#F6F4EE' }} />
            </div>
            <button type="submit" disabled={loading} style={{ padding: '13px', borderRadius: '8px', border: 'none', backgroundColor: '#1F5D4F', color: '#FBF8F1', fontWeight: 700, cursor: 'pointer' }}>
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        )}

        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px' }}>
          <Link to="/login" style={{ color: '#1F5D4F', fontWeight: 600, textDecoration: 'none' }}>Back to Login</Link>
        </div>
      </div>
    </div>
  );
}