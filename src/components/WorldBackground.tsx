export function WorldBackground() {
  return (
    <div className="world" aria-hidden="true">
      <svg
        className="world-svg"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a2a4a" />
            <stop offset="15%" stopColor="#3a4a6a" />
            <stop offset="35%" stopColor="#8a6a5a" />
            <stop offset="55%" stopColor="#d49866" />
            <stop offset="72%" stopColor="#e8b478" />
            <stop offset="88%" stopColor="#a87a4a" />
            <stop offset="100%" stopColor="#3a4a2a" />
          </linearGradient>

          <radialGradient id="sun-core" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#fffce8" />
            <stop offset="30%" stopColor="#ffe890" />
            <stop offset="60%" stopColor="#ffc850" />
            <stop offset="100%" stopColor="rgba(255,180,80,0)" />
          </radialGradient>
          <radialGradient id="sun-halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="rgba(255,220,130,0.6)" />
            <stop offset="40%" stopColor="rgba(255,190,90,0.25)" />
            <stop offset="100%" stopColor="rgba(255,160,60,0)" />
          </radialGradient>

          <linearGradient id="mtn-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6a7a8a" />
            <stop offset="100%" stopColor="#4a5a6a" />
          </linearGradient>
          <linearGradient id="mtn-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a5a4a" />
            <stop offset="100%" stopColor="#2a3a2a" />
          </linearGradient>
          <linearGradient id="mtn-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a3a1a" />
            <stop offset="100%" stopColor="#1a2a0a" />
          </linearGradient>

          <linearGradient id="lake-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4a878" />
            <stop offset="30%" stopColor="#8a9a8a" />
            <stop offset="100%" stopColor="#2a4a3a" />
          </linearGradient>
          <linearGradient id="lake-shimmer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,220,150,0.4)" />
            <stop offset="100%" stopColor="rgba(255,220,150,0)" />
          </linearGradient>

          <linearGradient id="ray-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,230,150,0.18)" />
            <stop offset="60%" stopColor="rgba(255,200,120,0.06)" />
            <stop offset="100%" stopColor="rgba(255,200,120,0)" />
          </linearGradient>

          <linearGradient id="fog-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(240,235,220,0)" />
            <stop offset="50%" stopColor="rgba(240,235,220,0.35)" />
            <stop offset="100%" stopColor="rgba(240,235,220,0)" />
          </linearGradient>

          <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(180,160,130,0)" />
            <stop offset="40%" stopColor="rgba(200,170,130,0.12)" />
            <stop offset="100%" stopColor="rgba(150,130,100,0)" />
          </linearGradient>

          <filter id="soft-blur">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <filter id="heavy-blur">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <rect width="1600" height="900" fill="url(#sky)" />

        <circle cx="520" cy="280" r="320" fill="url(#sun-halo)" />
        <circle cx="520" cy="280" r="110" fill="url(#sun-core)" className="sun-disc" />
        <circle cx="520" cy="280" r="55" fill="#fffce8" opacity="0.9" filter="url(#soft-blur)" />

        <g className="god-rays" opacity="0.7">
          <polygon points="520,280 380,900 420,900" fill="url(#ray-grad)" className="ray ray-1" />
          <polygon points="520,280 460,900 510,900" fill="url(#ray-grad)" className="ray ray-2" />
          <polygon points="520,280 560,900 610,900" fill="url(#ray-grad)" className="ray ray-3" />
          <polygon points="520,280 640,900 690,900" fill="url(#ray-grad)" className="ray ray-4" />
          <polygon points="520,280 300,900 360,900" fill="url(#ray-grad)" className="ray ray-5" opacity="0.6" />
        </g>

        <path
          d="M 0 420 L 120 340 L 240 380 L 360 300 L 480 360 L 600 320 L 760 370 L 900 310 L 1050 360 L 1200 330 L 1380 380 L 1500 350 L 1600 370 L 1600 500 L 0 500 Z"
          fill="url(#mtn-far)"
          opacity="0.7"
          filter="url(#soft-blur)"
        />

        <path
          d="M 0 480 L 80 410 L 180 450 L 300 380 L 440 430 L 560 390 L 700 440 L 850 400 L 1000 440 L 1150 410 L 1300 450 L 1450 420 L 1600 440 L 1600 560 L 0 560 Z"
          fill="url(#mtn-mid)"
          opacity="0.85"
          filter="url(#soft-blur)"
        />

        <rect x="0" y="380" width="1600" height="180" fill="url(#haze)" />

        <ellipse cx="800" cy="580" rx="560" ry="90" fill="url(#lake-grad)" opacity="0.7" />
        <ellipse cx="800" cy="555" rx="480" ry="40" fill="url(#lake-shimmer)" opacity="0.5" className="lake-shimmer" />

        <g className="ripples" opacity="0.3">
          <ellipse cx="700" cy="570" rx="120" ry="2" fill="rgba(255,220,150,0.4)" />
          <ellipse cx="850" cy="590" rx="90" ry="1.5" fill="rgba(255,220,150,0.3)" />
          <ellipse cx="600" cy="600" rx="70" ry="1" fill="rgba(255,220,150,0.25)" />
          <ellipse cx="950" cy="575" rx="100" ry="1.5" fill="rgba(255,220,150,0.3)" />
        </g>

        <path
          d="M 0 620 L 200 580 L 400 610 L 600 570 L 800 600 L 1000 575 L 1200 610 L 1400 585 L 1600 605 L 1600 720 L 0 720 Z"
          fill="url(#mtn-near)"
        />

        <rect x="-100" y="500" width="1800" height="120" fill="url(#fog-grad)" className="fog-layer fog-1" filter="url(#heavy-blur)" />
        <rect x="-100" y="540" width="1800" height="80" fill="url(#fog-grad)" className="fog-layer fog-2" filter="url(#soft-blur)" opacity="0.6" />

        <path
          d="M 0 700 Q 400 680 800 695 Q 1200 710 1600 690 L 1600 900 L 0 900 Z"
          fill="#1a2810"
        />
        <path
          d="M 0 720 Q 400 705 800 715 Q 1200 725 1600 710 L 1600 900 L 0 900 Z"
          fill="#0e1808"
        />

        <rect width="1600" height="900" fill="rgba(255,200,120,0.04)" />
      </svg>

      <div className="pollen-layer">
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            className="pollen-mote"
            style={
              {
                '--px': `${Math.random() * 100}%`,
                '--py': `${Math.random() * 100}%`,
                '--dur': `${8 + Math.random() * 10}s`,
                '--delay': `${Math.random() * 12}s`,
                '--size': `${2 + Math.random() * 3}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="vignette" />
    </div>
  )
}
