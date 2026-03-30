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
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
  'model' => 'gpt-4',
  'messages' => [[
    'role' => 'user',
    'content' => 'Hello!'
  ]]
]));
$response = json_decode(curl_exec($ch));
echo $response->message;
?>`,
};

export function WhyChooseSection() {
  const [activeLanguage, setActiveLanguage] = useState<keyof typeof codeExamples>('javascript');

  return (
    <section className="border-t border-[#2a2a2a] bg-[#0f0f0f] px-6 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
            Why Choose Maelyn API
          </h2>
          <p className="text-lg text-[#a0a0a0]">
            Built with developer experience and enterprise reliability in mind
          </p>
        </div>

        {/* Developer First Section */}
        <div className="mb-16">
          <h3 className="mb-8 text-2xl font-bold text-white">Simple & Powerful API</h3>
          <div className="grid gap-12 md:grid-cols-2">
            {/* Features List */}
            <div className="space-y-4">
              <p className="text-[#a0a0a0]">
                Dokumentasi lengkap, code examples dalam berbagai bahasa, dan SDK yang mudah
                digunakan. Mulai integrate dalam hitungan menit, bukan jam.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-white">
                  <Check className="h-5 w-5 text-[#6366f1]" />
                  <span>RESTful architecture dengan JSON response</span>
                </li>
                <li className="flex items-center gap-3 text-white">
                  <Check className="h-5 w-5 text-[#6366f1]" />
                  <span>SDK untuk JavaScript, Python, PHP, dan lainnya</span>
                </li>
                <li className="flex items-center gap-3 text-white">
                  <Check className="h-5 w-5 text-[#6366f1]" />
                  <span>Interactive API playground untuk testing</span>
                </li>
              </ul>
            </div>

            {/* Code Example */}
            <div className="space-y-4">
              <div className="flex gap-2">
                {(Object.keys(codeExamples) as Array<keyof typeof codeExamples>).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setActiveLanguage(lang)}
                    className={`rounded px-4 py-2 text-sm font-semibold transition ${
                      activeLanguage === lang
                        ? 'bg-[#6366f1] text-white'
                        : 'bg-[#2a2a2a] text-[#a0a0a0] hover:bg-[#1a1a1a]'
                    }`}
                  >
                    {lang.charAt(0).toUpperCase() + lang.slice(1)}
                  </button>
                ))}
              </div>
              <pre className="overflow-x-auto rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-4 text-sm text-[#a0a0a0]">
                <code>{codeExamples[activeLanguage]}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Stats Banner */}
        <div className="mb-16 grid gap-6 rounded-lg border border-[#2a2a2a] bg-gradient-to-r from-[#6366f1]/10 to-[#8b5cf6]/10 p-8 md:grid-cols-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#6366f1]">98.99%</div>
            <div className="mt-1 text-xs text-[#a0a0a0]">Uptime SLA</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#6366f1]">&lt;100ms</div>
            <div className="mt-1 text-xs text-[#a0a0a0]">Avg Response</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#6366f1]">Global</div>
            <div className="mt-1 text-xs text-[#a0a0a0]">CDN Network</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#6366f1]">24/7</div>
            <div className="mt-1 text-xs text-[#a0a0a0]">Monitoring</div>
          </div>
        </div>

        {/* Reliable Section */}
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Reliable & Scalable</h3>
            <p className="text-[#a0a0a0]">
              Infrastructure yang di-design untuk scale. Dari startup hingga enterprise, kami handle
              jutaan request per hari dengan uptime 99.99%.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-white">
                <Check className="h-5 w-5 text-[#6366f1]" />
                <span>Auto-scaling infrastructure</span>
              </li>
              <li className="flex items-center gap-3 text-white">
                <Check className="h-5 w-5 text-[#6366f1]" />
                <span>Built-in redundancy dan failover</span>
              </li>
              <li className="flex items-center gap-3 text-white">
                <Check className="h-5 w-5 text-[#6366f1]" />
                <span>Real-time monitoring dan alerts</span>
              </li>
            </ul>
          </div>
          <div className="rounded-lg border border-[#2a2a2a] bg-gradient-to-br from-[#6366f1]/20 to-[#8b5cf6]/20 p-8" />
        </div>
      </div>
    </section>
  );
}
