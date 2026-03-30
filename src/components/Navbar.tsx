'use client';

import Link from 'next/link';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <nav className="sticky top-0 z-50 border-b border-[#2a2a2a] bg-[#0f0f0f] backdrop-blur-md transition-all duration-300">
      <div className="flex h-[70px] items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-2 text-xl font-bold text-white transition-transform duration-300 hover:scale-105"
        >
          <span className="text-2xl">🎨</span>
          <span className="hidden sm:inline">Maelyn API</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="block md:hidden p-2 text-white transition-colors duration-200 hover:text-[#6366f1]"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Auth Section - Desktop */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="https://dash.maelyn.eu"
            className="text-sm text-[#a0a0a0] transition-all duration-200 hover:text-white"
          >
            Sign In
          </Link>
          <Link
            href="https://dash.maelyn.eu"
            className="rounded-md bg-[#6366f1] px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#4f46e5] hover:shadow-lg hover:shadow-[#6366f1]/50 active:scale-95"
          >
            Get Started
          </Link>
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={() => setIsDark(!isDark)}
          className="ml-2 p-2 text-[#a0a0a0] transition-all duration-200 hover:text-white md:ml-4"
          aria-label="Toggle dark mode"
        >
          {isDark ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="animate-in slide-in-from-top-2 border-t border-[#2a2a2a] bg-[#1a1a1a] px-4 py-4 md:hidden">
          <div className="space-y-3">
            <Link
              href="https://dash.maelyn.eu"
              className="block text-sm text-[#a0a0a0] transition-colors duration-200 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              Sign In
            </Link>
            <Link
              href="https://dash.maelyn.eu"
              className="block rounded-md bg-[#6366f1] px-4 py-2 text-center text-sm font-semibold text-white transition-all duration-200 hover:bg-[#4f46e5]"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
