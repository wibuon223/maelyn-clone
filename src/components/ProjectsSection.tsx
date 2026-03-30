'use client';

import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 'files',
    name: 'Yutia Files',
    description: 'Hosting file gambar dengan URL permanen — simpan, bagikan, dan akses kapan saja tanpa khawatir link mati.',
    url: 'https://files.maelyn.eu',
    icon: '📁',
  },
  {
    id: 'store',
    name: 'Maelyn Store',
    description: 'Toko resmi produk digital Maelyn — temukan berbagai layanan dan produk pilihan yang dirancang untuk kebutuhan developer.',
    url: 'https://store.maelyn.eu',
    icon: '🛍️',
  },
  {
    id: 'links',
    name: 'Yutia Links',
    description: 'URL shortener dengan custom domain dan analytics mendalam — pantau klik, sumber trafik, dan performa link secara real-time.',
    url: 'https://links.maelyn.eu',
    icon: '🔗',
  },
  {
    id: 'paste',
    name: 'Maelyn Paste',
    description: 'Bagikan potongan kode atau teks dengan mudah — mirip Pastebin, lengkap dengan syntax highlighting dan link yang bisa dibagikan seketika.',
    url: 'https://paste.maelyn.eu',
    icon: '📝',
  },
  {
    id: 'qr',
    name: 'Maelyn QR',
    description: 'Generator QR code dengan beragam style dan desain — buat QR yang menarik, bisa dikustomisasi warna, bentuk, dan logo di tengahnya.',
    url: 'https://qr.maelyn.eu',
    icon: '📱',
  },
  {
    id: 'cashify',
    name: 'Cashify',
    description: 'Ubah QRIS statis kamu menjadi payment gateway otomatis — terima pembayaran dinamis tanpa perlu infrastruktur payment yang rumit.',
    url: 'https://cashify.my.id',
    icon: '💳',
  },
];

export function ProjectsSection() {
  return (
    <section className="border-t border-[#2a2a2a] bg-[#0f0f0f] px-4 sm:px-6 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white animate-fade-in">
            Other Projects & Services
          </h2>
          <p className="text-base sm:text-lg text-[#a0a0a0] animate-fade-in-up animation-delay-200">
            Eksplorasi ekosistem lengkap dari layanan yang kami kembangkan
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <Link
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover group animate-fade-in-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="mb-4 text-4xl group-hover:scale-125 transition-transform duration-300">
                {project.icon}
              </div>
              <h3 className="mb-2 text-lg sm:text-xl font-bold text-white">{project.name}</h3>
              <p className="mb-4 text-xs sm:text-sm text-[#a0a0a0] line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                {project.description}
              </p>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#6366f1] transition-all duration-300 group-hover:gap-3">
                <span>Visit {project.name.split(' ')[0]}</span>
                <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
