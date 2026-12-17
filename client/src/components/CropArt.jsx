import { useState } from 'react'

const base = import.meta.env.BASE_URL || '/'

const themes = {
  rice: ['#14532d', '#86efac', 'Rice', `${base}images/crops/rice.jpg`, 'Rice plants growing in a green paddy field'],
  wheat: ['#a16207', '#fde68a', 'Wheat', `${base}images/crops/wheat.jpg`, 'Golden mature wheat crop field'],
  tomato: ['#9f1239', '#fecdd3', 'Tomato', `${base}images/crops/tomato.jpg`, 'Tomato plants with ripening fruits on the vine'],
  cotton: ['#1e3a8a', '#e0f2fe', 'Cotton', `${base}images/crops/cotton.jpg`, 'Cotton plant with open white cotton boll'],
  chilli: ['#c2410c', '#ffedd5', 'Chilli', `${base}images/crops/chilli.jpg`, 'Chilli pepper plant with green and red chillies']
}

export default function CropArt({ cropId, cropName, className = '' }) {
  const [failed, setFailed] = useState(false)
  const [from, to, defaultLabel, src, alt] = themes[cropId] || ['#166534', '#dcfce7', 'Crop', '', 'Crop photograph']
  const label = cropName || defaultLabel

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(145deg, ${from}, ${to})` }}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label={alt}>
          <circle cx="520" cy="70" r="70" fill="white" opacity="0.2" />
          <path d="M40 270c80-70 140-20 200-70s120-90 220-40 120 20 160 10v190H40z" fill="white" opacity="0.22" />
        </svg>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
      <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest-deep shadow-sm">
        {label}
      </span>
    </div>
  )
}
