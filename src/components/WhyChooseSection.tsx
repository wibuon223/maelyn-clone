'use client';

import { Check } from 'lucide-react';
import { useState } from 'react';

const codeExamples = {
  javascript: `// JavaScript (Fetch)
const response = await fetch(
  'https://api.maelyn.eu/v1/ai/chat',
  {
    method: 'POST',
    headers: {
      'maelyn_auth': 'YOUR_API_KEY',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [{
        role: 'user',
        content: 'Hello!'
      }]
    })
  }
);
const data = await response.json();
console.log(data.message);`,

  python: `# Python
import requests

response = requests.post(
  'https://api.maelyn.eu/v1/ai/chat',
  headers={
    'maelyn_auth': 'YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  json={
    'model': 'gpt-4',
    'messages': [{
      'role': 'user',
      'content': 'Hello!'
    }]
  }
)
print(response.json()['message'])`,

  php: `<?php
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL,
  'https://api.maelyn.eu/v1/ai/chat'
);
curl_setopt($ch, CURLOPT_HTTPHEADER, array(
  'maelyn_auth: YOUR_API_KEY',
  'Content-Type: application/json'
));
curl_setopt($ch, CURLOPT_POSTFIELDS,
  json_encode([
    'model' => 'gpt-4',
    'messages' => [[
      'role' => 'user',
      'content' => 'Hello!'
    ]]
  ])
);
$response = json_decode(curl_exec($ch));
echo $response->message;
?>`,
};

export function WhyChooseSection() {
  const [activeLanguage, setActiveLanguage] = useState<keyof typeof codeExamples>('javascript');

  return (
    <section className="border-t border-[#2a2a2a] bg-[#0f0f0f] px-4 sm:px-6 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16">
          <h2 className="mb-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white animate-fade-in">
            Why Choose Maelyn API
          </h2>
          <p className="text-base sm:text-lg text-[#a0a0a0] animate-fade-in-up animation-delay-200">
            Built with developer experience and enterprise reliability in mind
          </p>
        </div>

        {/* Developer First Section */}
        <div className="mb-16">
          <h3 className="mb-8 text-2xl sm:text-3xl font-bold text-white animate-fade-in-up animation-delay-400">
            Simple & Powerful API
          </h3>
          <div className="grid gap-8 sm:gap-12 md:grid-cols-2">
            {/* Features List */}
            <div className="space-y-6">
              <p className="text-sm sm:text-base text-[#a0a0a0] leading-relaxed">
                Dokumentasi lengkap, code examples dalam berbagai bahasa, dan SDK yang mudah
                digunakan. Mulai integrate dalam hitungan menit, bukan jam.
              </p>
              <ul className="space-y-4">
                {[
                  'RESTful architecture dengan JSON response',
                  'SDK untuk JavaScript, Python, PHP, dan lainnya',
                  'Interactive API playground untuk testing'
                ].map((item, idx) => (
                  <li 
                    key={idx}
                    className="flex items-start gap-3 text-white group transition-all duration-300"
                  >
                    <Check className="h-5 w-5 text-[#6366f1] mt-0.5 flex-shrink-0 group-hover:scale-125 transition-transform duration-300" />
                    <span className="text-xs sm:text-sm group-hover:text-[#6366f1] transition-colors duration-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Code Example */}
            <div className="space-y-4">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {(Object.keys(codeExamples) as Array<keyof typeof codeExamples>).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setActiveLanguage(lang)}
                    className={`whitespace-nowrap rounded px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                      activeLanguage === lang
                        ? 'bg-[#6366f1] text-white shadow-lg shadow-[#6366f1]/50'
                        : 'bg-[#2a2a2a] text-[#a0a0a0] hover:bg-[#3a3a3a]'
                    }`}
                  >
                    {lang.charAt(0).toUpperCase() + lang.slice(1)}
                  </button>
                ))}
              </div>
              <pre className="overflow-x-auto rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-4 text-xs sm:text-sm text-[#a0a0a0] font-mono transition-all duration-300 hover:border-[#6366f1]/50">
                <code>{codeExamples[activeLanguage]}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Stats Banner */}
        <div className="mb-16 grid gap-4 sm:gap-6 rounded-lg border border-[#2a2a2a] bg-gradient-to-r from-[#6366f1]/10 to-[#8b5cf6]/10 p-6 sm:p-8 md:grid-cols-4 backdrop-blur-sm">
          {[
            { value: '98.99%', label: 'Uptime SLA' },
            { value: '<100ms', label: 'Avg Response' },
            { value: 'Global', label: 'CDN Network' },
            { value: '24/7', label: 'Monitoring' }
          ].map((stat, idx) => (
            <div key={idx} className="text-center group hover:text-[#6366f1] transition-colors duration-300">
              <div className="text-xl sm:text-2xl font-bold text-[#6366f1]">{stat.value}</div>
              <div className="mt-1 text-xs text-[#a0a0a0]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Reliable Section */}
        <div className="grid gap-8 sm:gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">Reliable & Scalable</h3>
            <p className="text-sm sm:text-base text-[#a0a0a0] leading-relaxed">
              Infrastructure yang di-design untuk scale. Dari startup hingga enterprise, kami handle
              jutaan request per hari dengan uptime 99.99%.
            </p>
            <ul className="space-y-4">
              {[
                'Auto-scaling infrastructure',
                'Built-in redundancy dan failover',
                'Real-time monitoring dan alerts'
              ].map((item, idx) => (
                <li 
                  key={idx}
                  className="flex items-start gap-3 text-white group transition-all duration-300"
                >
                  <Check className="h-5 w-5 text-[#6366f1] mt-0.5 flex-shrink-0 group-hover:scale-125 transition-transform duration-300" />
                  <span className="text-xs sm:text-sm group-hover:text-[#6366f1] transition-colors duration-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-[#2a2a2a] bg-gradient-to-br from-[#6366f1]/20 to-[#8b5cf6]/20 p-8 backdrop-blur-sm" />
        </div>
      </div>
    </section>
  );
}
