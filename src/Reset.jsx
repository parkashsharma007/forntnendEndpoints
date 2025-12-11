import axios from 'axios';
import { useState } from 'react';

const Reset = () => {
  const [form, setForm] = useState({
    email: '',
    oldpassword: '',
    newpassword: '',
    confrompassword: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const submitdata = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const { data } = await axios.post('http://localhost:8050/users/reset', form);
      setMessage(data.message || 'Password updated');
    } catch (err) {
      const errorText = err.response?.data?.message || 'Reset failed';
      setMessage(errorText);
    }
  };

  return (
    <div className="card">
      <h2>Reset password</h2>
      <form onSubmit={submitdata} className="form">
        <label>
          Email
          <input type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} required />
        </label>
        <label>
          Old password
          <input type="password" value={form.oldpassword} onChange={(e) => handleChange('oldpassword', e.target.value)} required />
        </label>
        <label>
          New password
          <input type="password" value={form.newpassword} onChange={(e) => handleChange('newpassword', e.target.value)} required />
        </label>
        <label>
          Confirm new password
          <input type="password" value={form.confrompassword} onChange={(e) => handleChange('confrompassword', e.target.value)} required />
        </label>
        <button type="submit">Update</button>
      </form>
      {message && <p className="info">{message}</p>}
    </div>
  );
};

export default Reset;