import axios from 'axios';
import { useState } from 'react';


const Forget = () => {
  const [form, setForm] = useState({
    email: '',
    newpassword: '',
    confrompassword: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handel = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const { data } = await axios.post('http://localhost:8050/users/forget', form);
      setMessage(data.message || 'Password updated');
    } catch (err) {
      const errorText = err.response?.data?.message || 'Request failed';
      setMessage(errorText);
    }
  };
  return (
    <div className="card">
      <h2>Forgot password</h2>
      <form onSubmit={handel} className="form">
        <label>
          Email
          <input type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} required />
        </label>
        <label>
          New password
          <input type="password" value={form.newpassword} onChange={(e) => handleChange('newpassword', e.target.value)} required />
        </label>
        <label>
          Confirm new password
          <input type="password" value={form.confrompassword} onChange={(e) => handleChange('confrompassword', e.target.value)} required />
        </label>
        <button type="submit">Submit</button>
      </form>
      {message && <p className="info">{message}</p>}
    </div>
  );
};

export default Forget;
