import { cn } from "@/lib/utils";

/**
 * Illustrated survey kit: a farm map with a GPS boundary, a handheld GNSS
 * receiver, a ranging pole and a compass. Pure SVG, so it stays sharp and
 * costs nothing to load.
 */
export function FarmMapIllustration({
  variant = "single",
  className,
}: {
  variant?: "single" | "group";
  className?: string;
}) {
  return (
    <svg
      viewBox="-20 -40 1040 760"
      role="img"
      aria-label={
        variant === "group"
          ? "Illustration of a cooperative block map with several member farms marked, a handheld GNSS receiver, a ranging pole and a compass"
          : "Illustration of a farm map with a GPS boundary, a handheld GNSS receiver, a ranging pole and a compass"
      }
      className={cn("h-auto w-full", className)}
    >
      <g transform="rotate(-6 420 330)">
        <rect x="92" y="96" width="680" height="500" rx="6" fill="#000" fillOpacity="0.18" />
        <rect x="80" y="80" width="680" height="500" rx="6" fill="#FBF5E6" />
        <g stroke="#E2D5B8" strokeWidth="2">
          <line x1="307" y1="80" x2="307" y2="580" />
          <line x1="533" y1="80" x2="533" y2="580" />
          <line x1="80" y1="330" x2="760" y2="330" />
        </g>
        <g fill="none" stroke="#D5BF92" strokeWidth="2">
          <path d="M110 130 C 190 100, 250 170, 330 135 S 450 110, 500 150" />
          <path d="M110 165 C 190 140, 250 205, 330 172 S 450 150, 500 190" />
          <path d="M560 120 C 620 165, 690 115, 745 150" />
          <path d="M560 150 C 620 195, 690 145, 745 182" />
          <path d="M590 480 C 650 525, 715 470, 750 520" />
          <path d="M110 515 C 170 485, 235 540, 290 505" />
        </g>

        {variant === "group" ? (
          <g fill="#D9A83E" fillOpacity="0.4" stroke="#A4790F" strokeWidth="5" strokeLinejoin="round">
            <polygon points="80,80 300,80 300,230 80,250" />
            <polygon points="520,80 760,80 760,190 520,210" />
            <polygon points="300,230 520,210 540,400 400,432 320,420" />
            <polygon points="320,420 400,432 540,400 560,580 330,580" />
            <polygon points="540,400 760,400 760,580 560,580" />
          </g>
        ) : null}

        <path
          d="M80 425 C 200 380, 280 470, 400 432 S 600 360, 760 400"
          fill="none"
          stroke="#7FB2D0"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <g fill="none" stroke="#6E8B5E" strokeWidth="2.5">
          <polyline points="80,250 300,230 520,210 760,190" />
          <polyline points="300,80 300,230 320,420 330,580" />
          <polyline points="520,80 520,210 540,400 560,580" />
        </g>
        <path d="M80 300 C 160 290, 220 300, 300 290" fill="none" stroke="#B9A57C" strokeWidth="4" strokeDasharray="8 8" />

        {variant === "single" ? (
          <>
            <polygon
              points="300,230 520,210 540,400 400,432 320,420"
              fill="#2F7A38"
              fillOpacity="0.16"
              stroke="#26602C"
              strokeWidth="6"
              strokeDasharray="16 9"
              strokeLinejoin="round"
            />
            <g fill="#B5402A" stroke="#fff" strokeWidth="3">
              <circle cx="300" cy="230" r="11" />
              <circle cx="520" cy="210" r="11" />
              <circle cx="540" cy="400" r="11" />
              <circle cx="320" cy="420" r="11" />
            </g>
          </>
        ) : (
          <g fill="#B5402A" stroke="#fff" strokeWidth="3">
            <circle cx="190" cy="165" r="10" />
            <circle cx="640" cy="140" r="10" />
            <circle cx="425" cy="320" r="10" />
            <circle cx="440" cy="505" r="10" />
            <circle cx="655" cy="490" r="10" />
          </g>
        )}

        <g fontFamily="ui-monospace, monospace" fontSize="14" fill="#8A7A58">
          <text x="160" y="104">812000</text>
          <text x="390" y="104">813000</text>
          <text x="610" y="104">814000</text>
        </g>
        <polygon points="715,118 728,154 715,146 702,154" fill="#34373B" />
        <text x="708" y="114" fontSize="18" fontWeight="800" fill="#34373B">
          N
        </text>
        <g transform="translate(215 520)">
          <circle r="58" fill="#34373B" />
          <circle r="48" fill="#EFEBE0" />
          <polygon points="0,-40 9,0 0,6 -9,0" fill="#B5402A" />
          <polygon points="0,40 9,0 0,-6 -9,0" fill="#9AA19C" />
          <circle r="5" fill="#34373B" />
        </g>
      </g>

      <g transform="translate(36 150) rotate(-16)">
        <rect x="-4" y="-4" width="26" height="372" rx="4" fill="#000" fillOpacity="0.15" />
        <rect x="0" y="0" width="18" height="60" fill="#C23B2A" />
        <rect x="0" y="60" width="18" height="60" fill="#fff" />
        <rect x="0" y="120" width="18" height="60" fill="#C23B2A" />
        <rect x="0" y="180" width="18" height="60" fill="#fff" />
        <rect x="0" y="240" width="18" height="60" fill="#C23B2A" />
        <rect x="0" y="300" width="18" height="60" fill="#fff" />
        <polygon points="0,360 18,360 9,400" fill="#6B6F6C" />
      </g>

      <g transform="translate(680 250) rotate(11)">
        <g fill="none" stroke="#C6931F" strokeWidth="5" strokeLinecap="round">
          <path d="M135 -78 A 45 45 0 0 1 195 -78" />
          <path d="M118 -100 A 70 70 0 0 1 212 -100" />
          <path d="M100 -122 A 95 95 0 0 1 230 -122" />
        </g>
        <rect x="150" y="-55" width="30" height="70" rx="12" fill="#2B2F2C" />
        <rect x="12" y="16" width="220" height="390" rx="36" fill="#000" fillOpacity="0.22" />
        <rect x="0" y="0" width="220" height="390" rx="36" fill="#F2B33D" />
        <rect x="0" y="0" width="22" height="390" rx="11" fill="#D9982A" />
        <rect x="20" y="36" width="182" height="320" rx="22" fill="#2B2F2C" />
        <rect x="36" y="54" width="150" height="128" rx="8" fill="#CFE8C6" />
        <g fontFamily="ui-monospace, monospace" fill="#17381B" fontWeight="700">
          {variant === "group" ? (
            <>
              <text x="48" y="80" fontSize="14">MAPPED</text>
              <text x="48" y="128" fontSize="40">20</text>
              <text x="104" y="128" fontSize="18">farms</text>
            </>
          ) : (
            <>
              <text x="48" y="80" fontSize="14">AREA</text>
              <text x="48" y="128" fontSize="40">24.6</text>
              <text x="150" y="128" fontSize="18">ha</text>
            </>
          )}
          <text x="48" y="164" fontSize="12" fontWeight="500">
            SAT 12 · FIX
          </text>
        </g>
        <g fill="#474D49">
          <circle cx="64" cy="222" r="17" />
          <circle cx="111" cy="222" r="17" />
          <circle cx="158" cy="222" r="17" />
          <circle cx="64" cy="268" r="17" />
          <circle cx="158" cy="268" r="17" />
          <circle cx="64" cy="314" r="17" />
          <circle cx="111" cy="314" r="17" />
          <circle cx="158" cy="314" r="17" />
        </g>
        <circle cx="111" cy="268" r="21" fill="#F2B33D" />
      </g>
    </svg>
  );
}
