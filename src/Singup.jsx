import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Singup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstname: '',
    email: '',
    phone: '',
    PANno: '',
    password: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const { data } = await axios.post('http://localhost:8050/users/add', form);
      setMessage(data.message || 'Signup successful');
      navigate('/login');
    } catch (err) {
      const errorText = err.response?.data?.message || 'Signup failed';
      setMessage(errorText);
    }
  };

  return (
    <div className="card">
      <h2>Create account</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          First name
          <input type="text" value={form.firstname} onChange={(e) => handleChange('firstname', e.target.value)} />
        </label>
        <label>
          Email *
          <input type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} required />
        </label>
        <label>
          Phone
          <input type="tel" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} />
        </label>
        <label>
          PAN
          <input type="text" value={form.PANno} onChange={(e) => handleChange('PANno', e.target.value)} />
        </label>
        <label>
          Password *
          <input type="password" value={form.password} onChange={(e) => handleChange('password', e.target.value)} required />
        </label>
        <button type="submit">Signup</button>
      </form>
      {message && <p className="info">{message}</p>}
      <div className="links">
        <Link to="/login">Already have an account?</Link>
      </div>
    </div>
  );
};

export default Singup;