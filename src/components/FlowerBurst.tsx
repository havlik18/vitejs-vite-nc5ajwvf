import { useEffect, useState } from 'react'

interface FlowerBurstProps {
  burstKey: number
}

interface Particle {
  id: number
  angle: number
  distance: number
  size: number
  color: string
}

const PARTICLE_COUNT = 20
const COLORS = ['#ffd84a', '#fff3a0', '#f5a316', '#78a957', '#f5c76a']

export function FlowerBurst({ burstKey }: FlowerBurstProps) {
  const [particles, setParticles] = useState<Particle[]>([])
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (burstKey === 0) return

    const batch: Particle[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: burstKey * 100 + i,
      angle: (i / PARTICLE_COUNT) * Math.PI * 2 + Math.random() * 0.3,
      distance: 80 + Math.random() * 120,
      size: 4 + Math.random() * 6,
      color: COLORS[i % COLORS.length],
    }))

    setParticles(batch)
    setActive(true)

    const timer = window.setTimeout(() => {
      setActive(false)
      setParticles([])
    }, 1200)

    return () => window.clearTimeout(timer)
  }, [burstKey])

  if (!active || particles.length === 0) return null

  return (
    <div className="flower-burst" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="burst-particle"
          style={
            {
              '--angle': `${p.angle}rad`,
              '--distance': `${p.distance}px`,
              '--size': `${p.size}px`,
              '--color': p.color,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
