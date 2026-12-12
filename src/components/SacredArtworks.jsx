import React from 'react';
import { motion } from 'framer-motion';

/**
 * Creative animated Lord Ganesha (Ganpati Ji) luxury gold-and-maroon vector artwork
 * with rotating lotus halo, blooming marigold frame, and warm flickering side diyas.
 */
export function GanpatiRoyalArt() {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#431018] via-[#5E1924] to-[#2B0A10] flex items-center justify-center overflow-hidden p-4">
      {/* Rotating sacred chakra halo behind Ganpati */}
      <motion.svg
        viewBox="0 0 260 260"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[82%] h-[82%] text-[#E7C983]/25 pointer-events-none"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="130" cy="130" r="118" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="130" cy="130" r="96" stroke="currentColor" strokeWidth="1" />
        {Array.from({ length: 16 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 22.5} 130 130)`}>
            <path
              d="M130 14 C137 30 137 44 130 56 C123 44 123 30 130 14 Z"
              fill="currentColor"
              fillOpacity="0.22"
              stroke="currentColor"
              strokeWidth="0.8"
            />
          </g>
        ))}
      </motion.svg>

      {/* Warm pulsing divine glow */}
      <motion.div
        animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-52 h-52 rounded-full bg-[radial-gradient(circle,rgba(247,223,156,0.42)_0%,rgba(212,175,55,0.12)_55%,transparent_75%)] blur-md pointer-events-none"
      />

      {/* Lord Ganesha Gold Line & Foil Illustration */}
      <motion.svg
        viewBox="0 0 240 280"
        className="relative z-10 w-[86%] h-[86%] drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
        fill="none"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Artistic golden Lord Ganesha illustration"
      >
        <defs>
          <linearGradient id="ganpatiGold" x1="60" y1="30" x2="180" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="45%" stopColor="#E5BA59" />
            <stop offset="100%" stopColor="#A67A25" />
          </linearGradient>
          <linearGradient id="marigoldRing" x1="30" y1="40" x2="210" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7B733" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Ornate Crown (Mukut) */}
        <path
          d="M95 72 L120 26 L145 72 Z"
          fill="url(#ganpatiGold)"
          stroke="#FFF5CF"
          strokeWidth="1.2"
        />
        <path
          d="M84 78 C98 58 142 58 156 78 L148 90 H92 Z"
          fill="url(#ganpatiGold)"
          stroke="#FFF5CF"
          strokeWidth="1.1"
        />
        <circle cx="120" cy="22" r="4.5" fill="#FFF2B8" />
        <circle cx="120" cy="64" r="4" fill="#8B1E2B" stroke="#FFF2B8" strokeWidth="1" />

        {/* Ears (Kaan) */}
        <path
          d="M88 94 C58 84 44 106 50 132 C56 154 78 154 88 136 Z"
          fill="url(#ganpatiGold)"
          fillOpacity="0.9"
          stroke="#FFF0B8"
          strokeWidth="1.2"
        />
        <path
          d="M152 94 C182 84 196 106 190 132 C184 154 162 154 152 136 Z"
          fill="url(#ganpatiGold)"
          fillOpacity="0.9"
          stroke="#FFF0B8"
          strokeWidth="1.2"
        />

        {/* Head & Tilak */}
        <ellipse cx="120" cy="116" rx="35" ry="32" fill="url(#ganpatiGold)" stroke="#FFF3C4" strokeWidth="1.3" />
        {/* Sacred Tilak on Forehead */}
        <path d="M114 94 C114 102 126 102 126 94" stroke="#7A1622" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="120" cy="100" r="2.6" fill="#C82333" />
        {/* Serene Eyes */}
        <path d="M101 112 Q107 108 113 112" stroke="#431018" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M127 112 Q133 108 139 112" stroke="#431018" strokeWidth="2.2" strokeLinecap="round" />

        {/* Graceful Curved Trunk (Soond) */}
        <path
          d="M115 120 C114 146 116 164 132 169 C142 172 148 164 143 157 C139 152 133 156 134 161"
          stroke="#431018"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M115 120 C114 146 116 164 132 169 C142 172 148 164 143 157 C139 152 133 156 134 161"
          stroke="url(#ganpatiGold)"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Shoulders, Garland & Lotus Seat */}
        <path
          d="M74 206 C76 168 96 154 120 154 C144 154 164 168 166 206 Z"
          fill="url(#ganpatiGold)"
          fillOpacity="0.92"
          stroke="#FFF2B8"
          strokeWidth="1.2"
        />
        {/* Marigold Mala around neck */}
        <path
          d="M90 154 C102 184 138 184 150 154"
          stroke="url(#marigoldRing)"
          strokeWidth="7"
          strokeDasharray="1 6"
          strokeLinecap="round"
        />
        <path
          d="M90 154 C102 184 138 184 150 154"
          stroke="#FCE7F3"
          strokeWidth="2.5"
          strokeDasharray="1 12"
          strokeLinecap="round"
        />

        {/* Lotus Throne */}
        <path
          d="M52 222 C76 206 164 206 188 222 C164 242 76 242 52 222 Z"
          fill="#C88A8E"
          stroke="#F7DF9C"
          strokeWidth="1.3"
        />
        <path d="M74 222 Q120 202 166 222 Q120 236 74 222 Z" fill="#E8B4B8" stroke="#FFF2B8" strokeWidth="1" />
        <rect x="64" y="242" width="112" height="10" rx="5" fill="url(#ganpatiGold)" stroke="#FFF2B8" strokeWidth="1" />
      </motion.svg>
    </div>
  );
}

/**
 * Creative animated Shubh Labh Rajasthani arch & auspicious Kalash doorway artwork.
 */
export function ShubhLabhArt() {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#3A0E16] via-[#591622] to-[#27090F] flex items-center justify-center overflow-hidden p-4">
      <svg viewBox="0 0 240 280" className="w-[92%] h-[92%]" fill="none" aria-label="Shubh Labh sacred doorway illustration">
        <defs>
          <linearGradient id="archGold" x1="30" y1="20" x2="210" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FCE7A2" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8E6720" />
          </linearGradient>
        </defs>

        {/* Ornate Cusped Rajasthani Jharokha Arch */}
        <path
          d="M34 252 V108 C34 74 68 48 120 32 C172 48 206 74 206 108 V252"
          stroke="url(#archGold)"
          strokeWidth="4"
        />
        <path
          d="M46 252 V112 C46 84 74 62 120 48 C166 62 194 84 194 112 V252"
          stroke="#F7DF9C"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />

        {/* Swaying Top Mango Leaf & Marigold Toran */}
        <motion.g
          animate={{ rotate: [-1.2, 1.2, -1.2] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '120px 58px' }}
        >
          <path d="M52 72 Q120 104 188 72" stroke="#D97706" strokeWidth="7" strokeDasharray="2 7" strokeLinecap="round" />
          <path d="M52 72 Q120 104 188 72" stroke="#FEF3C7" strokeWidth="2.5" strokeDasharray="1 14" strokeLinecap="round" />
          {[66, 88, 110, 130, 152, 174].map((x) => (
            <path key={x} d={`M${x} 82 L${x - 4} 96 L${x + 4} 96 Z`} fill="#4D7C45" stroke="#C5A059" strokeWidth="0.6" />
          ))}
        </motion.g>

        {/* Sacred Kalash Centerpiece */}
        <g transform="translate(120, 146)">
          <motion.circle
            r="38"
            fill="#F7DF9C"
            fillOpacity="0.1"
            animate={{ scale: [0.94, 1.08, 0.94] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Mango Leaves */}
          <path d="M-18 -14 C-26 -30 -10 -36 -4 -18" fill="#4D7C45" stroke="#E7C983" strokeWidth="0.9" />
          <path d="M18 -14 C26 -30 10 -36 4 -18" fill="#4D7C45" stroke="#E7C983" strokeWidth="0.9" />
          <path d="M-8 -16 C-8 -36 8 -36 8 -16" fill="#5D9253" stroke="#E7C983" strokeWidth="0.9" />
          {/* Coconut */}
          <ellipse cx="0" cy="-16" rx="11" ry="12" fill="#8A4F28" stroke="#E7C983" strokeWidth="1" />
          {/* Brass Kalash Pot */}
          <path
            d="M-14 -8 H14 L10 2 C22 10 22 30 10 38 H-10 C-22 30 -22 10 -10 2 Z"
            fill="url(#archGold)"
            stroke="#FFF4CC"
            strokeWidth="1.2"
          />
          {/* Swastik on Kalash */}
          <path d="M-5 14 H5 M0 9 V19 M-5 14 V9 M5 14 V19 M0 9 H5 M0 19 H-5" stroke="#5E1924" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Left & Right Shubh / Labh Vertical Gold Plaques */}
        <g transform="translate(46, 128)">
          <rect x="0" y="0" width="38" height="72" rx="19" fill="#2A0B11" stroke="url(#archGold)" strokeWidth="1.6" />
          <text x="19" y="34" textAnchor="middle" fill="#FCE7A2" fontSize="14" fontFamily="Georgia, serif" fontWeight="bold">
            शुभ
          </text>
          <text x="19" y="52" textAnchor="middle" fill="#E7C983" fontSize="7" letterSpacing="1.5">
            SHUBH
          </text>
        </g>

        <g transform="translate(156, 128)">
          <rect x="0" y="0" width="38" height="72" rx="19" fill="#2A0B11" stroke="url(#archGold)" strokeWidth="1.6" />
          <text x="19" y="34" textAnchor="middle" fill="#FCE7A2" fontSize="14" fontFamily="Georgia, serif" fontWeight="bold">
            लाभ
          </text>
          <text x="19" y="52" textAnchor="middle" fill="#E7C983" fontSize="7" letterSpacing="1.5">
            LABH
          </text>
        </g>

        {/* Bottom Glowing Diya Steps */}
        <rect x="44" y="236" width="152" height="14" rx="7" fill="url(#archGold)" fillOpacity="0.25" stroke="#E7C983" strokeWidth="1" />
        {[72, 120, 168].map((cx, i) => (
          <g key={cx} transform={`translate(${cx}, 228)`}>
            <motion.ellipse
              cx="0"
              cy="-9"
              rx="4.5"
              ry="8"
              fill="#FFD166"
              animate={{ scaleY: [1, 1.2, 0.9, 1.15, 1], opacity: [0.85, 1, 0.8, 1, 0.85] }}
              transition={{ duration: 1.7, delay: i * 0.3, repeat: Infinity }}
              style={{ transformOrigin: '0px -2px' }}
            />
            <path d="M-10 0 H10 C8 7 -8 7 -10 0 Z" fill="url(#archGold)" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Creative animated Brass Urli with floating Marigolds, Rose Petals & Flickering Diyas.
 */
export function DiyasUrliArt() {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#2A0B11] via-[#47111B] to-[#21070C] flex items-center justify-center overflow-hidden p-4">
      <svg viewBox="0 0 240 280" className="w-[92%] h-[92%]" fill="none" aria-label="Floating brass diyas and marigold urli illustration">
        <defs>
          <linearGradient id="urliGold" x1="30" y1="120" x2="210" y2="235" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FCE7A2" />
            <stop offset="50%" stopColor="#C9973A" />
            <stop offset="100%" stopColor="#7A5416" />
          </linearGradient>
          <radialGradient id="waterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#80313A" />
            <stop offset="100%" stopColor="#3B0E16" />
          </radialGradient>
        </defs>

        {/* Falling Marigold & Rose Petals above Urli */}
        {[
          { x: 65, delay: 0, color: '#F59E0B' },
          { x: 118, delay: 0.9, color: '#E8A5A9' },
          { x: 168, delay: 1.6, color: '#FBBF24' },
          { x: 92, delay: 2.3, color: '#E8A5A9' },
        ].map((p, idx) => (
          <motion.circle
            key={idx}
            cx={p.x}
            r="3.5"
            fill={p.color}
            initial={{ cy: 36, opacity: 0 }}
            animate={{ cy: [36, 138], opacity: [0, 0.9, 0] }}
            transition={{ duration: 4, delay: p.delay, repeat: Infinity, ease: 'easeIn' }}
          />
        ))}

        {/* Overhead Hanging Brass Temple Bell */}
        <g transform="translate(120, 42)">
          <line x1="0" y1="-42" x2="0" y2="0" stroke="#E7C983" strokeWidth="1.6" />
          <motion.g
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '0px 0px' }}
          >
            <path d="M-16 24 C-14 6 -6 0 0 0 C6 0 14 6 16 24 H-16 Z" fill="url(#urliGold)" stroke="#FFF0B8" strokeWidth="1" />
            <circle cx="0" cy="27" r="3" fill="#FCE7A2" />
          </motion.g>
        </g>

        {/* Hammered Brass Urli Bowl */}
        <path
          d="M28 158 C32 214 70 236 120 236 C170 236 208 214 212 158 Z"
          fill="url(#urliGold)"
          stroke="#FFF2B8"
          strokeWidth="1.4"
        />
        <ellipse cx="120" cy="158" rx="92" ry="26" fill="url(#waterGlow)" stroke="#FCE7A2" strokeWidth="2.5" />

        {/* Rippling Golden Water Rings */}
        <motion.ellipse
          cx="120"
          cy="158"
          rx="66"
          ry="16"
          stroke="#F7DF9C"
          strokeWidth="0.9"
          animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.25, 0.6, 0.25] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '120px 158px' }}
        />

        {/* Floating Marigold Flowers */}
        {[
          { cx: 74, cy: 158, r: 10, c: '#F59E0B' },
          { cx: 166, cy: 160, r: 9, c: '#FBBF24' },
          { cx: 120, cy: 170, r: 10, c: '#E2959B' },
          { cx: 98, cy: 146, r: 7, c: '#FDE68A' },
          { cx: 144, cy: 147, r: 7, c: '#F59E0B' },
        ].map((f, i) => (
          <motion.g
            key={i}
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx={f.cx} cy={f.cy} r={f.r} fill={f.c} stroke="#FFF5CF" strokeWidth="0.9" />
            <circle cx={f.cx} cy={f.cy} r={f.r * 0.42} fill="#7A1622" fillOpacity="0.6" />
          </motion.g>
        ))}

        {/* 3 Floating Lit Brass Diyas inside the Urli */}
        {[
          { x: 86, y: 162, delay: 0 },
          { x: 120, y: 150, delay: 0.4 },
          { x: 154, y: 162, delay: 0.8 },
        ].map((d, idx) => (
          <g key={idx} transform={`translate(${d.x}, ${d.y})`}>
            <motion.circle
              cx="0"
              cy="-14"
              r="14"
              fill="#FFD166"
              fillOpacity="0.22"
              animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.2, 0.45, 0.2] }}
              transition={{ duration: 2.2, delay: d.delay, repeat: Infinity }}
            />
            <motion.path
              d="M0 -24 C4.5 -16 5.5 -10 2 -6 C1 -4.5 -1 -4.5 -2 -6 C-5.5 -10 -4.5 -16 0 -24 Z"
              fill="#FFB703"
              animate={{ scaleY: [1, 1.18, 0.9, 1.1, 1], rotate: [-2, 3, -2] }}
              transition={{ duration: 1.6, delay: d.delay, repeat: Infinity }}
              style={{ transformOrigin: '0px -6px' }}
            />
            <path d="M0 -18 C2 -13 2.5 -9 1 -6.5 H-1 C-2.5 -9 -2 -13 0 -18 Z" fill="#FFFBEB" />
            <path d="M-11 -5 H11 C9 3 -9 3 -11 -5 Z" fill="url(#urliGold)" stroke="#FFF2B8" strokeWidth="0.8" />
          </g>
        ))}

        {/* Urli Base */}
        <path d="M90 234 L82 252 H158 L150 234 Z" fill="url(#urliGold)" stroke="#FFF2B8" strokeWidth="1" />
      </svg>
    </div>
  );
}
