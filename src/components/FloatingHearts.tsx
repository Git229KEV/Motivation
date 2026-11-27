import {CSSProperties} from 'react';
import {Heart} from 'lucide-react';

const AMBIENT_HEARTS = [
  {top: '10%', left: '4%', size: 16, color: 'text-[#EC4899]/22', delay: '0s', rotate: '-10deg'},
  {top: '22%', left: '46%', size: 12, color: 'text-[#9333EA]/20', delay: '1.6s', rotate: '12deg'},
  {top: '64%', left: '2%', size: 14, color: 'text-[#A855F7]/20', delay: '2.8s', rotate: '-8deg'},
  {top: '82%', left: '44%', size: 18, color: 'text-[#DB2777]/18', delay: '0.9s', rotate: '8deg'},
  {top: '14%', right: '3%', size: 15, color: 'text-[#C0267A]/20', delay: '2.1s', rotate: '14deg'},
];

export function AmbientHeartsBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {AMBIENT_HEARTS.map((heart, idx) => (
        <div
          key={idx}
          className={`absolute animate-gentle-drift ${heart.color}`}
          style={{
            top: heart.top,
            left: heart.left,
            right: heart.right,
            animationDelay: heart.delay,
          }}
        >
          <Heart
            style={{width: heart.size, height: heart.size, transform: `rotate(${heart.rotate})`}}
            className="fill-current"
            strokeWidth={1.5}
          />
        </div>
      ))}
    </div>
  );
}

export function HeartDivider({className = ''}: {className?: string}) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-[#C0267A]/55 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#E5CCE2] to-[#E5CCE2]" />
      <Heart className="h-3.5 w-3.5 fill-[#F472B6]/45 text-[#B82574]" strokeWidth={1.75} />
      <Heart className="h-2.5 w-2.5 fill-[#A855F7]/45 text-[#7E22CE]" strokeWidth={1.75} />
      <Heart className="h-3.5 w-3.5 fill-[#F472B6]/45 text-[#B82574]" strokeWidth={1.75} />
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#E5CCE2] to-[#E5CCE2]" />
    </div>
  );
}

interface HeartBurstProps {
  burstKey: number;
}

const BURST_PARTICLES = [
  {dx: '-34px', delay: '0ms', color: 'text-[#DB2777]', size: 14},
  {dx: '-14px', delay: '70ms', color: 'text-[#9333EA]', size: 12},
  {dx: '4px', delay: '30ms', color: 'text-[#EC4899]', size: 16},
  {dx: '22px', delay: '95ms', color: 'text-[#A855F7]', size: 13},
  {dx: '38px', delay: '50ms', color: 'text-[#C0267A]', size: 11},
];

export function HeartBurst({burstKey}: HeartBurstProps) {
  if (burstKey === 0) {
    return null;
  }

  return (
    <div
      key={burstKey}
      className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 flex items-center justify-center"
      aria-hidden="true"
    >
      {BURST_PARTICLES.map((particle, idx) => (
        <span
          key={idx}
          className={`absolute animate-heart-rise ${particle.color}`}
          style={
            {
              '--heart-dx': particle.dx,
              animationDelay: particle.delay,
            } as CSSProperties
          }
        >
          <Heart
            style={{width: particle.size, height: particle.size}}
            className="fill-current"
            strokeWidth={1.5}
          />
        </span>
      ))}
    </div>
  );
}
