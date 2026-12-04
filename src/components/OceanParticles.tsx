const particles = [
  { className: 'ocean-bubble', left: '7%', top: '27%', delay: '-2s', duration: '17s', size: '8px' },
  { className: 'ocean-plankton', left: '18%', top: '42%', delay: '-8s', duration: '12s', size: '4px' },
  { className: 'ocean-bubble', left: '31%', top: '59%', delay: '-12s', duration: '21s', size: '12px' },
  { className: 'ocean-plankton', left: '43%', top: '33%', delay: '-4s', duration: '15s', size: '3px' },
  { className: 'ocean-bubble', left: '54%', top: '72%', delay: '-15s', duration: '19s', size: '7px' },
  { className: 'ocean-plankton', left: '66%', top: '48%', delay: '-6s', duration: '13s', size: '4px' },
  { className: 'ocean-bubble', left: '77%', top: '25%', delay: '-10s', duration: '20s', size: '10px' },
  { className: 'ocean-plankton', left: '89%', top: '61%', delay: '-3s', duration: '14s', size: '3px' },
  { className: 'ocean-bubble', left: '12%', top: '83%', delay: '-17s', duration: '22s', size: '6px' },
  { className: 'ocean-plankton', left: '25%', top: '91%', delay: '-9s', duration: '16s', size: '4px' },
  { className: 'ocean-bubble', left: '39%', top: '79%', delay: '-5s', duration: '18s', size: '9px' },
  { className: 'ocean-plankton', left: '61%', top: '88%', delay: '-13s', duration: '11s', size: '3px' },
  { className: 'ocean-bubble', left: '73%', top: '94%', delay: '-7s', duration: '23s', size: '7px' },
  { className: 'ocean-plankton', left: '94%', top: '79%', delay: '-11s', duration: '13s', size: '4px' },
]

export default function OceanParticles() {
  return (
    <div className="ocean-particles" aria-hidden="true">
      {particles.map((particle, index) => (
        <span
          key={index}
          className={particle.className}
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            width: particle.size,
            height: particle.size,
          }}
        />
      ))}
    </div>
  )
}
