// client/src/pages/Register.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      return toast.error('Passwords do not match');
    }
    if (form.password.length < 6) {
      return toast.error('Password must be at least 6 characters');
    }
    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password });
      navigate('/');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card comic-panel w-full max-w-md p-8"
      >
        <h1 className="comic-heading mb-1 text-3xl text-primary">Join the Web</h1>
        <p className="mb-6 text-sm text-webwhite/60">Create your ArachnidVerse account.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            required
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
          />
          <input
            type="password"
            name="password"
            required
            placeholder="Password (min. 6 characters)"
            value={form.password}
            onChange={handleChange}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
          />
          <input
            type="password"
            name="confirmPassword"
            required
            placeholder="Confirm password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded-full bg-primary py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.02] disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-webwhite/60">
          Already a member?{' '}
          <Link to="/login" className="font-semibold text-accent hover:underline">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
