interface SunflowerProps {
  stage: number
  burstKey: number
}

function petalPath(index: number, total: number): string {
  const angle = (index / total) * Math.PI * 2
  const baseAngle = angle - Math.PI / 2
  const tipAngle = baseAngle
  const baseHalfWidth = 0.055
  const tipHalfWidth = 0.028
  const baseR = 0.17
  const tipR = 0.5
  const flutter = Math.sin(index * 1.7) * 0.015

  const bx1 = Math.cos(baseAngle) * baseR + Math.cos(baseAngle + Math.PI / 2) * baseHalfWidth
  const by1 = Math.sin(baseAngle) * baseR + Math.sin(baseAngle + Math.PI / 2) * baseHalfWidth
  const bx2 = Math.cos(baseAngle) * baseR - Math.cos(baseAngle + Math.PI / 2) * baseHalfWidth
  const by2 = Math.sin(baseAngle) * baseR - Math.sin(baseAngle + Math.PI / 2) * baseHalfWidth
  const tx1 = Math.cos(tipAngle) * (tipR + flutter) + Math.cos(tipAngle + Math.PI / 2) * tipHalfWidth
  const ty1 = Math.sin(tipAngle) * (tipR + flutter) + Math.sin(tipAngle + Math.PI / 2) * tipHalfWidth
  const tx2 = Math.cos(tipAngle) * (tipR + flutter) - Math.cos(tipAngle + Math.PI / 2) * tipHalfWidth
  const ty2 = Math.sin(tipAngle) * (tipR + flutter) - Math.sin(tipAngle + Math.PI / 2) * tipHalfWidth

  const cx1 = (bx1 + tx1) / 2 + Math.cos(tipAngle + Math.PI / 2) * 0.04
  const cy1 = (by1 + ty1) / 2 + Math.sin(tipAngle + Math.PI / 2) * 0.04
  const cx2 = (bx2 + tx2) / 2 - Math.cos(tipAngle + Math.PI / 2) * 0.04
  const cy2 = (by2 + ty2) / 2 - Math.sin(tipAngle + Math.PI / 2) * 0.04

  return `M ${bx1} ${by1} Q ${cx1} ${cy1} ${tx1} ${ty1} Q ${cx2} ${cy2} ${bx2} ${by2} Z`
}

const PETAL_COUNT = 20

