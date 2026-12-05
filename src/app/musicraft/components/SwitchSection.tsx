'use client';

import { FormEvent, useState } from 'react';

// "Switching from another distributor?" — paste a Spotify / Deezer link and see the
// catalog we would move, with its UPC and ISRC codes, on the portal's public page.

const PREVIEW_URL = { en: 'https://royalties.musicraft.eu/switch', cs: 'https://royalties.musicraft.eu/prechod' };

const TEXT = {
  en: {
    badge: 'Switching from another distributor?',
    title: 'Move your catalog. Keep every stream.',
    lead: 'Paste a link to your artist profile on Spotify or Deezer and see the catalog we would move — with the UPC and ISRC codes that keep your stream counts, playlists and statistics.',
    label: 'Spotify or Deezer link',
    placeholder: 'https://open.spotify.com/artist/…',
    button: 'Show my catalog',
    points: [
      { t: 'Same codes', d: 'every release goes out again with its original UPC and ISRC.' },
      { t: 'Nothing to retype', d: 'we read your releases from the link.' },
      { t: 'No gap', d: 'your old releases come down only after ours are live.' },
    ],
    offer: 'Annual plans when you move 3 or more releases: Pro 30% off every year you stay on Pro, Lite 15% off the first year.',
  },
  cs: {
    badge: 'Přecházíte od jiného distributora?',
    title: 'Převeďte katalog. Bez ztráty jediného streamu.',
    lead: 'Vložte odkaz na svůj profil interpreta na Spotify nebo Deezeru a uvidíte katalog, který převedeme — s kódy UPC a ISRC, díky kterým zůstanou počty streamů, playlisty i statistiky.',
    label: 'Odkaz na Spotify nebo Deezer',
    placeholder: 'https://open.spotify.com/artist/…',
    button: 'Zobrazit můj katalog',
    points: [
      { t: 'Stejné kódy', d: 'každé vydání doručíme znovu s původním UPC a ISRC.' },
      { t: 'Nic neopisujete', d: 'vydání načteme z odkazu.' },
      { t: 'Žádný výpadek', d: 'staré vydání se stahuje až ve chvíli, kdy je to naše živě.' },
    ],
    offer: 'Roční tarify při převodu aspoň 3 vydání: Pro o 30 % levněji každý rok, dokud zůstanete na Pro, Lite o 15 % levněji první rok.',
  },
} as const;

export default function SwitchSection({ lang = 'en' }: { lang?: 'en' | 'cs' }) {
  const t = TEXT[lang];
  const [link, setLink] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = link.trim();
    window.location.href = value ? `${PREVIEW_URL[lang]}?link=${encodeURIComponent(value)}` : PREVIEW_URL[lang];
  };

  return (
    <section
      id={lang === 'cs' ? 'prechod' : 'switch'}
      className="py-24 px-6"
      style={{ background: 'rgba(255,255,255,0.015)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6"
          style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', color: '#C4B5FD' }}
        >
          {t.badge}
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-5" style={{ color: '#E8E8F0', letterSpacing: '-0.02em' }}>
          {t.title}
        </h2>
        <p className="text-base md:text-lg mb-10" style={{ color: 'rgba(232,232,240,0.82)', lineHeight: 1.7 }}>
          {t.lead}
        </p>

        <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
          <label htmlFor={`switch-link-${lang}`} className="sr-only">
            {t.label}
          </label>
          <input
            id={`switch-link-${lang}`}
            type="url"
            inputMode="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder={t.placeholder}
            className="flex-1 px-5 py-4 rounded-xl text-base outline-none"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.18)', color: '#E8E8F0' }}
          />
          <button
            type="submit"
            className="px-7 py-4 rounded-xl text-base font-semibold text-white transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)', boxShadow: '0 0 30px rgba(124,58,237,0.35)' }}
          >
            {t.button}
          </button>
        </form>

        <ul className="grid sm:grid-cols-3 gap-4 mt-10 text-left">
          {t.points.map((p) => (
            <li key={p.t} className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <p className="text-sm font-semibold mb-1" style={{ color: '#E8E8F0' }}>
                {p.t}
              </p>
              <p className="text-sm" style={{ color: 'rgba(232,232,240,0.78)', lineHeight: 1.6 }}>
                {p.d}
              </p>
            </li>
          ))}
        </ul>

        <p className="text-sm mt-8" style={{ color: 'rgba(232,232,240,0.78)' }}>
          {t.offer}
        </p>
      </div>
    </section>
  );
}
