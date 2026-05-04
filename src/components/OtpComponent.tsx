'use client';

import React, { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { useRouter, useSearchParams } from 'next/navigation'; 

export default function VerifyOTP() {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || ""; 

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    await authClient.verifyEmail({
        token: otp,
        callbackURL: "/dashboard",
    }, {
        onSuccess: () => {
            router.push("/dashboard");
        },
        onError: (ctx) => {
            setError(ctx.error.message);
            setLoading(false);
        }
    });
  };

  const handleResend = async () => {
    if (!email) {
        setError("Email not found. Please try registering again.");
        return;
    }
    await authClient.sendVerificationEmail({ 
        email,
        callbackURL: "/dashboard" 
    });
    alert("New code sent to your email!");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-6">
      <div className="w-full max-w-md rounded-2xl bg-zinc-900 p-8 shadow-xl border border-zinc-800 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Check your email</h2>
        <p className="text-zinc-400 mb-8 text-sm">
            We've sent a code to <span className="text-emerald-400">{email}</span>
        </p>

        <form onSubmit={handleVerify} className="space-y-6">
          <div className="flex justify-center">
            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} // Only numbers
              placeholder="000"
              className="w-48 text-center text-3xl tracking-[0.5em] font-bold rounded-lg bg-zinc-800 border border-zinc-700 p-3 text-white outline-none focus:border-emerald-500 transition-all"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm bg-red-500/10 border border-red-500/50 p-2 rounded-lg">{error}</p>}

          <button
            type="submit"
            disabled={loading || otp.length < 6}
            className="w-full rounded-lg bg-emerald-600 p-3 font-semibold text-white hover:bg-emerald-500 transition-all disabled:opacity-50 active:scale-95"
          >
            {loading ? "Verifying..." : "Verify Account"}
          </button>
        </form>
        
        <button 
          onClick={handleResend}
          className="mt-6 text-sm text-zinc-500 hover:text-zinc-300 underline underline-offset-4"
        >
          Resend Code
        </button>
      </div>
    </div>
  );
}