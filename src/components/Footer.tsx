'use client';

import Link from 'next/link';
import { GitBranch, Share2, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#2a2a2a] bg-[#0f0f0f] px-6 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-white">Maelyn API</h3>
            <p className="text-sm text-[#a0a0a0]">
              Platform API all-in-one untuk semua kebutuhan development Anda.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link href="https://docs.maelyn.eu" className="text-sm text-[#a0a0a0] hover:text-white">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="https://dash.maelyn.eu" className="text-sm text-[#a0a0a0] hover:text-white">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="https://dash.maelyn.eu"
                  className="text-sm text-[#a0a0a0] hover:text-white"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-[#a0a0a0] hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-[#a0a0a0] hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-[#a0a0a0] hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Social</h4>
            <div className="flex gap-4">
              <Link href="#" className="text-[#a0a0a0] transition hover:text-white">
                <GitBranch className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-[#a0a0a0] transition hover:text-white">
                <Share2 className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-[#a0a0a0] transition hover:text-white">
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[#2a2a2a] pt-8 md:flex md:items-center md:justify-between">
          <p className="text-sm text-[#a0a0a0]">
            © 2025 Maelyn. All rights reserved.
          </p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <Link href="/" className="text-sm text-[#a0a0a0] hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/" className="text-sm text-[#a0a0a0] hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
