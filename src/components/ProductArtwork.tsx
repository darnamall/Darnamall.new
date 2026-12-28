import { useState } from 'react';
import { Package } from 'lucide-react';
import type { ArtworkId } from '../types/store';

interface ProductArtworkProps {
  artworkId?: ArtworkId;
  imageUrl?: string;
  alt: string;
  className?: string;
}

export function ProductArtwork({ artworkId, imageUrl, alt, className = '' }: ProductArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F6F4EF] via-[#EFECE4] to-[#E6E2D7] ${className}`}
      role="img"
      aria-label={alt}
    >
      {/* Subtle architectural plinth horizon */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#DED9CC]/70 via-[#E8E4DA]/40 to-transparent"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 360 270"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="dm-emerald" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#086E56" />
            <stop offset="55%" stopColor="#045643" />
            <stop offset="100%" stopColor="#023327" />
          </linearGradient>
          <linearGradient id="dm-obsidian" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B4240" />
            <stop offset="50%" stopColor="#202524" />
            <stop offset="100%" stopColor="#121615" />
          </linearGradient>
          <linearGradient id="dm-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F0DC9E" />
            <stop offset="45%" stopColor="#C9A24B" />
            <stop offset="100%" stopColor="#8F6E24" />
          </linearGradient>
          <linearGradient id="dm-steel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C9CECC" />
            <stop offset="38%" stopColor="#F3F5F4" />
            <stop offset="72%" stopColor="#A9B0AD" />
            <stop offset="100%" stopColor="#7C8380" />
          </linearGradient>
          <linearGradient id="dm-ivory" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E1DBD0" />
          </linearGradient>
          <linearGradient id="dm-olive" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C89B63" />
            <stop offset="50%" stopColor="#A57845" />
            <stop offset="100%" stopColor="#79522B" />
          </linearGradient>
          <linearGradient id="dm-amber" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F2CA74" stopOpacity="0.92" />
            <stop offset="60%" stopColor="#C98A2E" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#6D4411" stopOpacity="0.95" />
          </linearGradient>
          <radialGradient id="dm-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1A2622" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#1A2622" stopOpacity="0" />
          </radialGradient>
        </defs>

        {artworkId === 'espresso' && (
          <g>
            <ellipse cx="180" cy="222" rx="95" ry="14" fill="url(#dm-shadow)" />
            {/* Main body */}
            <rect x="112" y="54" width="136" height="162" rx="16" fill="url(#dm-emerald)" />
            <rect x="112" y="54" width="136" height="36" rx="14" fill="url(#dm-steel)" />
            <rect x="112" y="82" width="136" height="8" fill="url(#dm-gold)" />
            {/* Pressure gauge */}
            <circle cx="180" cy="70" r="14" fill="#172320" stroke="url(#dm-gold)" strokeWidth="2.5" />
            <circle cx="180" cy="70" r="9.5" fill="#F8F5EE" />
            <line x1="180" y1="70" x2="186" y2="64" stroke="#C8102E" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="180" cy="70" r="1.8" fill="#172320" />
            {/* Buttons */}
            <circle cx="136" cy="70" r="4" fill="url(#dm-gold)" />
            <circle cx="224" cy="70" r="4" fill="url(#dm-gold)" />
            {/* Group head & portafilter */}
            <rect x="148" y="96" width="64" height="20" rx="4" fill="url(#dm-steel)" />
            <rect x="160" y="114" width="40" height="10" rx="3" fill="url(#dm-obsidian)" />
            <path d="M196 119 L250 132" stroke="url(#dm-olive)" strokeWidth="9" strokeLinecap="round" />
            {/* Steam wand */}
            <path d="M128 106 L124 166" stroke="url(#dm-steel)" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="124" cy="168" r="3" fill="url(#dm-gold)" />
            {/* Drip tray */}
            <rect x="108" y="196" width="144" height="24" rx="5" fill="url(#dm-obsidian)" />
            <rect x="116" y="194" width="128" height="6" rx="2" fill="url(#dm-steel)" />
            {/* Espresso cup */}
            <path d="M158 156 H202 L197 191 C196.4 194 193.5 196 190 196 H170 C166.5 196 163.6 194 163 191 L158 156 Z" fill="url(#dm-ivory)" />
            <path d="M201 163 H207 C212 163 215 167 215 172 C215 177 211 180 206 180 H199" stroke="url(#dm-ivory)" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="180" cy="156" rx="22" ry="4" fill="#5D371F" />
          </g>
        )}

        {artworkId === 'headphones' && (
          <g>
            <ellipse cx="180" cy="224" rx="84" ry="12" fill="url(#dm-shadow)" />
            {/* Headband arch */}
            <path d="M108 148 C108 70, 252 70, 252 148" stroke="url(#dm-obsidian)" strokeWidth="18" strokeLinecap="round" fill="none" />
            <path d="M114 142 C114 78, 246 78, 246 142" stroke="url(#dm-gold)" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
            {/* Metal sliders */}
            <rect x="100" y="138" width="10" height="30" rx="4" fill="url(#dm-steel)" />
            <rect x="250" y="138" width="10" height="30" rx="4" fill="url(#dm-steel)" />
            {/* Left earcup */}
            <rect x="82" y="144" width="44" height="68" rx="22" fill="url(#dm-emerald)" />
            <rect x="116" y="148" width="16" height="60" rx="8" fill="url(#dm-obsidian)" />
            <ellipse cx="97" cy="178" rx="8" ry="18" fill="url(#dm-gold)" opacity="0.32" />
            {/* Right earcup */}
            <rect x="234" y="144" width="44" height="68" rx="22" fill="url(#dm-emerald)" />
            <rect x="228" y="148" width="16" height="60" rx="8" fill="url(#dm-obsidian)" />
            <ellipse cx="263" cy="178" rx="8" ry="18" fill="url(#dm-gold)" opacity="0.32" />
            {/* Accent hinges */}
            <circle cx="104" cy="178" r="10" fill="none" stroke="url(#dm-gold)" strokeWidth="2.5" />
            <circle cx="256" cy="178" r="10" fill="none" stroke="url(#dm-gold)" strokeWidth="2.5" />
          </g>
        )}

        {artworkId === 'airfryer' && (
          <g>
            <ellipse cx="180" cy="226" rx="86" ry="13" fill="url(#dm-shadow)" />
            {/* Body */}
            <path d="M114 82 C114 58, 134 46, 180 46 C226 46, 246 58, 246 82 L242 206 C241 217, 232 222, 220 222 H140 C128 222, 119 217, 118 206 Z" fill="url(#dm-obsidian)" />
            {/* Top gold rim */}
            <ellipse cx="180" cy="70" rx="64" ry="12" fill="none" stroke="url(#dm-gold)" strokeWidth="2.5" />
            {/* Digital touch panel */}
            <rect x="140" y="84" width="80" height="36" rx="10" fill="#0F1413" stroke="#2D3634" strokeWidth="1.5" />
            <text x="180" y="108" textAnchor="middle" fill="#E6CF8E" fontSize="18" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              190°
            </text>
            {/* Basket seam */}
            <path d="M116 138 Q180 148 244 138" stroke="url(#dm-gold)" strokeWidth="2.2" fill="none" />
            {/* Handle */}
            <rect x="166" y="146" width="28" height="62" rx="10" fill="url(#dm-steel)" />
            <rect x="172" y="152" width="16" height="48" rx="6" fill="#232928" />
            {/* Subtle highlight */}
            <path d="M129 90 V198" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {artworkId === 'oud' && (
          <g>
            <ellipse cx="180" cy="226" rx="70" ry="11" fill="url(#dm-shadow)" />
            {/* Glass bottle */}
            <rect x="122" y="96" width="116" height="126" rx="16" fill="url(#dm-amber)" stroke="url(#dm-gold)" strokeWidth="2" />
            <rect x="130" y="104" width="100" height="110" rx="10" fill="#FFFFFF" fillOpacity="0.08" />
            {/* Cap */}
            <rect x="150" y="42" width="60" height="40" rx="6" fill="url(#dm-emerald)" stroke="url(#dm-gold)" strokeWidth="2" />
            <rect x="162" y="82" width="36" height="16" fill="url(#dm-gold)" />
            {/* Label */}
            <rect x="140" y="128" width="80" height="64" rx="4" fill="#FAF8F3" />
            <rect x="144" y="132" width="72" height="56" rx="2" fill="none" stroke="url(#dm-gold)" strokeWidth="1.2" />
            <text x="180" y="156" textAnchor="middle" fill="#045643" fontSize="11" fontWeight="700" fontFamily="Cairo, sans-serif">
              عود قرطاج
            </text>
            <line x1="158" y1="165" x2="202" y2="165" stroke="#C9A24B" strokeWidth="1" />
            <text x="180" y="179" textAnchor="middle" fill="#52615C" fontSize="7.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              100 ML · EDP
            </text>
          </g>
        )}

        {artworkId === 'teaset' && (
          <g>
            <ellipse cx="180" cy="222" rx="126" ry="15" fill="url(#dm-shadow)" />
            {/* Olive wood tray */}
            <path d="M58 194 H302 L292 214 H68 Z" fill="url(#dm-olive)" />
            <ellipse cx="180" cy="194" rx="122" ry="11" fill="#D2A66E" />
            <ellipse cx="180" cy="194" rx="112" ry="8" fill="#B98A52" />
            {/* Ceramic teapot */}
            <path d="M116 142 C116 112, 138 102, 162 102 C186 102, 208 112, 208 142 C208 174, 192 190, 162 190 C132 190, 116 174, 116 142 Z" fill="url(#dm-ivory)" />
            {/* Lid */}
            <ellipse cx="162" cy="104" rx="28" ry="6" fill="url(#dm-emerald)" />
            <circle cx="162" cy="95" r="7" fill="url(#dm-gold)" />
            {/* Handle */}
            <path d="M118 128 C92 126, 90 166, 120 168" stroke="url(#dm-emerald)" strokeWidth="8" strokeLinecap="round" fill="none" />
            {/* Spout */}
            <path d="M204 148 Q228 142 232 118" stroke="url(#dm-ivory)" strokeWidth="11" strokeLinecap="round" fill="none" />
            {/* Tea cups */}
            <rect x="234" y="156" width="32" height="32" rx="6" fill="url(#dm-emerald)" />
            <rect x="234" y="156" width="32" height="5" rx="2" fill="url(#dm-gold)" />
            <rect x="272" y="162" width="26" height="26" rx="5" fill="url(#dm-ivory)" />
            <rect x="272" y="162" width="26" height="4" rx="2" fill="url(#dm-gold)" />
          </g>
        )}

        {artworkId === 'smartwatch' && (
          <g>
            <ellipse cx="180" cy="230" rx="60" ry="10" fill="url(#dm-shadow)" />
            {/* Straps */}
            <rect x="150" y="34" width="60" height="72" rx="14" fill="url(#dm-emerald)" />
            <rect x="150" y="168" width="60" height="62" rx="14" fill="url(#dm-emerald)" />
            <circle cx="180" cy="204" r="3" fill="#02291F" />
            <circle cx="180" cy="218" r="3" fill="#02291F" />
            {/* Metal case */}
            <circle cx="180" cy="136" r="56" fill="url(#dm-gold)" />
            <circle cx="180" cy="136" r="50" fill="url(#dm-obsidian)" />
            {/* Crown */}
            <rect x="235" y="126" width="9" height="20" rx="3" fill="url(#dm-gold)" />
            {/* AMOLED face */}
            <text x="180" y="132" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              10:42
            </text>
            <line x1="156" y1="142" x2="204" y2="142" stroke="#C9A24B" strokeWidth="1.5" opacity="0.7" />
            <text x="180" y="159" textAnchor="middle" fill="#E6CF8E" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              74 BPM · 8,420
            </text>
          </g>
        )}

        {artworkId === 'lamp' && (
          <g>
            <ellipse cx="180" cy="226" rx="70" ry="11" fill="url(#dm-shadow)" />
            {/* Ambient glow */}
            <ellipse cx="180" cy="136" rx="74" ry="38" fill="#F6D88C" opacity="0.28" />
            {/* Base */}
            <ellipse cx="180" cy="216" rx="44" ry="10" fill="url(#dm-gold)" />
            <rect x="172" y="106" width="16" height="108" fill="url(#dm-gold)" />
            {/* Dome shade */}
            <path d="M108 116 C108 62, 138 48, 180 48 C222 48, 252 62, 252 116 Z" fill="url(#dm-emerald)" />
            <ellipse cx="180" cy="116" rx="72" ry="10" fill="#F4DB9B" />
            <path d="M126 96 C132 70, 148 58, 166 56" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="4" strokeLinecap="round" fill="none" />
          </g>
        )}

        {artworkId === 'bag' && (
          <g>
            <ellipse cx="180" cy="226" rx="84" ry="12" fill="url(#dm-shadow)" />
            {/* Strap arch */}
            <path d="M116 112 C116 32, 244 32, 244 112" stroke="url(#dm-emerald)" strokeWidth="10" fill="none" />
            <rect x="108" y="108" width="14" height="14" rx="4" fill="url(#dm-gold)" />
            <rect x="238" y="108" width="14" height="14" rx="4" fill="url(#dm-gold)" />
            {/* Bag body */}
            <rect x="96" y="114" width="168" height="104" rx="18" fill="url(#dm-emerald)" />
            {/* Flap */}
            <path d="M96 130 C96 118, 106 112, 118 112 H242 C254 112, 264 118, 264 130 L248 164 C244 172, 236 176, 226 176 H134 C124 176, 116 172, 112 164 Z" fill="#066B53" stroke="url(#dm-gold)" strokeWidth="1.5" />
            {/* Gold clasp */}
            <rect x="166" y="160" width="28" height="24" rx="6" fill="url(#dm-gold)" />
            <circle cx="180" cy="172" r="4" fill="#02382B" />
          </g>
        )}

        {artworkId === 'vacuum' && (
          <g>
            <ellipse cx="180" cy="228" rx="86" ry="11" fill="url(#dm-shadow)" />
            {/* Floor head */}
            <rect x="118" y="204" width="112" height="20" rx="8" fill="url(#dm-obsidian)" />
            <rect x="128" y="210" width="92" height="4" rx="2" fill="url(#dm-gold)" />
            {/* Wand */}
            <path d="M188 206 L158 76" stroke="url(#dm-emerald)" strokeWidth="11" strokeLinecap="round" />
            {/* Main motor housing */}
            <rect x="124" y="42" width="84" height="46" rx="14" transform="rotate(-12 166 65)" fill="url(#dm-obsidian)" />
            <rect x="150" y="54" width="44" height="28" rx="8" transform="rotate(-12 172 68)" fill="url(#dm-steel)" fillOpacity="0.85" />
            <circle cx="144" cy="58" r="7" fill="url(#dm-gold)" />
            {/* Ergonomic handle */}
            <path d="M196 44 C216 40, 222 66, 206 80" stroke="url(#dm-emerald)" strokeWidth="9" strokeLinecap="round" fill="none" />
          </g>
        )}

        {artworkId === 'speaker' && (
          <g>
            <ellipse cx="180" cy="218" rx="92" ry="13" fill="url(#dm-shadow)" />
            {/* Carrying strap */}
            <path d="M132 102 C132 68, 228 68, 228 102" stroke="url(#dm-olive)" strokeWidth="8" fill="none" />
            {/* Cylinder body */}
            <rect x="92" y="96" width="176" height="114" rx="34" fill="url(#dm-emerald)" />
            {/* Acoustic fabric dots */}
            <rect x="108" y="112" width="144" height="82" rx="24" fill="#033F31" opacity="0.55" />
            <circle cx="146" cy="153" r="24" fill="none" stroke="url(#dm-gold)" strokeWidth="2.5" opacity="0.7" />
            <circle cx="214" cy="153" r="24" fill="none" stroke="url(#dm-gold)" strokeWidth="2.5" opacity="0.7" />
            <circle cx="146" cy="153" r="7" fill="url(#dm-gold)" />
            <circle cx="214" cy="153" r="7" fill="url(#dm-gold)" />
            {/* Top control bar */}
            <rect x="150" y="94" width="60" height="8" rx="4" fill="url(#dm-gold)" />
          </g>
        )}

        {artworkId === 'skincare' && (
          <g>
            <ellipse cx="180" cy="224" rx="88" ry="12" fill="url(#dm-shadow)" />
            {/* Tall amber serum bottle */}
            <rect x="114" y="102" width="66" height="114" rx="14" fill="url(#dm-amber)" />
            <rect x="122" y="132" width="50" height="58" rx="4" fill="#FAF8F3" />
            <line x1="132" y1="152" x2="162" y2="152" stroke="#045643" strokeWidth="3" strokeLinecap="round" />
            <line x1="136" y1="163" x2="158" y2="163" stroke="#C9A24B" strokeWidth="2" strokeLinecap="round" />
            <rect x="133" y="76" width="28" height="26" rx="4" fill="url(#dm-obsidian)" />
            <rect x="141" y="48" width="12" height="30" rx="6" fill="#232928" />
            {/* Emerald elixir bottle */}
            <rect x="192" y="122" width="60" height="94" rx="14" fill="url(#dm-emerald)" />
            <rect x="200" y="148" width="44" height="44" rx="4" fill="#FAF8F3" />
            <circle cx="222" cy="166" r="6" fill="#C9A24B" />
            <line x1="210" y1="180" x2="234" y2="180" stroke="#045643" strokeWidth="2" strokeLinecap="round" />
            <rect x="207" y="98" width="30" height="24" rx="4" fill="url(#dm-gold)" />
          </g>
        )}

        {artworkId === 'cushions' && (
          <g>
            <ellipse cx="180" cy="222" rx="108" ry="13" fill="url(#dm-shadow)" />
            {/* Back linen cushion */}
            <rect x="148" y="64" width="136" height="142" rx="22" transform="rotate(6 216 135)" fill="url(#dm-ivory)" stroke="#D9D2C4" strokeWidth="1.5" />
            <path d="M180 96 L248 103 L242 174 L174 168 Z" fill="none" stroke="url(#dm-gold)" strokeWidth="2" />
            {/* Front emerald cushion */}
            <rect x="86" y="78" width="142" height="136" rx="24" transform="rotate(-5 157 146)" fill="url(#dm-emerald)" />
            <path d="M116 108 L194 102 L200 174 L122 180 Z" fill="none" stroke="url(#dm-gold)" strokeWidth="2" />
            <path d="M156 116 L176 142 L156 168 L136 142 Z" fill="url(#dm-gold)" opacity="0.88" />
          </g>
        )}

        {!artworkId && (
          <g>
            <ellipse cx="180" cy="212" rx="64" ry="11" fill="url(#dm-shadow)" />
            <rect x="132" y="90" width="96" height="106" rx="18" fill="url(#dm-emerald)" />
            <rect x="132" y="90" width="96" height="24" rx="12" fill="url(#dm-gold)" />
          </g>
        )}
      </svg>

      {!artworkId && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-[#E6CF8E]">
          <Package className="h-10 w-10" />
        </div>
      )}
    </div>
  );
}
