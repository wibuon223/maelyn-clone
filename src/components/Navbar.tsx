'use client';

import Link from 'next/link';
import { Menu, Moon } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[#2a2a2a] bg-[#0f0f0f]">
      <div className="flex h-[70px] items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white">
          <span>🎨</span>
          Maelyn API
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="block md:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="h-6 w-6 text-white" />
        </button>

        {/* Auth Section - Desktop */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="https://dash.maelyn.eu"
            className="text-sm text-[#a0a0a0] transition hover:text-white"
          >
            Sign In
          </Link>
          <Link
            href="https://dash.maelyn.eu"
            className="rounded-md bg-[#6366f1] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#4f46e5]"
          >
            Get Started
          </Link>
        </div>

        {/* Theme Toggle */}
        <button className="ml-4" aria-label="Toggle dark mode">
          <Moon className="h-5 w-5 text-[#a0a0a0] transition hover:text-white" />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-[#2a2a2a] bg-[#1a1a1a] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="https://dash.maelyn.eu"
              className="text-sm text-[#a0a0a0] transition hover:text-white"
            >
              Sign In
            </Link>
            <Link
              href="https://dash.maelyn.eu"
              className="rounded-md bg-[#6366f1] px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-[#4f46e5]"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
