'use client';

import Link from 'next/link';
import { GitBranch, Share2, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#2a2a2a] bg-[#0f0f0f] px-4 sm:px-6 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 sm:gap-12 md:grid-cols-4 mb-8">
          {/* Brand */}
          <div className="animate-fade-in">
            <h3 className="mb-4 text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span>🎨</span>
              Maelyn API
            </h3>
            <p className="text-xs sm:text-sm text-[#a0a0a0] leading-relaxed">
              Platform API all-in-one untuk semua kebutuhan development Anda.
            </p>
          </div>

          {/* Product */}
          <div className="animate-fade-in animation-delay-200">
            <h4 className="mb-4 font-semibold text-white text-sm sm:text-base">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="https://docs.maelyn.eu" 
                  className="text-xs sm:text-sm text-[#a0a0a0] transition-colors duration-300 hover:text-[#6366f1]"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link 
                  href="https://dash.maelyn.eu" 
                  className="text-xs sm:text-sm text-[#a0a0a0] transition-colors duration-300 hover:text-[#6366f1]"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="https://dash.maelyn.eu"
                  className="text-xs sm:text-sm text-[#a0a0a0] transition-colors duration-300 hover:text-[#6366f1]"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="animate-fade-in animation-delay-400">
            <h4 className="mb-4 font-semibold text-white text-sm sm:text-base">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/" 
                  className="text-xs sm:text-sm text-[#a0a0a0] transition-colors duration-300 hover:text-[#6366f1]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  href="/" 
                  className="text-xs sm:text-sm text-[#a0a0a0] transition-colors duration-300 hover:text-[#6366f1]"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link 
                  href="/" 
                  className="text-xs sm:text-sm text-[#a0a0a0] transition-colors duration-300 hover:text-[#6366f1]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="animate-fade-in animation-delay-600">
            <h4 className="mb-4 font-semibold text-white text-sm sm:text-base">Social</h4>
            <div className="flex gap-4">
              <Link 
                href="#" 
                className="text-[#a0a0a0] transition-all duration-300 hover:text-[#6366f1] hover:scale-125"
              >
                <GitBranch className="h-5 w-5" />
              </Link>
              <Link 
                href="#" 
                className="text-[#a0a0a0] transition-all duration-300 hover:text-[#6366f1] hover:scale-125"
              >
                <Share2 className="h-5 w-5" />
              </Link>
              <Link 
                href="#" 
                className="text-[#a0a0a0] transition-all duration-300 hover:text-[#6366f1] hover:scale-125"
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[#2a2a2a] pt-8 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between animate-fade-in animation-delay-800">
          <p className="text-xs sm:text-sm text-[#a0a0a0]">
            © 2025 Maelyn. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6">
            <Link 
              href="/" 
              className="text-xs sm:text-sm text-[#a0a0a0] transition-colors duration-300 hover:text-[#6366f1]"
            >
              Privacy Policy
            </Link>
            <Link 
              href="/" 
              className="text-xs sm:text-sm text-[#a0a0a0] transition-colors duration-300 hover:text-[#6366f1]"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
