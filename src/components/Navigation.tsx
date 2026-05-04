'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';


export default function Navigation() {
  const {data : sesssion,} = authClient.useSession();
  const router = useRouter();

  const handleSignOut = async()=>{
    await authClient.signOut();
    router.push("/login")
  }

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => router.push("/")}>
            <div className="w-8 h-8 bg-gradient-to-tr from-emerald-500 to-blue-600 rounded-lg animate-pulse" />
            <span className="text-white font-bold text-xl tracking-tight">Nexus</span>
          </div>

          {/* Desktop Menu */}
          {sesssion && (
            <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-zinc-400 hover:text-emerald-400 transition-colors">Home</Link>
            <Link href="/about" className="text-zinc-400 hover:text-emerald-400 transition-colors">About</Link>
            <Link href="/contact" className="text-zinc-400 hover:text-emerald-400 transition-colors">Contact</Link>
          </div>
          )}

          {/* Auth Buttons - Desktop View (FIXED) */}
          {!sesssion && (
            <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => router.push("/login")} 
              className="text-zinc-400 hover:text-white px-4 py-2 transition-colors"
            >
              Login
            </button>
            <button 
              onClick={() => router.push("/register")} 
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 rounded-full font-medium transition-all active:scale-95"
            >
              Register
            </button>
          </div>
          )}

          {sesssion && (
             <div className="hidden md:flex items-center space-x-4">
              <span className='py-2 px-4 bg-[blue] text-white rounded-full'>{sesssion.user.name?.charAt(0).toUpperCase()}</span>
            <button 
              onClick={handleSignOut} 
              className="hover:cursor-pointer bg-[red] hover:bg-red-500 text-white px-5 py-2 rounded-full font-medium transition-all active:scale-95"
            >
              Logout
            </button>
          </div>
          )}


          {/* Mobile Menu Button */}
          {/* <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-white p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div> */}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {/* {isOpen && (
        <div className="md:hidden bg-zinc-900 border-b border-zinc-800 p-4 space-y-4">
          <Link href="/" onClick={() => setIsOpen(false)} className="block text-zinc-400 hover:text-emerald-400">Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="block text-zinc-400 hover:text-emerald-400">About</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="block text-zinc-400 hover:text-emerald-400">Contact</Link>
          <hr className="border-zinc-800" />
          <button onClick={() => { router.push("/login"); setIsOpen(false); }} className="w-full text-left text-zinc-400 py-2">Login</button>
          <button onClick={() => { router.push("/register"); setIsOpen(false); }} className="w-full bg-emerald-600 text-white py-2 rounded-lg">Register</button>
        </div>
      )} */}
    </nav>
  );
}