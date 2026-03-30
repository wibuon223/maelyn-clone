'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0f0f0f] px-6 py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        {/* Tag */}
        <div className="mb-6 text-center">
          <span className="inline-block bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-sm font-semibold uppercase tracking-widest text-transparent">
            Next-Gen REST API
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="mx-auto mb-6 max-w-3xl text-center text-5xl font-bold text-white md:text-6xl lg:text-7xl">
          Maelyn API : ReRise
        </h1>

        {/* Subheading */}
        <p className="mx-auto mb-8 max-w-2xl text-center text-lg text-[#a0a0a0] md:text-xl">
          Platform API yang dirancang untuk memberikan beragam fitur mulai dari AI, database,
          analytics, crypto, dan masih banyak lagi. Semua dalam satu API yang mudah digunakan,
          cepat, dan handal.
        </p>

        {/* Stats */}
        <div className="mb-12 flex justify-center gap-12 text-center text-sm text-[#a0a0a0]">
          <div>
            <div className="text-2xl font-bold text-white">50</div>
            <div>Users</div>
          </div>
          <div className="h-12 w-px bg-[#2a2a2a]" />
          <div>
            <div className="text-2xl font-bold text-white">14 rb</div>
            <div>API Calls</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="mb-16 flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
          <Link
            href="https://dash.maelyn.eu"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#6366f1] px-8 py-3 font-semibold text-white transition hover:bg-[#4f46e5]"
          >
            Start Building
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="https://docs.maelyn.eu/"
            className="inline-flex items-center justify-center rounded-lg border border-[#2a2a2a] px-8 py-3 font-semibold text-white transition hover:border-[#6366f1]"
          >
            View Documentation
          </Link>
        </div>

        {/* Hero Image Placeholder */}
        <div className="relative">
          <div className="aspect-video overflow-hidden rounded-xl border border-[#2a2a2a] bg-gradient-to-br from-[#6366f1]/20 to-[#8b5cf6]/20 backdrop-blur">
            <div className="flex h-full items-center justify-center">
              <span className="text-4xl">🎨</span>
            </div>
          </div>
          {/* Glow effect */}
          <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] opacity-0 blur-xl transition group-hover:opacity-20" />
        </div>
      </div>
    </section>
  );
}
