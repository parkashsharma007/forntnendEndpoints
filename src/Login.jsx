import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const { data } = await axios.post('http://localhost:8050/users/login', form);
      setMessage(data.message || 'Login successful');
      navigate('/reset');
    } catch (err) {
      const errorText = err.response?.data?.message || 'Login failed';
      setMessage(errorText);
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Email
          <input type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={form.password} onChange={(e) => handleChange('password', e.target.value)} required />
        </label>
        <button type="submit">Login</button>
      </form>
      {message && <p className="info">{message}</p>}
      <div className="links">
        <Link to="/signup">Create account</Link>
        <Link to="/forget">Forgot password?</Link>
      </div>
    </div>
  );
};

export default Login;

