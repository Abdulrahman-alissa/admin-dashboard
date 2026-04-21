import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'admin@example.com' && password === 'password') {
      localStorage.setItem('auth', 'true');
      navigate('/');
    } else setError('Invalid credentials');
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="admin@example.com" className="w-full p-2 border rounded mb-4" value={email} onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="password" className="w-full p-2 border rounded mb-4" value={password} onChange={e => setPassword(e.target.value)} required />
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Login</button>
        </form>
        <p className="text-center text-gray-500 text-sm mt-4">admin@example.com / password</p>
      </div>
    </div>
  );
}
