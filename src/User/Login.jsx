import React, { useState } from 'react';
import { Link } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic client-side validation
    if (!formData.email || !formData.password) {
      toast.error('Email and password are required');
      return;
    }

    // TODO: Add actual login logic (e.g., Firebase)
    console.log('Login data:', formData);
    toast.success('Login successful');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F172A] text-[#F1F5F9] px-4">
      <div className="w-full max-w-md bg-[#1E293B] p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-2 rounded bg-[#0F172A] border border-[#3B82F6]/30 text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
          />
          
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full p-2 rounded bg-[#0F172A] border border-[#3B82F6]/30 text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
          />
          <button
            type="submit"
            className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white py-2 rounded transition"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Don’t have an account?{' '}
          <Link to="/register" className="text-[#F59E0B] hover:underline">
            Register
          </Link>
        </p>
      </div>
      <ToastContainer position="top-right" theme="dark" />
    </div>
  );
};

export default Login;
