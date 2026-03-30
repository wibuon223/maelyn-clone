'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: 'Rp 0',
    description: 'Credit Cap: 10',
    popular: false,
    features: [
      'Aktif selamanya',
      '10 credits/hari',
      'Fitur Terbatas',
      'Email support',
    ],
  },
  {
    name: 'Starter Plus',
    price: 'Rp 12K',
    description: 'Credit Cap: 5,000',
    popular: true,
    features: [
      '30 hari akses penuh',
      '5,000 credits/hari',
      'Akses ke semua fitur VIP',
      'Priority support',
    ],
  },
  {
    name: 'Pro',
    price: 'Rp 45K',
    description: 'Credit Cap: 20,000',
    popular: false,
    features: [
      '90 hari akses penuh',
      '20,000 credits/hari',
      'Akses ke semua fitur VIP',
      'Priority support',
    ],
  },
  {
    name: 'Unlimited',
    price: 'Rp 75K',
    description: 'Unlimited Credits',
    popular: false,
    badge: 'Best Value',
    features: [
      '30 hari akses penuh',
      'Unlimited credits',
      'Akses ke semua fitur VVIP',
      'Priority support',
    ],
  },
];

export function PricingSection() {
  return (
    <section className="border-t border-[#2a2a2a] bg-[#0f0f0f] px-4 sm:px-6 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white animate-fade-in">
            Simple, Transparent Pricing
          </h2>
          <p className="text-base sm:text-lg text-[#a0a0a0] animate-fade-in-up animation-delay-200">
            Pilih paket yang sesuai dengan kebutuhan Anda. Upgrade atau downgrade kapan saja.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, idx) => (
            <div
              key={plan.name}
              className={`relative rounded-lg border p-6 transition-all duration-300 group hover:shadow-lg animate-fade-in-up ${
                plan.popular
                  ? 'border-[#6366f1] bg-[#6366f1]/10 ring-1 ring-[#6366f1] md:col-span-1 lg:scale-105'
                  : 'border-[#2a2a2a] bg-[#1a1a1a] hover:border-[#6366f1]/50'
              }`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-6 inline-block rounded-full bg-[#6366f1] px-3 py-1 text-xs font-semibold text-white">
                  {plan.badge}
                </div>
              )}

              {plan.popular && (
                <div className="absolute -top-3 right-6 inline-block rounded-full bg-[#ec4899] px-3 py-1 text-xs font-semibold text-white">
                  Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="mb-2 text-lg sm:text-xl font-bold text-white">{plan.name}</h3>
                <p className="text-xs sm:text-sm text-[#a0a0a0]">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-2xl sm:text-3xl font-bold text-white">{plan.price}</span>
              </div>

              <Link
                href="https://dash.maelyn.eu"
                className={`mb-6 block rounded-lg px-4 py-2 text-center text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-[#6366f1] text-white hover:bg-[#4f46e5] hover:shadow-lg hover:shadow-[#6366f1]/50'
                    : 'border border-[#2a2a2a] text-white hover:border-[#6366f1] hover:bg-[#6366f1]/10'
                }`}
              >
                Get Started
              </Link>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-xs sm:text-sm text-[#a0a0a0] group/item">
                    <Check className="h-4 w-4 text-[#6366f1] mt-0.5 flex-shrink-0 group-hover/item:scale-125 transition-transform duration-300" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center">
          <p className="mb-4 text-xs sm:text-sm text-[#a0a0a0]">
            Semua paket termasuk akses ke seluruh API endpoints dan fitur platform
          </p>
          <Link
            href="https://dash.maelyn.eu"
            className="text-[#6366f1] transition-all duration-300 hover:text-[#4f46e5] hover:underline text-xs sm:text-sm"
          >
            Lihat perbandingan lengkap →
          </Link>
        </div>
      </div>
    </section>
  );
}
