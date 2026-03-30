import { useState } from 'react';
import axios from '../api';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer', contact: '', location: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/auth/register', form).then(res => {
      // Redirect to login
    });
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Register</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Name" onChange={handleChange} className="w-full p-2 border" required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full p-2 border" required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full p-2 border" required />
        <select name="role" onChange={handleChange} className="w-full p-2 border">
          <option value="customer">Customer</option>
          <option value="electrician">Electrician</option>
        </select>
        <input name="contact" placeholder="Contact" onChange={handleChange} className="w-full p-2 border" />
        <input name="location" placeholder="Location" onChange={handleChange} className="w-full p-2 border" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Register</button>
      </form>
    </div>
  );
};

export default Register;