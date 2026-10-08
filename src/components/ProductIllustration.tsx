import React from 'react';

interface ProductIllustrationProps {
  type: 'bread' | 'tortilla' | 'pie' | 'blends' | 'crouton' | 'pizza' | 'sweet' | 'facility' | 'lab';
  className?: string;
  accent?: string;
}

export const ProductIllustration: React.FC<ProductIllustrationProps> = ({
  type,
  className = 'w-full h-full',
  accent = '#C9F36A'
}) => {
  switch (type) {
    case 'bread':
      return (
        <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="breadGrad" x1="50" y1="50" x2="350" y2="250" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D99B52" />
              <stop offset="0.4" stopColor="#B36F28" />
              <stop offset="1" stopColor="#8A4A10" />
            </linearGradient>
            <linearGradient id="crumbGrad" x1="100" y1="120" x2="260" y2="240" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFF2D6" />
              <stop offset="1" stopColor="#F5DFB3" />
            </linearGradient>
            <linearGradient id="bunGrad" x1="220" y1="90" x2="360" y2="230" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E2A65D" />
              <stop offset="1" stopColor="#9C5919" />
            </linearGradient>
          </defs>
          {/* Accent geometric backdrop */}
          <rect x="25" y="40" width="120" height="120" rx="8" fill={accent} fillOpacity="0.4" />
          <circle cx="320" cy="180" r="70" fill="#EDF3FF" />
          
          {/* Main Sliced Loaf Body */}
          <path d="M70 120 C70 80, 110 70, 170 70 C230 70, 260 85, 260 120 L260 210 C260 230, 240 240, 220 240 L100 240 C80 240, 70 230, 70 210 Z" fill="url(#breadGrad)" stroke="#743C08" strokeWidth="3" />
          
          {/* Artisan top score slashes */}
          <path d="M110 88 C125 98, 140 102, 155 92" stroke="#FFF2D6" strokeWidth="4" strokeLinecap="round" />
          <path d="M175 90 C190 100, 205 104, 220 94" stroke="#FFF2D6" strokeWidth="4" strokeLinecap="round" />
          
          {/* Cut Loaf Face revealing crumb */}
          <path d="M72 135 C72 100, 95 90, 135 90 C175 90, 195 102, 195 135 L195 215 C195 230, 180 236, 165 236 L100 236 C85 236, 72 228, 72 215 Z" fill="url(#crumbGrad)" stroke="#A06323" strokeWidth="3" />
          
          {/* Natural gluten-free crumb texture aeration */}
          <circle cx="105" cy="130" r="3.5" fill="#DFC292" />
          <circle cx="125" cy="120" r="5" fill="#DFC292" />
          <circle cx="150" cy="135" r="4" fill="#DFC292" />
          <circle cx="115" cy="165" r="4.5" fill="#DFC292" />
          <circle cx="140" cy="170" r="6" fill="#DFC292" />
          <circle cx="165" cy="160" r="3" fill="#DFC292" />
          <circle cx="110" cy="195" r="4" fill="#DFC292" />
          <circle cx="135" cy="205" r="5" fill="#DFC292" />
          <circle cx="160" cy="190" r="3.5" fill="#DFC292" />

          {/* Golden Brioche Burger Bun alongside */}
          <ellipse cx="295" cy="175" rx="55" ry="38" fill="url(#bunGrad)" stroke="#6C3907" strokeWidth="3" />
          <ellipse cx="295" cy="195" rx="52" ry="14" fill="#E8B270" stroke="#6C3907" strokeWidth="2" />
          
          {/* Toasted sesame seeds */}
          <ellipse cx="270" cy="160" rx="3.5" ry="1.5" transform="rotate(-15 270 160)" fill="#FFFBEB" stroke="#B47B36" strokeWidth="1" />
          <ellipse cx="290" cy="150" rx="3.5" ry="1.5" transform="rotate(10 290 150)" fill="#FFFBEB" stroke="#B47B36" strokeWidth="1" />
          <ellipse cx="310" cy="158" rx="3.5" ry="1.5" transform="rotate(-30 310 158)" fill="#FFFBEB" stroke="#B47B36" strokeWidth="1" />
          <ellipse cx="280" cy="172" rx="3.5" ry="1.5" transform="rotate(25 280 172)" fill="#FFFBEB" stroke="#B47B36" strokeWidth="1" />
          <ellipse cx="320" cy="174" rx="3.5" ry="1.5" transform="rotate(5 320 174)" fill="#FFFBEB" stroke="#B47B36" strokeWidth="1" />
          
          {/* Subtle lab technical measurement ticks */}
          <line x1="72" y1="255" x2="195" y2="255" stroke="#2457E7" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="133" y="270" fill="#2457E7" fontSize="10" fontFamily="monospace" textAnchor="middle">115mm LOAF SLICE</text>
        </svg>
      );

    case 'tortilla':
      return (
        <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="tortillaGrad1" x1="120" y1="80" x2="300" y2="240" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFF9E6" />
              <stop offset="1" stopColor="#E9D5A6" />
            </linearGradient>
            <linearGradient id="tortillaGrad2" x1="80" y1="60" x2="260" y2="220" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F7EED2" />
              <stop offset="1" stopColor="#DBC08C" />
            </linearGradient>
          </defs>
          <rect x="230" y="45" width="130" height="130" fill={accent} fillOpacity="0.35" />
          <circle cx="160" cy="150" r="100" fill="#EDF3FF" />

          {/* Stacked Tortilla Base */}
          <ellipse cx="200" cy="180" rx="120" ry="60" fill="url(#tortillaGrad2)" stroke="#B08D50" strokeWidth="2.5" />
          {/* Toast blisters on lower layer */}
          <ellipse cx="140" cy="165" rx="8" ry="4" fill="#99692A" opacity="0.6" />
          <ellipse cx="240" cy="190" rx="12" ry="5" fill="#99692A" opacity="0.6" />

          {/* Rolled Soft Wrap on top */}
          <g transform="rotate(-15 190 140)">
            <ellipse cx="190" cy="140" rx="115" ry="55" fill="url(#tortillaGrad1)" stroke="#A07936" strokeWidth="2.5" />
            {/* Authentic comal griddle grill/toast marks */}
            <ellipse cx="130" cy="120" rx="9" ry="5" fill="#8C5819" opacity="0.65" />
            <ellipse cx="170" cy="110" rx="14" ry="7" fill="#8C5819" opacity="0.7" />
            <ellipse cx="230" cy="130" rx="11" ry="5" fill="#8C5819" opacity="0.6" />
            <ellipse cx="160" cy="150" rx="15" ry="6" fill="#8C5819" opacity="0.65" />
            <ellipse cx="210" cy="158" rx="8" ry="4" fill="#8C5819" opacity="0.6" />
            <ellipse cx="140" cy="170" rx="10" ry="5" fill="#8C5819" opacity="0.55" />
            <ellipse cx="250" cy="150" rx="12" ry="6" fill="#8C5819" opacity="0.6" />
          </g>
          
          {/* Pliable bend test line */}
          <path d="M90 220 Q 200 250 310 220" stroke="#2457E7" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="200" y="270" fill="#2457E7" fontSize="10" fontFamily="monospace" textAnchor="middle">10" & 12" TEAR-RESISTANT WRAP</text>
        </svg>
      );

    case 'pie':
      return (
        <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="crustGrad" x1="120" y1="90" x2="280" y2="220" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F9DF9C" />
              <stop offset="0.6" stopColor="#DEAB54" />
              <stop offset="1" stopColor="#B37823" />
            </linearGradient>
            <linearGradient id="tinGrad" x1="100" y1="150" x2="300" y2="240" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E2E8F0" />
              <stop offset="1" stopColor="#94A3B8" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="150" r="105" fill="#EDF3FF" />
          <rect x="50" y="60" width="100" height="90" fill={accent} fillOpacity="0.4" />

          {/* Aluminum Foil Pie Tin rim */}
          <ellipse cx="200" cy="180" rx="130" ry="55" fill="url(#tinGrad)" stroke="#64748B" strokeWidth="2" />
          <path d="M70 180 L80 205 C80 225, 130 240, 200 240 C270 240, 320 225, 320 205 L330 180 Z" fill="url(#tinGrad)" stroke="#64748B" strokeWidth="2" />

          {/* Golden Fluted Pie Crust */}
          <ellipse cx="200" cy="170" rx="122" ry="50" fill="url(#crustGrad)" stroke="#8C5819" strokeWidth="2.5" />
          
          {/* Fluted Edge Crimps */}
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * (360 / 24) * Math.PI) / 180;
            const x = 200 + 118 * Math.cos(angle);
            const y = 170 + 46 * Math.sin(angle);
            return (
              <circle key={i} cx={x} cy={y} r="6" fill="#C98F34" stroke="#7A470E" strokeWidth="1.5" />
            );
          })}

          {/* Blind baked center base */}
          <ellipse cx="200" cy="172" rx="90" ry="34" fill="#FCE9BD" stroke="#B8822B" strokeWidth="1.5" />
          <path d="M160 170 Q 200 178 240 170" stroke="#A86E1B" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="200" y="275" fill="#2457E7" fontSize="10" fontFamily="monospace" textAnchor="middle">9" DEEP-DISH PAR-BAKED SHELL</text>
        </svg>
      );

    case 'pizza':
      return (
        <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pizzaCrust" x1="120" y1="80" x2="300" y2="240" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F7D896" />
              <stop offset="0.6" stopColor="#D99B41" />
              <stop offset="1" stopColor="#9C5A14" />
            </linearGradient>
            <linearGradient id="sauceGrad" x1="150" y1="110" x2="270" y2="200" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DC2626" />
              <stop offset="1" stopColor="#991B1B" />
            </linearGradient>
          </defs>
          <rect x="250" y="40" width="110" height="110" rx="12" fill={accent} fillOpacity="0.4" />
          <circle cx="160" cy="140" r="95" fill="#EDF3FF" />

          {/* Pizza Crust Edge / Cornicione */}
          <ellipse cx="200" cy="155" rx="135" ry="70" fill="url(#pizzaCrust)" stroke="#743C08" strokeWidth="3" />
          
          {/* Charred wood-fired blister spots */}
          <circle cx="105" cy="130" r="6" fill="#3D1D04" />
          <circle cx="140" cy="105" r="7.5" fill="#3D1D04" />
          <circle cx="210" cy="92" r="6" fill="#3D1D04" />
          <circle cx="285" cy="115" r="7" fill="#3D1D04" />
          <circle cx="310" cy="148" r="8" fill="#3D1D04" />
          <circle cx="275" cy="195" r="6" fill="#3D1D04" />
          <circle cx="180" cy="215" r="7" fill="#3D1D04" />
          <circle cx="120" cy="190" r="5" fill="#3D1D04" />

          {/* Center base with light herbaceous seasoning */}
          <ellipse cx="200" cy="155" rx="105" ry="50" fill="#FCE8B8" stroke="#BF8226" strokeWidth="1.5" />
          
          {/* Herb specks & olive oil sheen */}
          <circle cx="170" cy="140" r="2.5" fill="#15803D" />
          <circle cx="225" cy="135" r="2" fill="#15803D" />
          <circle cx="195" cy="165" r="3" fill="#15803D" />
          <circle cx="240" cy="170" r="2" fill="#15803D" />
          <circle cx="155" cy="172" r="2.5" fill="#15803D" />
          <circle cx="180" cy="130" r="2" fill="#15803D" />

          <text x="200" y="265" fill="#2457E7" fontSize="10" fontFamily="monospace" textAnchor="middle">12" ARTISAN PAR-BAKED BASE</text>
        </svg>
      );

    case 'crouton':
      return (
        <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cubeGrad1" x1="120" y1="100" x2="220" y2="200" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F6DB96" />
              <stop offset="1" stopColor="#B57620" />
            </linearGradient>
            <linearGradient id="cubeGrad2" x1="200" y1="80" x2="300" y2="180" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E6B863" />
              <stop offset="1" stopColor="#8C4E0A" />
            </linearGradient>
          </defs>
          <rect x="40" y="60" width="110" height="110" rx="4" fill={accent} fillOpacity="0.4" />
          <circle cx="270" cy="160" r="85" fill="#EDF3FF" />

          {/* Front Golden Crouton Cube (isometric) */}
          <g transform="translate(60, 20)">
            {/* Top face */}
            <polygon points="120,60 180,90 120,120 60,90" fill="#F8E3B0" stroke="#7A450A" strokeWidth="2" />
            {/* Left face */}
            <polygon points="60,90 120,120 120,180 60,150" fill="#D49941" stroke="#7A450A" strokeWidth="2" />
            {/* Right face */}
            <polygon points="120,120 180,90 180,150 120,180" fill="#AC6D19" stroke="#7A450A" strokeWidth="2" />
            {/* Parsley flakes */}
            <circle cx="115" cy="85" r="2" fill="#15803D" />
            <circle cx="140" cy="100" r="2.5" fill="#15803D" />
            <circle cx="95" cy="140" r="2" fill="#15803D" />
            <circle cx="145" cy="145" r="2" fill="#15803D" />
          </g>

          {/* Secondary Crouton Cube */}
          <g transform="translate(160, 70) scale(0.85)">
            <polygon points="120,60 180,90 120,120 60,90" fill="#F8E3B0" stroke="#7A450A" strokeWidth="2" />
            <polygon points="60,90 120,120 120,180 60,150" fill="#D49941" stroke="#7A450A" strokeWidth="2" />
            <polygon points="120,120 180,90 180,150 120,180" fill="#AC6D19" stroke="#7A450A" strokeWidth="2" />
            <circle cx="110" cy="90" r="2" fill="#15803D" />
          </g>

          {/* Breadcrumb granular scatter */}
          <circle cx="100" cy="220" r="3" fill="#D49941" />
          <circle cx="120" cy="235" r="2" fill="#B57620" />
          <circle cx="210" cy="230" r="3.5" fill="#D49941" />
          <circle cx="230" cy="245" r="2.5" fill="#B57620" />
          <circle cx="250" cy="225" r="4" fill="#E6B863" />
          <circle cx="280" cy="240" r="2.5" fill="#AC6D19" />

          <text x="200" y="275" fill="#2457E7" fontSize="10" fontFamily="monospace" textAnchor="middle">SEASONED & PANKO SPECIFICATIONS</text>
        </svg>
      );

    case 'blends':
      return (
        <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="sackGrad" x1="120" y1="80" x2="280" y2="240" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F8FAFC" />
              <stop offset="1" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>
          <rect x="230" y="50" width="120" height="120" rx="8" fill={accent} fillOpacity="0.4" />
          <circle cx="150" cy="160" r="90" fill="#EDF3FF" />

          {/* Precision Blending Hopper / Package Sack */}
          <path d="M120 80 L280 80 L260 230 C260 240, 240 245, 200 245 C160 245, 140 240, 140 230 Z" fill="url(#sackGrad)" stroke="#14223B" strokeWidth="2.5" />
          
          {/* Top Sealed Rolled Crease */}
          <rect x="110" y="70" width="180" height="16" rx="4" fill="#2457E7" stroke="#14223B" strokeWidth="2" />
          
          {/* Label Blueprint */}
          <rect x="145" y="110" width="110" height="75" rx="3" fill="#FFFFFF" stroke="#2457E7" strokeWidth="1.5" />
          <rect x="155" y="122" width="50" height="6" fill="#14223B" />
          <rect x="155" y="134" width="90" height="3" fill="#94A3B8" />
          <rect x="155" y="142" width="75" height="3" fill="#94A3B8" />
          <rect x="155" y="150" width="85" height="3" fill="#94A3B8" />
          
          {/* Barcode representation */}
          <line x1="155" y1="165" x2="155" y2="175" stroke="#14223B" strokeWidth="2" />
          <line x1="160" y1="165" x2="160" y2="175" stroke="#14223B" strokeWidth="1" />
          <line x1="165" y1="165" x2="165" y2="175" stroke="#14223B" strokeWidth="3" />
          <line x1="172" y1="165" x2="172" y2="175" stroke="#14223B" strokeWidth="1.5" />
          <line x1="178" y1="165" x2="178" y2="175" stroke="#14223B" strokeWidth="2.5" />
          
          {/* Particle cloud / flour sifting icon */}
          <circle cx="200" cy="205" r="3" fill="#2457E7" />
          <circle cx="185" cy="212" r="2" fill="#2457E7" />
          <circle cx="215" cy="214" r="2" fill="#2457E7" />

          <text x="200" y="275" fill="#2457E7" fontSize="10" fontFamily="monospace" textAnchor="middle">HOMOGENEOUS STARCH & GRAIN BLENDING</text>
        </svg>
      );

    case 'sweet':
      return (
        <svg viewBox="0 0 400 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="chocGrad" x1="80" y1="90" x2="220" y2="230" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6B3A1C" />
              <stop offset="1" stopColor="#381D0B" />
            </linearGradient>
            <linearGradient id="cookieGrad" x1="200" y1="110" x2="330" y2="240" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E8BF74" />
              <stop offset="1" stopColor="#B37E28" />
            </linearGradient>
          </defs>
          <circle cx="170" cy="150" r="95" fill="#EDF3FF" />
          <rect x="240" y="50" width="110" height="110" rx="8" fill={accent} fillOpacity="0.4" />

          {/* Fudgy Gourmet Brownie Square (isometric) */}
          <g transform="translate(60, 40)">
            <polygon points="90,70 150,95 100,125 40,100" fill="#542B10" stroke="#2B1405" strokeWidth="2" />
            <polygon points="40,100 100,125 100,165 40,140" fill="#3D1E0B" stroke="#2B1405" strokeWidth="2" />
            <polygon points="100,125 150,95 150,135 100,165" fill="#2E1608" stroke="#2B1405" strokeWidth="2" />
            {/* Crackled glossy top crust */}
            <path d="M60 95 Q 90 90 120 100" stroke="#7A421A" strokeWidth="1.5" />
            <path d="M75 105 Q 100 110 130 92" stroke="#7A421A" strokeWidth="1.5" />
          </g>

          {/* Golden Chocolate Chip Cookie */}
          <ellipse cx="265" cy="180" rx="65" ry="48" fill="url(#cookieGrad)" stroke="#7A4A0A" strokeWidth="2.5" />
          {/* Chocolate chips */}
          <polygon points="240,160 250,155 245,170" fill="#2E1608" />
          <polygon points="275,155 285,162 278,172" fill="#2E1608" />
          <polygon points="255,185 265,180 262,195" fill="#2E1608" />
          <polygon points="288,185 298,190 292,200" fill="#2E1608" />
          <polygon points="225,180 235,185 228,195" fill="#2E1608" />

          <text x="200" y="275" fill="#2457E7" fontSize="10" fontFamily="monospace" textAnchor="middle">GLUTEN-FREE SWEET BAKERY & TREATS</text>
        </svg>
      );

    case 'facility':
      return (
        <svg viewBox="0 0 600 380" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="facWall" x1="0" y1="0" x2="600" y2="380" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F8FAFC" />
              <stop offset="1" stopColor="#E2E8F0" />
            </linearGradient>
            <linearGradient id="steelMixer" x1="100" y1="100" x2="300" y2="300" gradientUnits="userSpaceOnUse">
              <stop stopColor="#CBD5E1" />
              <stop offset="0.5" stopColor="#94A3B8" />
              <stop offset="1" stopColor="#475569" />
            </linearGradient>
          </defs>
          {/* Floor & Architectural perspective lines */}
          <rect width="600" height="380" fill="url(#facWall)" />
          <line x1="0" y1="260" x2="600" y2="260" stroke="#CBD5E1" strokeWidth="3" />
          
          {/* High-ceiling clean room grid */}
          <line x1="80" y1="0" x2="80" y2="260" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="220" y1="0" x2="220" y2="260" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="380" y1="0" x2="380" y2="260" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="520" y1="0" x2="520" y2="260" stroke="#E2E8F0" strokeWidth="1.5" />

          {/* Stainless steel industrial commercial mixer */}
          <rect x="70" y="120" width="130" height="150" rx="8" fill="url(#steelMixer)" stroke="#334155" strokeWidth="2.5" />
          <rect x="90" y="80" width="90" height="40" rx="4" fill="#64748B" stroke="#334155" strokeWidth="2" />
          <circle cx="135" cy="100" r="12" fill="#2457E7" />
          <rect x="85" y="140" width="100" height="110" rx="4" fill="#F1F5F9" stroke="#475569" strokeWidth="2" />
          <path d="M135 155 L135 220" stroke="#2457E7" strokeWidth="4" strokeLinecap="round" />
          <path d="M115 200 C115 225, 155 225, 155 200" stroke="#2457E7" strokeWidth="4" strokeLinecap="round" />

          {/* Segregated Conveyor Belt Line with par-baked crusts */}
          <rect x="230" y="190" width="330" height="25" rx="3" fill="#14223B" />
          <rect x="230" y="215" width="330" height="12" fill="#334155" />
          <line x1="260" y1="227" x2="260" y2="280" stroke="#475569" strokeWidth="4" />
          <line x1="390" y1="227" x2="390" y2="280" stroke="#475569" strokeWidth="4" />
          <line x1="520" y1="227" x2="520" y2="280" stroke="#475569" strokeWidth="4" />

          {/* Golden bakery products moving on conveyor */}
          <ellipse cx="270" cy="185" rx="26" ry="12" fill="#E8B270" stroke="#8C4E0A" strokeWidth="2" />
          <ellipse cx="350" cy="185" rx="26" ry="12" fill="#E8B270" stroke="#8C4E0A" strokeWidth="2" />
          <ellipse cx="430" cy="185" rx="26" ry="12" fill="#E8B270" stroke="#8C4E0A" strokeWidth="2" />
          <ellipse cx="510" cy="185" rx="26" ry="12" fill="#E8B270" stroke="#8C4E0A" strokeWidth="2" />

          {/* Stainless Metal Detector Tunnel / Quality Inspection Portal */}
          <rect x="385" y="150" width="55" height="65" rx="4" fill="#E2E8F0" stroke="#2457E7" strokeWidth="2" />
          <circle cx="412" cy="165" r="4" fill="#C9F36A" />
          
          {/* Facility Specification Labels */}
          <g transform="translate(40, 310)">
            <rect x="0" y="0" width="220" height="46" rx="4" fill="#FFFFFF" stroke="#2457E7" strokeWidth="1.5" />
            <text x="14" y="20" fill="#14223B" fontSize="12" fontWeight="bold" fontFamily="sans-serif">LINE 01 · BREAD & BUNS</text>
            <text x="14" y="36" fill="#2457E7" fontSize="10" fontFamily="monospace">HEPA AIR FILTERED · ZERO GLUTEN</text>
          </g>
          <g transform="translate(300, 310)">
            <rect x="0" y="0" width="260" height="46" rx="4" fill="#FFFFFF" stroke="#14223B" strokeWidth="1.5" />
            <text x="14" y="20" fill="#14223B" fontSize="12" fontWeight="bold" fontFamily="sans-serif">SEGREGATED PACKAGING SUITE</text>
            <text x="14" y="36" fill="#64748B" fontSize="10" fontFamily="monospace">INLINE DUAL-FREQUENCY METAL DETECTION</text>
          </g>
        </svg>
      );

    case 'lab':
      return (
        <svg viewBox="0 0 500 340" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="liquidGrad" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2457E7" stopOpacity="0.8" />
              <stop offset="1" stopColor="#C9F36A" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <rect width="500" height="340" fill="#FFFFFF" />
          <line x1="40" y1="270" x2="460" y2="270" stroke="#14223B" strokeWidth="2" />

          {/* Test Kitchen / Lab Erlenmeyer Flask */}
          <path d="M120 120 L140 120 L140 160 L100 240 C95 250, 102 260, 115 260 L185 260 C198 260, 205 250, 200 240 L160 160 L160 120 L180 120" stroke="#2457E7" strokeWidth="3" fill="#F8FAFC" />
          {/* Liquid formulation */}
          <path d="M106 230 L194 230 C198 245, 192 258, 185 258 L115 258 C108 258, 102 245, 106 230 Z" fill="url(#liquidGrad)" />
          {/* Measurement graduation lines */}
          <line x1="125" y1="210" x2="140" y2="210" stroke="#2457E7" strokeWidth="1.5" />
          <line x1="130" y1="190" x2="140" y2="190" stroke="#2457E7" strokeWidth="1.5" />
          <line x1="135" y1="170" x2="140" y2="170" stroke="#2457E7" strokeWidth="1.5" />

          {/* Digital Analytical Scale with dough sample */}
          <rect x="240" y="210" width="180" height="50" rx="6" fill="#F1F5F9" stroke="#334155" strokeWidth="2" />
          <rect x="260" y="190" width="140" height="20" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
          {/* Dough ball sample */}
          <ellipse cx="330" cy="175" rx="38" ry="22" fill="#E9C378" stroke="#8C4E0A" strokeWidth="2" />
          {/* Digital readout */}
          <rect x="270" y="222" width="120" height="25" rx="3" fill="#14223B" />
          <text x="330" y="239" fill="#C9F36A" fontSize="13" fontFamily="monospace" textAnchor="middle" fontWeight="bold">500.00 g · TARE</text>

          {/* Hydration & Gelatinization Rheology graph */}
          <g transform="translate(260, 60)">
            <rect x="0" y="0" width="170" height="90" rx="4" fill="#EDF3FF" stroke="#2457E7" strokeWidth="1.5" />
            <path d="M20 70 Q 60 65, 90 35 T 150 20" stroke="#2457E7" strokeWidth="2.5" fill="none" />
            <text x="20" y="22" fill="#2457E7" fontSize="9" fontFamily="monospace" fontWeight="bold">VISCOSITY CURVE</text>
          </g>

          <text x="250" y="310" fill="#2457E7" fontSize="11" fontFamily="monospace" textAnchor="middle">FORMULATION LAB · STARCH GELATINIZATION & CRUMB RHEOLOGY</text>
        </svg>
      );

    default:
      return null;
  }
};
