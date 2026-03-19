'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || 'Failed to login');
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
              Welcome back to Kisan Sahayak
            </h2>
            <p className="text-sm text-emerald-100 mb-8">
              Sign in to access AI-powered plant disease detection, crop suggestions, and your
              personalized farming assistant.
            </p>
          </div>

          <div className="space-y-4 text-sm text-emerald-50">
            <div className="flex items-start space-x-3">
              <span className="mt-1 h-6 w-6 rounded-full bg-white/10 flex items-center justify-center text-xs">
                1
              </span>
              <p>Upload crop images and get instant disease diagnosis.</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="mt-1 h-6 w-6 rounded-full bg-white/10 flex items-center justify-center text-xs">
                2
              </span>
              <p>Get smart crop suggestions tailored to your region and soil.</p>
            </div>
            <div className="flex items-start space-x-3">
              <span className="mt-1 h-6 w-6 rounded-full bg-white/10 flex items-center justify-center text-xs">
                3
              </span>
              <p>Chat with the AI assistant for quick farming advice anytime.</p>
            </div>
          </div>
        </div>

        <div className="bg-white px-6 py-8 sm:px-8 sm:py-10">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-wide text-emerald-600 uppercase">
              Farmer login
            </p>
            <h1 className="text-2xl font-bold text-gray-900 mt-1">Sign in to your account</h1>
            <p className="text-sm text-gray-500 mt-2">
              Enter your registered email and password to continue.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 text-red-700 px-3 py-2 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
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
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <span className="text-xs text-gray-400">Keep it secure, don&apos;t share it.</span>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                placeholder="Enter your password"
                required
              />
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
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            New to Kisan Sahayak?{' '}
            <Link href="/auth/register" className="font-semibold text-emerald-700 hover:underline">
              Create an account
            </Link>
          </p>

          <p className="mt-3 text-center text-xs text-gray-400">
            By signing in, you agree to our terms of use and privacy policy.
          </p>
        </div>
      </div>
    </div>
  );
}