export function Sunflower({ stage, burstKey }: SunflowerProps) {
  const scale = 0.55 + Math.min(stage, 24) * 0.018
  const petals = Array.from({ length: PETAL_COUNT }, (_, i) => i)

  return (
    <div className="flower-zone">
      <div className="aura" />
      <div
        className="sunflower"
        style={{ transform: `scale(${scale})` }}
        key={burstKey}
      >
        <svg
          className="flower-svg"
          viewBox="-0.6 -0.65 1.2 1.3"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id="petal-grad" cx="0.5" cy="0.5" r="0.55">
              <stop offset="0%" stopColor="#fff3a0" />
              <stop offset="25%" stopColor="#ffd84a" />
              <stop offset="60%" stopColor="#f5a316" />
              <stop offset="100%" stopColor="#c66e0e" />
            </radialGradient>
            <radialGradient id="petal-grad-2" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#ffe96b" />
              <stop offset="50%" stopColor="#f0b020" />
              <stop offset="100%" stopColor="#a85a0a" />
            </radialGradient>
            <radialGradient id="center-grad" cx="0.42" cy="0.38" r="0.5">
              <stop offset="0%" stopColor="#6b3a14" />
              <stop offset="30%" stopColor="#4a230a" />
              <stop offset="70%" stopColor="#2a1407" />
              <stop offset="100%" stopColor="#150903" />
            </radialGradient>
            <radialGradient id="center-highlight" cx="0.38" cy="0.35" r="0.3">
              <stop offset="0%" stopColor="rgba(255,200,120,0.4)" />
              <stop offset="100%" stopColor="rgba(255,200,120,0)" />
            </radialGradient>
            <linearGradient id="stem-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2d5520" />
              <stop offset="40%" stopColor="#5a8a3e" />
              <stop offset="55%" stopColor="#7eb058" />
              <stop offset="100%" stopColor="#2d5520" />
            </linearGradient>
            <linearGradient id="leaf-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4a8a2e" />
              <stop offset="50%" stopColor="#6cb84a" />
              <stop offset="100%" stopColor="#2d5a1a" />
            </linearGradient>
            <linearGradient id="leaf-grad-2" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#5a9a3a" />
              <stop offset="60%" stopColor="#3d7a26" />
              <stop offset="100%" stopColor="#1a4010" />
            </linearGradient>
            <linearGradient id="pot-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e8c89a" />
              <stop offset="15%" stopColor="#d4a878" />
              <stop offset="50%" stopColor="#a87850" />
              <stop offset="100%" stopColor="#5a3820" />
            </linearGradient>
            <linearGradient id="pot-rim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f0d4a8" />
              <stop offset="50%" stopColor="#c89868" />
              <stop offset="100%" stopColor="#8a5e38" />
            </linearGradient>
            <radialGradient id="pot-highlight" cx="0.3" cy="0.2" r="0.5">
              <stop offset="0%" stopColor="rgba(255,240,210,0.5)" />
              <stop offset="100%" stopColor="rgba(255,240,210,0)" />
            </radialGradient>
            <filter id="petal-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0.008" dy="0.012" stdDeviation="0.008" floodColor="#3a1a05" floodOpacity="0.4" />
            </filter>
            <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="0.015" />
            </filter>
          </defs>

          <g className="petal-layer-back" filter="url(#petal-shadow)">
            {petals.map((i) => (
              <path
                key={`back-${i}`}
                d={petalPath(i + 0.5, PETAL_COUNT)}
                fill="url(#petal-grad-2)"
                opacity="0.85"
              />
            ))}
          </g>

          <g className="petal-layer-front" filter="url(#petal-shadow)">
            {petals.map((i) => (
              <path
                key={`front-${i}`}
                d={petalPath(i, PETAL_COUNT)}
                fill="url(#petal-grad)"
              />
            ))}
          </g>

          <g className="petal-highlights" opacity="0.3">
            {petals.map((i) => (
              <path
                key={`hi-${i}`}
                d={petalPath(i, PETAL_COUNT)}
                fill="none"
                stroke="#fff5b0"
                strokeWidth="0.004"
                opacity="0.6"
              />
            ))}
          </g>

          <circle cx="0" cy="0" r="0.175" fill="url(#center-grad)" />
          <circle cx="0" cy="0" r="0.175" fill="url(#center-highlight)" />

          <g className="seed-pattern">
            {Array.from({ length: 180 }, (_, i) => {
              const angle = i * 137.508 * (Math.PI / 180)
              const r = 0.012 * Math.sqrt(i)
              if (r > 0.16) return null
              const x = r * Math.cos(angle)
              const y = r * Math.sin(angle)
              const seedSize = 0.006 + (r / 0.16) * 0.004
              return (
                <ellipse
                  key={`seed-${i}`}
                  cx={x}
                  cy={y}
                  rx={seedSize}
                  ry={seedSize * 0.7}
                  fill={i % 3 === 0 ? "#3a1e0a" : i % 3 === 1 ? "#2a1407" : "#4a2810"}
                  transform={`rotate(${(angle * 180) / Math.PI} ${x} ${y})`}
                />
              )
            })}
          </g>

          <circle cx="0" cy="0" r="0.175" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="0.008" />

          <path
            d="M -0.015 0.16 Q -0.025 0.3 -0.018 0.45 Q -0.012 0.5 -0.008 0.52"
            stroke="url(#stem-grad)"
            strokeWidth="0.035"
            fill="none"
            strokeLinecap="round"
          />

          <g className="leaves">
            <path
              d="M -0.015 0.28 Q -0.15 0.22 -0.22 0.28 Q -0.16 0.32 -0.015 0.3 Z"
              fill="url(#leaf-grad)"
            />
            <path
              d="M -0.012 0.38 Q 0.12 0.3 0.2 0.36 Q 0.14 0.42 -0.012 0.4 Z"
              fill="url(#leaf-grad-2)"
            />
            <path
              d="M -0.01 0.45 Q -0.1 0.42 -0.15 0.48 Q -0.1 0.5 -0.01 0.47 Z"
              fill="url(#leaf-grad)"
              opacity="0.85"
            />
          </g>

          <g className="pot-group">
            <path
              d="M -0.14 0.5 L 0.14 0.5 L 0.12 0.62 L -0.12 0.62 Z"
              fill="url(#pot-grad)"
            />
            <rect x="-0.15" y="0.485" width="0.3" height="0.025" rx="0.008" fill="url(#pot-rim)" />
            <path d="M -0.14 0.5 L 0.14 0.5 L 0.12 0.62 L -0.12 0.62 Z" fill="url(#pot-highlight)" />
            <path d="M -0.13 0.52 L 0.13 0.52" stroke="rgba(255,230,190,0.15)" strokeWidth="0.002" />
            <path d="M -0.125 0.56 L 0.125 0.56" stroke="rgba(0,0,0,0.1)" strokeWidth="0.002" />
          </g>
        </svg>
      </div>
    </div>
  )
}
