import React, { useState } from 'react';
import { Link } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FcGoogle } from "react-icons/fc";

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

    if (!formData.email || !formData.password) {
      toast.error('Email and password are required');
      return;
    }

    console.log('Login data:', formData);
    toast.success('Login successful');
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: `url('https://i.ibb.co/7J86kp3g/1126005-5762.jpg')`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#1E293B]/60"></div>

      {/* Login Form */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-10">
        <div className="w-full max-w-md bg-[#1E293B] bg-opacity-90 p-8 rounded-lg shadow-lg text-[#F1F5F9] min-h-[500px]">
          <h2 className="text-4xl font-bold mb-6 mt-10 text-center">Login</h2>
          <form onSubmit={handleSubmit} className="space-y-4  mt-10">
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
              <button
              type="submit"
              className="w-full flex items-center justify-center font-medium gap-5 bg-[#3B82F6] hover:bg-[#2563EB] text-white py-2 rounded transition"
            >
            <FcGoogle  className='size-8'/>
  Continue with Google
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
    </div>
  );
};

export default Login;
