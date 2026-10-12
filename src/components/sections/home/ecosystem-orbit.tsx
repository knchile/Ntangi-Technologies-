import Image from "next/image";
import Link from "next/link";
import { family, type FamilyMember } from "@/lib/data/family";
import { cn } from "@/lib/utils";

/**
 * The home page's signature graphic: the Ntangi mark at the centre with each
 * division orbiting it, drawn in the logo's own circuit-ring language. Every
 * satellite is a link, so the picture doubles as navigation.
 */

// Each division: a node on the main ring (r = 200 in a 600 viewBox) and a
// label further out along the same diagonal, joined by a circuit trace.
const positions = [
  { cx: 159, cy: 159, px: 96, py: 96 },
  { cx: 441, cy: 159, px: 504, py: 96 },
  { cx: 441, cy: 441, px: 504, py: 504 },
  { cx: 159, cy: 441, px: 96, py: 504 },
].map((p) => ({ ...p, left: `${(p.px / 600) * 100}%`, top: `${(p.py / 600) * 100}%` }));

export function EcosystemOrbit() {
  return (
    <div>
      <div className="relative mx-auto aspect-square w-full max-w-[18rem] sm:max-w-[34rem]">
        <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="ntangi-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#56a85b" />
              <stop offset="55%" stopColor="#a8a33a" />
              <stop offset="100%" stopColor="#e4b85b" />
            </linearGradient>
          </defs>

          <g className="animate-orbit motion-reduce:animate-none" style={{ transformOrigin: "300px 300px" }}>
            <circle cx="300" cy="300" r="282" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="2 10" strokeLinecap="round" />
            <circle cx="300" cy="18" r="5" fill="#e4b85b" />
            <circle cx="18" cy="300" r="3.5" fill="#7fc382" />
          </g>

          <g className="animate-orbit-reverse motion-reduce:animate-none" style={{ transformOrigin: "300px 300px" }}>
            <ellipse cx="300" cy="300" rx="262" ry="96" fill="none" stroke="url(#ntangi-ring)" strokeOpacity="0.5" strokeWidth="1.5" transform="rotate(-24 300 300)" />
          </g>

          <circle
            cx="300"
            cy="300"
            r="200"
            fill="none"
            stroke="url(#ntangi-ring)"
            strokeWidth="4"
            pathLength={1}
            strokeDasharray="1"
            className="animate-ring-draw motion-reduce:animate-none"
          />
          <circle cx="300" cy="300" r="182" fill="none" stroke="url(#ntangi-ring)" strokeOpacity="0.45" strokeWidth="1.5" />

          {/* Circuit traces from the inner ring out to each division */}
          <g fill="none" stroke="url(#ntangi-ring)" strokeWidth="2" strokeOpacity="0.85">
            {positions.map((p) => (
              <path key={`t-${p.cx}-${p.cy}`} d={`M ${p.cx} ${p.cy} L ${p.px} ${p.py}`} />
            ))}
          </g>
          {positions.map((p) => (
            <g key={`${p.cx}-${p.cy}`}>
              <circle cx={p.cx} cy={p.cy} r="12" fill="#0a1d13" stroke="url(#ntangi-ring)" strokeWidth="3" />
              <circle cx={p.cx} cy={p.cy} r="4" fill="#e4b85b" />
            </g>
          ))}
        </svg>

        <div className="absolute left-1/2 top-1/2 flex h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_0_80px_rgba(127,195,130,0.25)]">
          <Image
            src="/brand/ntangi-icon-square.png"
            alt="Ntangi Technologies"
            width={260}
            height={260}
            priority
            className="h-[86%] w-[86%]"
          />
        </div>

        {family.map((member, i) => (
          <Satellite key={member.id} member={member} style={{ left: positions[i].left, top: positions[i].top }} className="hidden sm:flex" />
        ))}
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:hidden">
        {family.map((member) => (
          <li key={member.id}>
            <Satellite member={member} className="flex w-full" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Satellite({
  member,
  style,
  className,
}: {
  member: FamilyMember;
  style?: { left: string; top: string };
  className?: string;
}) {
  const classes = cn(
    "flex-col rounded-xl border border-white/15 bg-forest-900/90 px-4 py-3 text-left backdrop-blur transition-colors hover:border-gold-300 focus-visible:border-gold-300",
    style && "absolute w-40 -translate-x-1/2 -translate-y-1/2",
    className
  );
  const content = (
    <>
      <span className="font-display text-[0.9375rem] font-semibold text-white">{member.name}</span>
      <span className="mt-0.5 text-xs text-green-200">{member.role}</span>
    </>
  );
  return member.external ? (
    <a href={member.href} target="_blank" rel="noopener noreferrer" className={classes} style={style}>
      {content}
    </a>
  ) : (
    <Link href={member.href} className={classes} style={style}>
      {content}
    </Link>
  );
}
