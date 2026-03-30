'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0f0f0f] px-4 py-24 sm:px-6 md:py-40 lg:py-48">
      {/* Background gradient effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 h-96 w-96 bg-[#6366f1]/20 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="absolute bottom-0 right-0 h-80 w-80 bg-[#8b5cf6]/10 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Tag */}
        <div className="mb-6 text-center animate-fade-in">
          <span className="inline-block bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-xs sm:text-sm font-bold uppercase tracking-widest text-transparent">
            Next-Gen REST API
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="mx-auto mb-6 max-w-4xl text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight animate-fade-in-up">
          Maelyn API : ReRise
        </h1>

        {/* Subheading */}
        <p className="mx-auto mb-8 max-w-3xl text-center text-base sm:text-lg md:text-xl text-[#a0a0a0] leading-relaxed animate-fade-in-up animation-delay-200">
          Platform API yang dirancang untuk memberikan beragam fitur mulai dari AI, database,
          analytics, crypto, dan masih banyak lagi. Semua dalam satu API yang mudah digunakan,
          cepat, dan handal.
        </p>

        {/* Stats */}
        <div className="mb-12 flex flex-col sm:flex-row justify-center gap-8 sm:gap-12 text-center text-xs sm:text-sm text-[#a0a0a0] animate-fade-in-up animation-delay-400">
          <div className="group hover:text-white transition-colors duration-300">
            <div className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#6366f1] transition-colors">50</div>
            <div className="text-xs sm:text-base">Users</div>
          </div>
          <div className="hidden sm:block h-12 w-px bg-gradient-to-b from-transparent via-[#2a2a2a] to-transparent" />
          <div className="group hover:text-white transition-colors duration-300">
            <div className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#6366f1] transition-colors">14 rb</div>
            <div className="text-xs sm:text-base">API Calls</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="mb-16 flex flex-col sm:flex-row gap-4 sm:justify-center sm:gap-6 animate-fade-in-up animation-delay-600">
          <Link
            href="https://dash.maelyn.eu"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#6366f1] px-6 sm:px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#4f46e5] hover:shadow-lg hover:shadow-[#6366f1]/50 active:scale-95"
          >
            Start Building
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="https://docs.maelyn.eu/"
            className="inline-flex items-center justify-center rounded-lg border border-[#2a2a2a] px-6 sm:px-8 py-3 font-semibold text-white transition-all duration-300 hover:border-[#6366f1] hover:bg-[#6366f1]/10 active:scale-95"
          >
            View Documentation
          </Link>
        </div>

        {/* Hero Image Area with glow effect */}
        <div className="relative group">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-50" />
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-[#2a2a2a] bg-gradient-to-br from-[#6366f1]/20 to-[#8b5cf6]/20 backdrop-blur p-4 sm:p-8 md:p-12 transition-all duration-300 group-hover:border-[#6366f1]/50">
            <div className="flex h-full items-center justify-center flex-col gap-4">
              <span className="text-6xl sm:text-7xl md:text-8xl animate-bounce">🎨</span>
              <p className="text-xs sm:text-sm text-[#a0a0a0] text-center">Maelyn API Mascot</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
