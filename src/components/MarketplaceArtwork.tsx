import { useState } from 'react';
import { Package } from 'lucide-react';
import type { ArtworkKind } from '../types/marketplace';

interface MarketplaceArtworkProps {
  kind: ArtworkKind;
  imageUrl?: string;
  alt: string;
  className?: string;
}

export function MarketplaceArtwork({ kind, imageUrl, alt, className = '' }: MarketplaceArtworkProps) {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F7F5EF] via-[#EFECE3] to-[#E5E0D4] ${className}`}
      role="img"
      aria-label={alt}
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#DCD6C8]/75 to-transparent"
        aria-hidden="true"
      />
      <svg viewBox="0 0 360 270" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ma-em" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#087058" />
            <stop offset="55%" stopColor="#045643" />
            <stop offset="100%" stopColor="#022E23" />
          </linearGradient>
          <linearGradient id="ma-go" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F2DF9F" />
            <stop offset="48%" stopColor="#C9A24B" />
            <stop offset="100%" stopColor="#8E6C22" />
          </linearGradient>
          <linearGradient id="ma-ob" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3C4442" />
            <stop offset="100%" stopColor="#121615" />
          </linearGradient>
          <linearGradient id="ma-st" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C9CECC" />
            <stop offset="42%" stopColor="#F4F6F5" />
            <stop offset="100%" stopColor="#8D9592" />
          </linearGradient>
          <linearGradient id="ma-iv" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E1DAD0" />
          </linearGradient>
          <linearGradient id="ma-ol" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#CFA068" />
            <stop offset="100%" stopColor="#7C532B" />
          </linearGradient>
          <linearGradient id="ma-am" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4CC76" />
            <stop offset="100%" stopColor="#754911" />
          </linearGradient>
          <radialGradient id="ma-sh" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#12201C" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#12201C" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="180" cy="222" rx="92" ry="13" fill="url(#ma-sh)" />

        {kind === 'pastries' && (
          <g>
            <rect x="74" y="128" width="212" height="86" rx="14" fill="url(#ma-em)" stroke="url(#ma-go)" strokeWidth="2.5" />
            <rect x="86" y="116" width="188" height="24" rx="8" fill="url(#ma-iv)" />
            {/* Baklawa & Makroudh diamonds */}
            <polygon points="128,118 152,102 176,118 152,134" fill="url(#ma-ol)" stroke="#F2DF9F" strokeWidth="1.5" />
            <polygon points="158,118 182,100 206,118 182,136" fill="url(#ma-go)" stroke="#FFFFFF" strokeWidth="1.2" />
            <polygon points="188,118 212,102 236,118 212,134" fill="url(#ma-ol)" stroke="#F2DF9F" strokeWidth="1.5" />
            <circle cx="152" cy="116" r="5" fill="#4E7A38" />
            <circle cx="182" cy="116" r="5" fill="#4E7A38" />
            <circle cx="212" cy="116" r="5" fill="#4E7A38" />
            <text x="180" y="178" textAnchor="middle" fill="#F2DF9F" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              DARNA TRAITEUR
            </text>
          </g>
        )}

        {kind === 'couscous' && (
          <g>
            {/* Traditional Tunisian brass & ceramic serving bowl */}
            <path d="M80 146 H280 C274 198, 232 218, 180 218 C128 218, 86 198, 80 146 Z" fill="url(#ma-em)" stroke="url(#ma-go)" strokeWidth="3" />
            <ellipse cx="180" cy="146" rx="100" ry="18" fill="#E8C772" />
            {/* Conical tagine lid silhouette floating slightly / accent */}
            <path d="M110 144 C112 106, 152 84, 180 56 C208 84, 248 106, 250 144 Z" fill="url(#ma-iv)" stroke="url(#ma-go)" strokeWidth="2.5" opacity="0.92" />
            <circle cx="180" cy="52" r="9" fill="url(#ma-go)" />
            <path d="M132 124 Q180 136 228 124" stroke="#045643" strokeWidth="3" strokeDasharray="8 6" fill="none" />
          </g>
        )}

        {kind === 'caftan' && (
          <g>
            {/* Stylized luxury embroidered caftan silhouette */}
            <path d="M148 44 L212 44 L256 96 L228 118 L210 100 L226 220 H134 L150 100 L132 118 L104 96 Z" fill="url(#ma-em)" stroke="url(#ma-go)" strokeWidth="2" />
            <path d="M174 44 H186 V220 H174 Z" fill="url(#ma-go)" />
            <rect x="148" y="114" width="64" height="10" rx="5" fill="url(#ma-go)" />
            <path d="M164 44 C170 64, 190 64, 196 44" fill="#FAF8F3" />
            <circle cx="180" cy="80" r="3" fill="#FFFFFF" />
            <circle cx="180" cy="94" r="3" fill="#FFFFFF" />
            <circle cx="180" cy="142" r="3" fill="#FFFFFF" />
          </g>
        )}

        {kind === 'pottery' && (
          <g>
            <path d="M152 54 H208 L200 78 C226 106, 236 144, 218 188 C210 208, 198 218, 180 218 C162 218, 150 208, 142 188 C124 144, 134 106, 160 78 Z" fill="url(#ma-iv)" stroke="#045643" strokeWidth="2.5" />
            <rect x="150" y="50" width="60" height="10" rx="5" fill="url(#ma-go)" />
            <path d="M134 132 Q180 150 226 132" stroke="#045643" strokeWidth="6" fill="none" />
            <path d="M136 154 Q180 170 224 154" stroke="url(#ma-go)" strokeWidth="4" fill="none" />
            <path d="M152 94 Q130 98 134 124" stroke="url(#ma-go)" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M208 94 Q230 98 226 124" stroke="url(#ma-go)" strokeWidth="6" strokeLinecap="round" fill="none" />
          </g>
        )}

        {kind === 'jewelry' && (
          <g>
            <rect x="108" y="88" width="144" height="126" rx="18" fill="url(#ma-em)" stroke="url(#ma-go)" strokeWidth="2.5" />
            <path d="M136 102 C136 176, 224 176, 224 102" stroke="url(#ma-go)" strokeWidth="4.5" fill="none" />
            <polygon points="180,152 194,174 180,192 166,174" fill="url(#ma-go)" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="144" cy="126" r="5" fill="#F2DF9F" />
            <circle cx="216" cy="126" r="5" fill="#F2DF9F" />
          </g>
        )}

        {kind === 'giftbox' && (
          <g>
            <rect x="102" y="114" width="156" height="104" rx="10" fill="url(#ma-em)" />
            <rect x="94" y="88" width="172" height="32" rx="8" fill="#066E56" stroke="url(#ma-go)" strokeWidth="2" />
            <rect x="168" y="88" width="24" height="130" fill="url(#ma-go)" />
            <rect x="102" y="152" width="156" height="18" fill="url(#ma-go)" />
            {/* Bow */}
            <path d="M180 88 C144 48, 126 78, 166 88" fill="url(#ma-go)" />
            <path d="M180 88 C216 48, 234 78, 194 88" fill="url(#ma-go)" />
          </g>
        )}

        {kind === 'espresso' && (
          <g>
            <rect x="112" y="54" width="136" height="162" rx="16" fill="url(#ma-em)" />
            <rect x="112" y="54" width="136" height="36" rx="14" fill="url(#ma-st)" />
            <rect x="112" y="82" width="136" height="8" fill="url(#ma-go)" />
            <circle cx="180" cy="70" r="14" fill="#172320" stroke="url(#ma-go)" strokeWidth="2.5" />
            <circle cx="180" cy="70" r="9" fill="#FAF8F3" />
            <line x1="180" y1="70" x2="186" y2="64" stroke="#C8102E" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="150" y="96" width="60" height="20" rx="4" fill="url(#ma-st)" />
            <path d="M196 116 L248 130" stroke="url(#ma-ol)" strokeWidth="9" strokeLinecap="round" />
            <rect x="108" y="196" width="144" height="24" rx="5" fill="url(#ma-ob)" />
            <path d="M158 156 H202 L197 194 H163 Z" fill="url(#ma-iv)" />
          </g>
        )}

        {kind === 'headphones' && (
          <g>
            <path d="M108 148 C108 70, 252 70, 252 148" stroke="url(#ma-ob)" strokeWidth="18" strokeLinecap="round" fill="none" />
            <path d="M114 142 C114 78, 246 78, 246 142" stroke="url(#ma-go)" strokeWidth="3" fill="none" />
            <rect x="82" y="144" width="44" height="68" rx="22" fill="url(#ma-em)" />
            <rect x="234" y="144" width="44" height="68" rx="22" fill="url(#ma-em)" />
            <circle cx="104" cy="178" r="10" stroke="url(#ma-go)" strokeWidth="2.5" />
            <circle cx="256" cy="178" r="10" stroke="url(#ma-go)" strokeWidth="2.5" />
          </g>
        )}

        {kind === 'airfryer' && (
          <g>
            <path d="M114 82 C114 58, 134 46, 180 46 C226 46, 246 58, 246 82 L242 206 C241 217, 232 222, 220 222 H140 C128 222, 119 217, 118 206 Z" fill="url(#ma-ob)" />
            <rect x="140" y="84" width="80" height="36" rx="10" fill="#0F1413" stroke="url(#ma-go)" strokeWidth="1.5" />
            <text x="180" y="108" textAnchor="middle" fill="#F2DF9F" fontSize="18" fontWeight="700">190°</text>
            <rect x="166" y="144" width="28" height="62" rx="10" fill="url(#ma-st)" />
          </g>
        )}

        {kind === 'oud' && (
          <g>
            <rect x="122" y="96" width="116" height="126" rx="16" fill="url(#ma-am)" stroke="url(#ma-go)" strokeWidth="2" />
            <rect x="150" y="42" width="60" height="40" rx="6" fill="url(#ma-em)" stroke="url(#ma-go)" strokeWidth="2" />
            <rect x="162" y="82" width="36" height="16" fill="url(#ma-go)" />
            <rect x="140" y="128" width="80" height="64" rx="4" fill="#FAF8F3" />
            <text x="180" y="156" textAnchor="middle" fill="#045643" fontSize="11" fontWeight="700" fontFamily="Cairo, sans-serif">عود قرطاج</text>
            <text x="180" y="177" textAnchor="middle" fill="#52615C" fontSize="8" fontWeight="600">100 ML · EDP</text>
          </g>
        )}

        {kind === 'teaset' && (
          <g>
            <path d="M58 194 H302 L292 214 H68 Z" fill="url(#ma-ol)" />
            <ellipse cx="180" cy="194" rx="122" ry="11" fill="#D4A972" />
            <path d="M116 142 C116 112, 138 102, 162 102 C186 102, 208 112, 208 142 C208 174, 192 190, 162 190 C132 190, 116 174, 116 142 Z" fill="url(#ma-iv)" />
            <ellipse cx="162" cy="104" rx="28" ry="6" fill="url(#ma-em)" />
            <circle cx="162" cy="95" r="7" fill="url(#ma-go)" />
            <path d="M118 128 C92 126, 90 166, 120 168" stroke="url(#ma-em)" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M204 148 Q228 142 232 118" stroke="url(#ma-iv)" strokeWidth="11" strokeLinecap="round" fill="none" />
            <rect x="236" y="156" width="32" height="32" rx="6" fill="url(#ma-em)" />
            <rect x="274" y="162" width="26" height="26" rx="5" fill="url(#ma-iv)" />
          </g>
        )}

        {kind === 'smartwatch' && (
          <g>
            <rect x="150" y="34" width="60" height="72" rx="14" fill="url(#ma-em)" />
            <rect x="150" y="168" width="60" height="62" rx="14" fill="url(#ma-em)" />
            <circle cx="180" cy="136" r="56" fill="url(#ma-go)" />
            <circle cx="180" cy="136" r="50" fill="url(#ma-ob)" />
            <text x="180" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="700">10:42</text>
            <text x="180" y="158" textAnchor="middle" fill="#F2DF9F" fontSize="9.5" fontWeight="600">74 BPM</text>
          </g>
        )}

        {kind === 'lamp' && (
          <g>
            <ellipse cx="180" cy="136" rx="74" ry="38" fill="#F6D88C" opacity="0.28" />
            <ellipse cx="180" cy="216" rx="44" ry="10" fill="url(#ma-go)" />
            <rect x="172" y="106" width="16" height="108" fill="url(#ma-go)" />
            <path d="M108 116 C108 62, 138 48, 180 48 C222 48, 252 62, 252 116 Z" fill="url(#ma-em)" />
            <ellipse cx="180" cy="116" rx="72" ry="10" fill="#F4DB9B" />
          </g>
        )}

        {kind === 'bag' && (
          <g>
            <path d="M116 112 C116 32, 244 32, 244 112" stroke="url(#ma-em)" strokeWidth="10" fill="none" />
            <rect x="96" y="114" width="168" height="104" rx="18" fill="url(#ma-em)" />
            <path d="M96 130 C96 118, 106 112, 118 112 H242 C254 112, 264 118, 264 130 L248 164 C244 172, 236 176, 226 176 H134 C124 176, 116 172, 112 164 Z" fill="#066B53" stroke="url(#ma-go)" strokeWidth="1.5" />
            <rect x="166" y="160" width="28" height="24" rx="6" fill="url(#ma-go)" />
          </g>
        )}

        {kind === 'vacuum' && (
          <g>
            <rect x="118" y="204" width="112" height="20" rx="8" fill="url(#ma-ob)" />
            <path d="M188 206 L158 76" stroke="url(#ma-em)" strokeWidth="11" strokeLinecap="round" />
            <rect x="124" y="42" width="84" height="46" rx="14" transform="rotate(-12 166 65)" fill="url(#ma-ob)" />
            <circle cx="144" cy="58" r="7" fill="url(#ma-go)" />
          </g>
        )}

        {kind === 'speaker' && (
          <g>
            <path d="M132 102 C132 68, 228 68, 228 102" stroke="url(#ma-ol)" strokeWidth="8" fill="none" />
            <rect x="92" y="96" width="176" height="114" rx="34" fill="url(#ma-em)" />
            <circle cx="146" cy="153" r="24" stroke="url(#ma-go)" strokeWidth="2.5" opacity="0.75" />
            <circle cx="214" cy="153" r="24" stroke="url(#ma-go)" strokeWidth="2.5" opacity="0.75" />
          </g>
        )}

        {kind === 'skincare' && (
          <g>
            <rect x="114" y="102" width="66" height="114" rx="14" fill="url(#ma-am)" />
            <rect x="133" y="76" width="28" height="26" rx="4" fill="url(#ma-ob)" />
            <rect x="192" y="122" width="60" height="94" rx="14" fill="url(#ma-em)" />
            <rect x="207" y="98" width="30" height="24" rx="4" fill="url(#ma-go)" />
          </g>
        )}

        {kind === 'cushions' && (
          <g>
            <rect x="148" y="64" width="136" height="142" rx="22" transform="rotate(6 216 135)" fill="url(#ma-iv)" stroke="#D9D2C4" strokeWidth="1.5" />
            <rect x="86" y="78" width="142" height="136" rx="24" transform="rotate(-5 157 146)" fill="url(#ma-em)" />
            <path d="M156 116 L176 142 L156 168 L136 142 Z" fill="url(#ma-go)" opacity="0.9" />
          </g>
        )}
      </svg>
      {!kind && <Package className="absolute h-10 w-10 text-[#045643]" />}
    </div>
  );
}
