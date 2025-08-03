import { useState } from 'react';
import axios from 'axios';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetLink, setResetLink] = useState('');

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      alert("⚠️ Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:4500/forgot-password', { email });
      setResetLink(response.data.resetLink);
      alert("✅ Reset link sent!");
    } catch (err) {
      alert("❌ Failed to send reset link.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(resetLink);
    alert('🔗 Link copied to clipboard!');
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg p-4 rounded-4" style={{ maxWidth: '400px', width: '100%' }}>
        <h3 className="text-center mb-4 text-primary">🔒 Forgot Password</h3>

        <form onSubmit={handleForgotPassword}>
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>

        {resetLink && (
          <div className="alert alert-info mt-4 text-break">
            <strong>Reset Link (for dev):</strong>
            <p className="small mb-2">
              <a href={resetLink} target="_blank" rel="noopener noreferrer">
                {resetLink}
              </a>
            </p>
            <button className="btn btn-sm btn-outline-primary" onClick={handleCopy}>
              📋 Copy Link
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
