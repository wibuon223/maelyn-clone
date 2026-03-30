'use client';

import { Zap, CreditCard, Play, Sparkles, Globe, Wrench } from 'lucide-react';

const features = [
  {
    id: 'ai',
    icon: Sparkles,
    title: 'AI Tools',
    description: 'Generate teks, gambar, dan video dengan AI terdepan dari GPT-4 hingga Stable Diffusion',
    tags: ['GPT-4', 'DALL-E', 'Stable Diffusion'],
  },
  {
    id: 'payment',
    icon: CreditCard,
    title: 'Payment Gateway',
    description: 'Integrasi pembayaran aman untuk berbagai metode pembayaran digital',
    tags: ['VA', 'E-Wallet', 'QRIS', 'Credit Card'],
  },
  {
    id: 'media',
    icon: Play,
    title: 'Media Tools',
    description: 'Downloader dan converter media dari berbagai platform populer',
    tags: ['YouTube', 'TikTok', 'Instagram', 'Twitter'],
  },
  {
    id: 'entertainment',
    icon: Zap,
    title: 'Entertainment DB',
    description: 'Database lengkap anime, manga, komik, dan film dengan metadata kaya',
    tags: ['Anime', 'Manga', 'Comics', 'Movies'],
  },
  {
    id: 'web',
    icon: Globe,
    title: 'Web Tools',
    description: 'Tools untuk pengembangan web seperti screenshot dan PDF generator',
    tags: ['Screenshot', 'PDF', 'URL', 'QR'],
  },
  {
    id: 'utilities',
    icon: Wrench,
    title: 'Utilities',
    description: 'Berbagai utilitas berguna seperti converter dan validator',
    tags: ['Converter', 'Validator', 'Generator'],
  },
];

export function FeaturesGrid() {
  return (
    <section className="border-t border-[#2a2a2a] bg-[#0f0f0f] px-4 sm:px-6 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white animate-fade-in">
            All-in-One API Platform
          </h2>
          <p className="text-base sm:text-lg text-[#a0a0a0] animate-fade-in-up animation-delay-200">
            Maelyn API menghadirkan berbagai layanan dalam satu platform terintegrasi
          </p>
        </div>

        {/* Features Grid */}
        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Icon className="mb-4 h-8 w-8 text-[#6366f1] transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mb-2 text-lg sm:text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mb-4 text-xs sm:text-sm text-[#a0a0a0] leading-relaxed">{feature.description}</p>
                <div className="flex flex-wrap gap-2">
                  {feature.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#6366f1]/10 px-3 py-1 text-xs font-medium text-[#6366f1] transition-all duration-300 hover:bg-[#6366f1]/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Banner */}
        <div className="grid gap-6 rounded-lg border border-[#2a2a2a] bg-gradient-to-r from-[#6366f1]/10 to-[#8b5cf6]/10 p-6 sm:p-8 md:grid-cols-4 backdrop-blur-sm transition-all duration-300 hover:border-[#6366f1]/50">
          <div className="text-center group hover:text-[#6366f1] transition-colors duration-300">
            <div className="text-2xl sm:text-3xl font-bold text-[#6366f1]">6+</div>
            <div className="mt-2 text-xs sm:text-sm text-[#a0a0a0]">Kategori API</div>
          </div>
          <div className="text-center group hover:text-[#6366f1] transition-colors duration-300">
            <div className="text-2xl sm:text-3xl font-bold text-[#6366f1]">100+</div>
            <div className="mt-2 text-xs sm:text-sm text-[#a0a0a0]">Endpoint</div>
          </div>
          <div className="text-center group hover:text-[#6366f1] transition-colors duration-300">
            <div className="text-2xl sm:text-3xl font-bold text-[#6366f1]">98.9%</div>
            <div className="mt-2 text-xs sm:text-sm text-[#a0a0a0]">Uptime</div>
          </div>
          <div className="text-center group hover:text-[#6366f1] transition-colors duration-300">
            <div className="text-2xl sm:text-3xl font-bold text-[#6366f1]">24/7</div>
            <div className="mt-2 text-xs sm:text-sm text-[#a0a0a0]">Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}
