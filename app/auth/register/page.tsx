'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, phone, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to register');
      }

      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
      }

      router.push('/');
    } catch (err: any) {
      setError(err?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-700 via-emerald-600 to-lime-500 px-4 py-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#ffffff33,_transparent_60%),radial-gradient(circle_at_bottom,_#00000033,_transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-b from-white/10 to-white/0 px-8 py-10 border-r border-white/20">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4 drop-shadow">
              Join Kisan Sahayak
            </h2>
            <p className="text-sm text-emerald-100 mb-8">
              Create your free account to unlock AI-powered tools that help you protect crops,
              choose better harvests, and boost farm productivity.
            </p>
          </div>

          <div className="space-y-4 text-sm text-emerald-50">
            <div className="flex items-start space-x-3">
              <span className="mt-1 h-6 w-6 rounded-full bg-white/10 flex items-center justify-center text-xs">
                ✓
              </span>
              <p>Accurate plant disease detection through image analysis.</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="mt-1 h-6 w-6 rounded-full bg-white/10 flex items-center justify-center text-xs">
                ✓
              </span>
              <p>Smart crop suggestions for your soil, season, and region.</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="mt-1 h-6 w-6 rounded-full bg-white/10 flex items-center justify-center text-xs">
                ✓
              </span>
              <p>24/7 AI assistant to answer your farming questions.</p>
            </div>
          </div>
        </div>

        <div className="bg-white px-6 py-8 sm:px-8 sm:py-10">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-wide text-emerald-600 uppercase">
              Create your account
            </p>
            <h1 className="text-2xl font-bold text-gray-900 mt-1">Farmer registration</h1>
            <p className="text-sm text-gray-500 mt-2">
              Fill in your details to get started with AI-powered farming support.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 text-red-700 px-3 py-2 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                  placeholder="E.g. Ram Kumar"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                  placeholder="farmer@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone (optional)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                  placeholder="Create a strong password"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                  placeholder="Re-type your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2.5 rounded-lg text-sm font-semibold text-white shadow-md shadow-emerald-500/30 transition ${
                loading
                  ? 'bg-emerald-300 cursor-not-allowed'
                  : 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800'
              }`}
            >
              {loading ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/auth/login" className="font-semibold text-emerald-700 hover:underline">
              Sign in
            </Link>
          </p>

          <p className="mt-3 text-center text-xs text-gray-400">
            We value your privacy. Your information is used only to personalize your farming
            experience.
          </p>
        </div>
      </div>
    </div>
  );
}


