import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        photoURL: '',
        password: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validatePassword = (password) => {
        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return false;
        }
        if (!/[A-Z]/.test(password)) {
            toast.error('Password must contain at least one uppercase letter');
            return false;
        }
        if (!/[a-z]/.test(password)) {
            toast.error('Password must contain at least one lowercase letter');
            return false;
        }
        return true;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validatePassword(formData.password)) return;

        console.log('User registered:', formData);
        toast.success('Registration successful!');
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

            {/* Register Form */}
            <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
                <div className="w-full max-w-md bg-[#1E293B] bg-opacity-90 p-8 rounded-lg shadow-lg text-[#F1F5F9] min-h-[550px]">
                    <h2 className="text-2xl font-bold mb-6 mt-6 text-center">Register</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full p-2 rounded bg-[#0F172A] border border-[#3B82F6]/30 text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                        />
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
                            type="text"
                            name="photoURL"
                            placeholder="Photo URL"
                            value={formData.photoURL}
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
                            Register
                        </button>
                        <button
                            type="submit"
                            className="w-full flex items-center justify-center font-medium gap-5 bg-[#3B82F6] hover:bg-[#2563EB] text-white py-2 rounded transition"
                        >
                            <FcGoogle className='size-8' />
                            Continue with Google
                        </button>
                    </form>
                    <p className="mt-4 text-center text-sm">
                        Already have an account?{' '}
                        <Link to="/login" className="text-[#F59E0B] hover:underline">
                            Login
                        </Link>
                    </p>
                </div>
            </div>

            <ToastContainer position="top-right" theme="dark" />
        </div>
    );
};

export default Register;
