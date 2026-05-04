'use client';

import React, { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { set } from 'zod';


export default function SignUpForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit =  async(e: React.FormEvent) => {
    e.preventDefault();
    
    const {data, error} = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/dashbord"
    },
    {
      onRequest: () => {
        setLoading(true);
        <p className='text-white'>Loading...</p>
      },
      onSuccess: () => {
        setLoading(false);
        router.push("/dashbord")
      },
      onError: (err) => {
        setLoading(false);
        alert(err || "An error occurred during login.");
      }
    }
  
  )
    console.log({ email, password });
    // Add your authentication logic here
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4">
      <div className="w-full max-w-md rounded-2xl bg-zinc-900 p-8 shadow-xl border border-zinc-800">
        <h2 className="mb-6 text-2xl font-semibold text-white">Login</h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Email Address</label>
            <input
            name='email'
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@gmail.com"
              className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-3 text-white outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Password</label>
            <input
            name='password'
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-3 text-white outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 p-3 font-semibold text-white hover:bg-emerald-500 transition-all active:scale-[0.98]"
          >
           {loading ? "Loading..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}