import { useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const message = location.state?.message;

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:4500/login', { username, password });
      localStorage.setItem('token', res.data.token);
      alert("Login successful!");
      navigate('/'); // redirect to homepage
    } catch (error) {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Login</h2>

      {message && (
        <div className="alert alert-success text-center">
          {message}
        </div>
      )}

      <form onSubmit={handleLogin}>
        <input
          type="text"
          className="form-control my-2"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          className="form-control my-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="btn btn-primary">Login</button>
      </form>

      <p className="text-end mt-2">
        <a href="/forgot-password" className="text-decoration-none text-primary">
          Forgot Password?
        </a>
      </p>
    </div>
  );
};

export default Login;



