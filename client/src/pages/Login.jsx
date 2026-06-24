// client/src/pages/Login.jsx
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      navigate(location.state?.from?.pathname || '/');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card comic-panel w-full max-w-md p-8"
      >
        <h1 className="comic-heading mb-1 text-3xl text-primary">Welcome Back</h1>
        <p className="mb-6 text-sm text-webwhite/60">Log in to keep swinging through ArachnidVerse.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded-full bg-primary py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.02] disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-webwhite/60">
          New to ArachnidVerse?{' '}
          <Link to="/register" className="font-semibold text-accent hover:underline">
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
