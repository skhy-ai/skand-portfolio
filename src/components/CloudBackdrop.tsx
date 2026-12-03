/**
 * Turquoise-tinted "Skhy" sky and layered drifting clouds rendered behind the page.
 * Cards remain predominantly orange in contrast against this airy turquoise sky backdrop.
 */
export function CloudBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #ccfbf1 0%, #e0f7fa 28%, #f0fdfa 58%, #ffffff 100%)",
      }}
    >
      {/* Soft turquoise & warm-horizon atmospheric glows */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 18% 12%, rgba(20, 184, 166, 0.22) 0%, transparent 55%), radial-gradient(ellipse at 82% 16%, rgba(6, 182, 212, 0.18) 0%, transparent 52%), radial-gradient(ellipse at 50% 62%, rgba(153, 246, 228, 0.24) 0%, transparent 65%)",
        }}
      />

      {/* Cloud Layer 1 — Upper Left */}
      <svg
        viewBox="0 0 600 260"
        className="animate-cloud-slow absolute -top-10 -left-24 w-[700px] max-w-none opacity-95 drop-shadow-[0_20px_38px_rgba(13,148,136,0.16)]"
      >
        <defs>
          <linearGradient id="skhyCloud1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#99f6e4" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="skhyCloud2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#a5f3fc" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="skhyCloud3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ccfbf1" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d="M110 210 C60 210 30 180 30 145 C30 112 58 88 92 88 C105 48 148 24 195 28 C235 12 295 22 325 58 C360 44 410 56 430 92 C475 94 510 124 510 158 C510 190 480 210 435 210 Z"
          fill="url(#skhyCloud1)"
        />
      </svg>

      {/* Cloud Layer 2 — Upper Right */}
      <svg
        viewBox="0 0 640 280"
        className="animate-cloud-reverse absolute top-10 -right-28 w-[780px] max-w-none opacity-90 drop-shadow-[0_22px_42px_rgba(6,182,212,0.18)]"
      >
        <path
          d="M120 225 C65 225 32 192 32 152 C32 115 65 88 106 88 C124 44 176 20 228 30 C272 6 340 16 376 62 C416 48 470 64 492 106 C540 108 578 140 578 176 C578 208 545 225 495 225 Z"
          fill="url(#skhyCloud2)"
        />
      </svg>

      {/* Cloud Layer 3 — Mid-Page Floating Bank */}
      <svg
        viewBox="0 0 720 280"
        className="animate-cloud-slow absolute top-[40%] left-1/2 -translate-x-1/2 w-[940px] max-w-none opacity-85 drop-shadow-[0_24px_45px_rgba(13,148,136,0.14)]"
      >
        <path
          d="M130 230 C72 230 35 198 35 156 C35 118 70 90 112 90 C135 45 192 22 248 34 C298 8 372 18 412 66 C458 50 518 68 542 112 C595 114 638 146 638 184 C638 214 600 230 548 230 Z"
          fill="url(#skhyCloud3)"
        />
      </svg>

      {/* Cloud Layer 4 — Lower Left */}
      <svg
        viewBox="0 0 600 250"
        className="animate-cloud-reverse absolute -bottom-12 -left-16 w-[660px] max-w-none opacity-85 drop-shadow-[0_18px_36px_rgba(13,148,136,0.16)]"
      >
        <path
          d="M100 205 C55 205 25 175 25 140 C25 108 55 84 90 84 C108 42 156 22 204 32 C244 10 308 20 340 60 C376 48 426 62 448 98 C492 100 526 128 526 162 C526 190 494 205 450 205 Z"
          fill="url(#skhyCloud2)"
        />
      </svg>

      {/* Cloud Layer 5 — Lower Right */}
      <svg
        viewBox="0 0 620 260"
        className="animate-cloud-slow absolute -bottom-8 -right-20 w-[720px] max-w-none opacity-85 drop-shadow-[0_18px_36px_rgba(6,182,212,0.16)]"
      >
        <path
          d="M115 215 C62 215 30 184 30 146 C30 110 62 84 102 84 C122 40 176 18 228 28 C272 6 338 18 374 62 C414 48 468 64 490 104 C536 106 574 136 574 170 C574 200 540 215 492 215 Z"
          fill="url(#skhyCloud1)"
        />
      </svg>
    </div>
  );
}
