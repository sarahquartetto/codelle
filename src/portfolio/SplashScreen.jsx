import React from 'react'
import { useLanguage } from '../contexts/LanguageContext'

export default function SplashScreen({ onFinish }) {
  const { language } = useLanguage()
  const [exiting, setExiting] = React.useState(false)
  const statusLabel = language === 'fr' ? 'Chargement du site…' : 'Loading the site…'

  React.useEffect(() => {
    let hideTimer
    const startHide = () => {
      hideTimer = window.setTimeout(() => setExiting(true), 1400)
    }

    if (document.readyState === 'complete') {
      startHide()
    } else {
      window.addEventListener('load', startHide, { once: true })
    }

    return () => {
      window.clearTimeout(hideTimer)
      window.removeEventListener('load', startHide)
    }
  }, [])

  React.useEffect(() => {
    if (!exiting) return undefined
    const finishTimer = window.setTimeout(() => onFinish(), 600)
    return () => window.clearTimeout(finishTimer)
  }, [exiting, onFinish])

  React.useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <div
      id="codelle-loader"
      role="status"
      aria-live="polite"
      aria-hidden={exiting || undefined}
      className={`codelle-loader${exiting ? ' is-hidden' : ''}`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="26 14 156 156" width="120" height="120" aria-hidden="true">
        <style>{`
          .codelle-loader-path{stroke-dasharray:1 2;stroke-dashoffset:1.02;animation:codelle-loader-draw 2.4s cubic-bezier(.65,0,.35,1) infinite}
          .codelle-loader-turn{transform-origin:104px 92px;animation:codelle-loader-spin 2.4s cubic-bezier(.65,0,.35,1) infinite}
          @keyframes codelle-loader-draw{0%{stroke-dashoffset:1.02;opacity:1}55%{stroke-dashoffset:0;opacity:1}80%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
          @keyframes codelle-loader-spin{0%{transform:rotate(-90deg) scale(.85)}55%{transform:rotate(0) scale(1)}100%{transform:rotate(0) scale(1.04)}}
          @media (prefers-reduced-motion:reduce){
            .codelle-loader-path{animation:none;stroke-dashoffset:0}
            .codelle-loader-turn{animation:codelle-loader-pulse 2s ease-in-out infinite}
          }
          @keyframes codelle-loader-pulse{0%,100%{opacity:1}50%{opacity:.55}}
        `}</style>
        <defs>
          <linearGradient id="codelle-loader-spirale" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#c2513a" />
            <stop offset="1" stopColor="#7a8d6f" />
          </linearGradient>
        </defs>
        <g className="codelle-loader-turn">
          <path
            className="codelle-loader-path"
            pathLength="1"
            d="M105.0 100.0 L105.2 99.7 L105.4 99.5 L105.6 99.1 L105.8 98.8 L106.0 98.5 L106.1 98.1 L106.3 97.7 L106.3 97.3 L106.4 96.9 L106.5 96.5 L106.5 96.0 L106.5 95.6 L106.4 95.1 L106.4 94.6 L106.3 94.2 L106.1 93.7 L106.0 93.2 L105.8 92.7 L105.5 92.3 L105.3 91.8 L105.0 91.3 L104.6 90.9 L104.3 90.5 L103.9 90.0 L103.4 89.6 L103.0 89.3 L102.5 88.9 L102.0 88.5 L101.4 88.2 L100.8 87.9 L100.2 87.7 L99.6 87.4 L99.0 87.2 L98.3 87.1 L97.6 86.9 L96.9 86.8 L96.2 86.8 L95.5 86.8 L94.7 86.8 L94.0 86.9 L93.2 87.0 L92.4 87.1 L91.7 87.3 L90.9 87.6 L90.2 87.8 L89.4 88.2 L88.7 88.5 L87.9 89.0 L87.2 89.4 L86.5 89.9 L85.8 90.5 L85.2 91.1 L84.5 91.7 L83.9 92.4 L83.3 93.2 L82.8 93.9 L82.3 94.7 L81.8 95.6 L81.4 96.4 L81.0 97.3 L80.6 98.3 L80.3 99.2 L80.1 100.2 L79.9 101.2 L79.7 102.2 L79.6 103.3 L79.6 104.4 L79.6 105.4 L79.7 106.5 L79.8 107.6 L80.0 108.7 L80.3 109.8 L80.6 110.9 L80.9 112.0 L81.4 113.0 L81.9 114.1 L82.4 115.2 L83.0 116.2 L83.7 117.2 L84.4 118.2 L85.2 119.1 L86.0 120.0 L86.9 120.9 L87.9 121.7 L88.9 122.5 L89.9 123.3 L91.0 124.0 L92.1 124.6 L93.3 125.2 L94.5 125.7 L95.8 126.2 L97.1 126.6 L98.4 127.0 L99.7 127.2 L101.1 127.5 L102.5 127.6 L103.9 127.7 L105.3 127.7 L106.8 127.6 L108.2 127.5 L109.7 127.2 L111.1 126.9 L112.5 126.6 L114.0 126.1 L115.4 125.6 L116.8 125.0 L118.1 124.3 L119.5 123.5 L120.8 122.7 L122.1 121.8 L123.3 120.8 L124.5 119.8 L125.7 118.7 L126.8 117.5 L127.8 116.3 L128.8 115.0 L129.7 113.6 L130.6 112.2 L131.4 110.7 L132.1 109.2 L132.8 107.6 L133.3 106.0 L133.8 104.4 L134.2 102.7 L134.6 101.0 L134.8 99.3 L135.0 97.5 L135.0 95.7 L135.0 94.0 L134.9 92.2 L134.7 90.4 L134.4 88.6 L134.0 86.8 L133.5 85.0 L132.9 83.2 L132.2 81.5 L131.5 79.8 L130.6 78.1 L129.7 76.4 L128.6 74.8 L127.5 73.2 L126.3 71.7 L125.0 70.3 L123.6 68.9 L122.2 67.5 L120.6 66.3 L119.0 65.1 L117.4 63.9 L115.6 62.9 L113.9 61.9 L112.0 61.1 L110.1 60.3 L108.1 59.6 L106.2 59.0 L104.1 58.5 L102.0 58.1 L100.0 57.8 L97.8 57.7 L95.7 57.6 L93.5 57.6 L91.4 57.8 L89.2 58.0 L87.1 58.4 L84.9 58.9 L82.8 59.5 L80.7 60.2 L78.6 61.0 L76.5 61.9 L74.5 62.9 L72.6 64.0 L70.7 65.3 L68.8 66.6 L67.0 68.0 L65.3 69.6 L63.6 71.2 L62.0 72.9 L60.5 74.7 L59.1 76.6 L57.7 78.6 L56.5 80.6 L55.4 82.8 L54.3 84.9 L53.4 87.2 L52.6 89.5 L51.9 91.8 L51.3 94.2 L50.9 96.6 L50.5 99.1 L50.3 101.6 L50.2 104.1 L50.2 106.6 L50.4 109.1 L50.7 111.6 L51.1 114.1 L51.6 116.7 L52.3 119.1 L53.1 121.6 L54.0 124.0 L55.1 126.4 L56.3 128.8 L57.6 131.0 L59.0 133.3 L60.5 135.4 L62.2 137.5 L64.0 139.6 L65.8 141.5 L67.8 143.3 L69.9 145.1 L72.1 146.7 L74.3 148.3 L76.7 149.7 L79.1 151.1 L81.6 152.3 L84.2 153.3 L86.8 154.3 L89.5 155.1 L92.2 155.8 L95.0 156.4 L97.8 156.8 L100.7 157.1 L103.5 157.2 L106.4 157.2 L109.3 157.0 L112.2 156.7 L115.1 156.3 L117.9 155.7 L120.8 154.9 L123.6 154.0 L126.4 153.0 L129.1 151.8 L131.8 150.5 L134.4 149.0 L137.0 147.4 L139.5 145.7 L141.9 143.8 L144.2 141.9 L146.4 139.8 L148.5 137.5 L150.5 135.2 L152.4 132.7 L154.2 130.2 L155.8 127.6 L157.4 124.8 L158.8 122.0 L160.0 119.1 L161.1 116.1 L162.1 113.1 L162.9 110.0 L163.6 106.9 L164.1 103.7 L164.4 100.5 L164.6 97.3 L164.6 94.0 L164.5 90.8 L164.1 87.5 L163.7 84.3 L163.0 81.0 L162.2 77.8 L161.3 74.7 L160.1 71.5 L158.8 68.4 L157.4 65.4 L155.8 62.5 L154.0 59.6 L152.1 56.8 L150.1 54.1 L147.9 51.4 L145.5 48.9 L143.1 46.5 L140.5 44.3 L137.8 42.1 L135.0 40.1 L132.0 38.2 L129.0 36.5 L125.9 34.9 L122.7 33.4 L119.4 32.2 L116.0 31.0 L112.6 30.1 L109.1 29.3 L105.6 28.7 L102.0 28.3 L98.4 28.0 L94.8 28.0 L91.2 28.1 L87.5 28.4 L83.9 28.9 L80.3 29.5 L76.8 30.4 L73.2 31.4 L69.7 32.6 L66.3 34.0 L62.9 35.6 L59.6 37.3 L56.4 39.2 L53.2 41.3 L50.2 43.5 L47.3 45.9 L44.5 48.5 L41.8 51.1"
            fill="none"
            stroke="url(#codelle-loader-spirale)"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </g>
      </svg>
      <span className="codelle-loader-sr">{statusLabel}</span>
    </div>
  )
}
