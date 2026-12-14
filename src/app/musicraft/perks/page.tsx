'use client';

import MusicraftNav from '../components/MusicraftNav';

// ─── Fat Berry DSP — negotiated offer details ──────────────────────────────
// The partner URL is live; the discount code is still pending. Filling the code
// in later is a one-line edit here — no markup changes needed. While the code
// is empty the offer renders without the code line. When the partner URL is
// set, the logo and the partner name link to the partner's site.
const FATBERRY_OFFER_CODE = '';
const FATBERRY_URL = 'https://fatberrydsp.com';

type PartnerOffer = {
  // Shown as the offer heading, e.g. "For Musicraft artists".
  label: string;
  // The negotiated terms, rendered exactly as supplied by the partner.
  text: string;
  // Discount code — see FATBERRY_OFFER_CODE above; the code line is hidden while empty.
  code: string;
};

type Partner = {
  name: string;
  // The partner supplies a light/dark SVG pair in /public/partners. Both share
  // an internal mask id, so they are referenced as image files and never
  // inlined (inlining both would collide the ids). The site renders on a fixed
  // dark background, so the dark (white-lettering) variant is the one shown;
  // logoLight is kept here for a future light surface.
  logoDark: string;
  logoLight: string;
  // Partner's site. When set, the logo and the partner name link here; empty
  // leaves both as plain, unlinked brand elements.
  url: string;
  description: string;
  offer: PartnerOffer;
};

const PARTNERS: Partner[] = [
  {
    name: 'Fat Berry DSP',
    logoDark: '/partners/fatberry-dark.svg',
    logoLight: '/partners/fatberry-light.svg',
    url: FATBERRY_URL,
    description:
      'Fat Berry DSP makes audio plugins in Birmingham. Fourteen come at no cost, and every paid one has a 30-day trial.',
    offer: {
      label: 'For Musicraft artists',
      text:
        'Voice Print — the Shusssh de-esser and the Berry Console channel strip — for $22.99 instead of $75.99. No expiry. Prices are in US dollars.',
      code: FATBERRY_OFFER_CODE,
    },
  },
];

function PartnerEntry({ partner }: { partner: Partner }) {
  const { name, logoDark, url, offer } = partner;

  // Logo slot — partner-supplied light/dark SVG pair, dark variant on this dark
  // background. Referenced as an image file, never inlined. The name lives in
  // alt so the entry stays labelled even before the asset lands.
  const logo = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logoDark}
      alt={name}
      width={244}
      height={58}
      style={{ width: '100%', maxWidth: '220px', height: 'auto' }}
    />
  );

  return (
    <article
      className="p-8 md:p-10 rounded-2xl flex flex-col gap-7"
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Brand: logo + name. When the partner URL is set, both link to the
          partner's site in a new tab. */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center" style={{ minHeight: '58px' }}>
          {url ? (
            <a href={url} target="_blank" rel="noopener" aria-label={name} className="inline-flex">
              {logo}
            </a>
          ) : (
            logo
          )}
        </div>
        <h2 className="text-xl font-bold" style={{ color: '#E8E8F0', letterSpacing: '-0.01em' }}>
          {url ? (
            <a href={url} target="_blank" rel="noopener" className="transition-opacity hover:opacity-80" style={{ color: 'inherit' }}>
              {name}
            </a>
          ) : (
            name
          )}
        </h2>
      </div>

      <p className="text-base" style={{ color: '#E8E8F0', lineHeight: 1.7 }}>
        {partner.description}
      </p>

      {/* Offer block */}
      <div
        className="p-6 rounded-xl flex flex-col gap-3"
        style={{ background: 'rgba(124,58,237,0.10)', border: '1px solid rgba(124,58,237,0.35)' }}
      >
        <div
          className="text-xs font-bold"
          style={{ color: '#C4B5FD', textTransform: 'uppercase', letterSpacing: '0.1em' }}
        >
          {offer.label}
        </div>
        <p className="text-base" style={{ color: '#E8E8F0', lineHeight: 1.7 }}>
          {offer.text}
        </p>
        {offer.code && (
          <p className="text-sm" style={{ color: '#E8E8F0' }}>
            Offer code:{' '}
            <span
              className="font-semibold"
              style={{
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                color: '#67E8F9',
                letterSpacing: '0.04em',
              }}
            >
              {offer.code}
            </span>
          </p>
        )}
      </div>
    </article>
  );
}

export default function PerksPage() {
  return (
    <div className="min-h-screen" style={{ color: '#E8E8F0', fontFamily: 'Manrope, sans-serif' }}>
      <MusicraftNav />
      <main className="pt-32 pb-24 px-6" style={{ position: 'relative', zIndex: 1 }}>
        <div className="max-w-5xl mx-auto">

          {/* Hero */}
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: '#E8E8F0', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              Partners
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(232,232,240,0.9)', lineHeight: 1.7 }}>
              We work with a small number of companies whose tools our artists actually use. Every listing here comes with something negotiated specifically for Musicraft artists. We take no commission on anything you buy through this page.
            </p>
          </div>

          {/* Partner list — data-driven; add partners to PARTNERS above, no new markup */}
          <div className="max-w-3xl mx-auto flex flex-col gap-8">
            {PARTNERS?.map((partner) => (
              <PartnerEntry key={partner?.name} partner={partner} />
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}
