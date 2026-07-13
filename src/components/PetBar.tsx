import { useGameStore } from '../store/GameStore'
import { petDefinitions, MAX_PETS } from '../store/gameConfig'

export function PetBar() {
  const { game, togglePet } = useGameStore()

  return (
    <section className="panel pets">
      {petDefinitions.map((pet) => {
        const active = game.pets.includes(pet.id)

        return (
          <button
            key={pet.id}
            className={active ? 'active' : ''}
            onClick={() => togglePet(pet.id)}
            title={`${pet.label} — ${pet.bonus}`}
          >
            <PetIcon pet={pet.id} />
          </button>
        )
      })}
      <div className="pet-count">
        {game.pets.length}/{MAX_PETS}
      </div>
    </section>
  )
}

function PetIcon({ pet }: { pet: string }) {
  return (
    <svg viewBox="0 0 48 48" className="pet-svg" aria-hidden="true">
      {pet === 'bee' && (
        <>
          <ellipse cx="24" cy="26" rx="16" ry="12" fill="#f5c518" />
          <path
            d="M14 22 Q24 18 34 22 M14 30 Q24 26 34 30"
            stroke="#2a1a0a"
            strokeWidth="3"
            fill="none"
          />
          <ellipse cx="14" cy="20" rx="6" ry="4" fill="#fff" opacity="0.7" />
          <ellipse cx="34" cy="20" rx="6" ry="4" fill="#fff" opacity="0.7" />
        </>
      )}
      {pet === 'ladybug' && (
        <>
          <circle cx="24" cy="26" r="15" fill="#d62828" />
          <path d="M24 12 L24 40" stroke="#2a1a0a" strokeWidth="2" />
          <circle cx="18" cy="22" r="2.5" fill="#2a1a0a" />
          <circle cx="30" cy="22" r="2.5" fill="#2a1a0a" />
          <circle cx="18" cy="30" r="2.5" fill="#2a1a0a" />
          <circle cx="30" cy="30" r="2.5" fill="#2a1a0a" />
        </>
      )}
      {pet === 'butterfly' && (
        <>
          <ellipse cx="14" cy="20" rx="10" ry="8" fill="#7c3aed" opacity="0.85" />
          <ellipse cx="34" cy="20" rx="10" ry="8" fill="#7c3aed" opacity="0.85" />
          <ellipse cx="14" cy="32" rx="7" ry="5" fill="#a78bfa" opacity="0.85" />
          <ellipse cx="34" cy="32" rx="7" ry="5" fill="#a78bfa" opacity="0.85" />
          <rect x="23" y="14" width="2" height="24" rx="1" fill="#2a1a0a" />
        </>
      )}
      {pet === 'firefly' && (
        <>
          <ellipse cx="24" cy="28" rx="7" ry="5" fill="#3a2a1a" />
          <ellipse cx="24" cy="20" rx="5" ry="4" fill="#fde047" opacity="0.9" />
          <circle cx="24" cy="20" r="3" fill="#fef08a" opacity="0.7" />
        </>
      )}
    </svg>
  )
}
