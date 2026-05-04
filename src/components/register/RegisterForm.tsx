'use client';

import React, { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

export default function RegisterForm() {
    const[isError, setIsError] = useState<string | null>(null);
    const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    dob: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsError(null);
    await authClient.signUp.email({
      email: formData.email,
      password: formData.password,
      name: formData.username,
      callbackURL: "/register/otp-verify"
    },{
        onRequest: () => {
            <p className='text-white'>Processing...</p>
        },
        onError: (err) => {     
        setIsError(err.error.message);
        },
        onSuccess: () => {
            router.push("/register/otp-verify")
        }
        
    });
    if(formData.password !== formData.confirmPassword){
      setIsError("Passwords do not match");
      return;
    }
    

    
    console.log('Registering:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-6">
      <div className="w-full max-w-lg rounded-2xl bg-zinc-900 p-8 shadow-xl border border-zinc-800">
        <h2 className="mb-6 text-2xl font-semibold text-white">Create Account</h2>
        <h4>{isError && <p className="text-red-500">{isError}</p>}</h4>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Username</label>
              <input
                name="username"
                type="text"
                required
                onChange={handleChange}
                className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-2.5 text-white outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Date of Birth</label>
              <input
                name="dob"
                type="date"
                required
                onChange={handleChange}
                className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-2.5 text-white outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Email</label>
            <input
              name="email"
              type="email"
              required
              onChange={handleChange}
              className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-2.5 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Password</label>
            <input
              name="password"
              type="password"
              required
              onChange={handleChange}
              className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-2.5 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              required
              onChange={handleChange}
              className="w-full rounded-lg bg-zinc-800 border border-zinc-700 p-2.5 text-white outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-4 rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-500 transition-all active:scale-[0.98]"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}