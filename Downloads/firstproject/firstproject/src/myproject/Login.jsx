import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

const Studentlogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) =>
    /[0-9]/.test(password) &&
    /[!@#$%^&*(),.?":{}|<>]/.test(password) &&
    password.length >= 6;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      return toast.error("All fields are required!");
    }
    if (!validateEmail(email)) {
      return toast.error("Invalid email format!");
    }
    if (!validatePassword(password)) {
      return toast.error("Password must include at least one number and one special character.");
    }

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/student/login', { email, password });
      toast.success(res.data.message || "Login successful!");

      localStorage.setItem('student', JSON.stringify(res.data.student));

      setTimeout(() => {
        window.location.href = '/student/';
      }, 1500);
    } catch (err) {
      console.error('Login Error:', err.response?.data || err.message);
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#111111] p-10 min-h-screen relative">
      
      {/* ✅ Back Button - Top Left */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 text-white hover:text-black text-sm p-2 bg-red-500 rounded-md"
      >
        ← Back
      </button>

      <div className="bg-black text-white max-w-md mx-auto mt-32 p-10 rounded-xl shadow-lg shadow-red-500 mb-6">
        <h2 className="text-2xl font-bold mb-6 text-center text-red-400">Student Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-md bg-zinc-900 text-white border border-red-500 focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 rounded-md bg-zinc-900 text-white border border-red-500 focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-md transition duration-300 transform hover:scale-105 shadow-md disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Don&apos;t have an account?{' '}
          <a href="/signup" className="text-red-400 hover:underline">Sign up</a>
        </p>
        <ToastContainer />
      </div>
    </div>
  );
};

export default Studentlogin;
