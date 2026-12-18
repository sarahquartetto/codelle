const accessStyle = `
.compact-access-fig{transform-box:view-box;transform-origin:24px 37px;animation:compact-badge-hop 1.8s ease-in-out infinite}
@keyframes compact-badge-hop{0%,55%,100%{transform:translateY(0) scale(1,1)}20%{transform:translateY(-2.6px) scale(1,1.04)}35%{transform:translateY(0) scale(1.04,.95)}}
`

const penStyle = `
.compact-pen{animation:compact-badge-write 2.4s ease-in-out infinite}
@keyframes compact-badge-write{0%,10%{transform:translate(0,0)}55%{transform:translate(11px,0)}75%{transform:translate(11px,-1.5px)}100%{transform:translate(0,0)}}
.compact-pen-line{stroke-dasharray:1 2;animation:compact-badge-draw 2.4s ease-in-out infinite}
@keyframes compact-badge-draw{0%,10%{stroke-dashoffset:1}55%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}
`

const edelweissStyle = `
.compact-edel-all{transform-box:view-box;transform-origin:22px 46px;animation:compact-badge-sway 3.2s ease-in-out infinite}
@keyframes compact-badge-sway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.compact-edel-head{transform-box:view-box;transform-origin:24px 21.5px;animation:compact-badge-spin 6s ease-in-out infinite}
@keyframes compact-badge-spin{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(8deg) scale(1.04)}}
`

export function BadgeEdelweiss({ className }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <style>{edelweissStyle}</style>
      <g className="compact-edel-all">
        <path d="M24 33 C24 38 23.2 42 21.8 46" fill="none" stroke="#2c3329" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M22.8 41.2 C17.4 41.8 13.6 39.4 12.4 35.6 C17 35.2 21.2 37.4 22.8 41.2 Z" fill="#7a8d6f" stroke="#2c3329" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M23.5 38.4 C28.2 37.6 32.2 34.8 33.4 31.2 C28.8 31.4 24.9 34.2 23.5 38.4 Z" fill="#7a8d6f" stroke="#2c3329" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
        <g className="compact-edel-head">
          <g fill="#2c3329" stroke="#2c3329" strokeWidth="3" strokeLinejoin="round">
            <path d="M24 21.5 C17.4 16.5 20.37 8.0 24 5.5 C27.63 8.0 30.6 16.5 24 21.5 Z" transform="rotate(10 24 21.5)" />
            <path d="M24 21.5 C18 16.5 20.7 10.5 24 8.0 C27.3 10.5 30 16.5 24 21.5 Z" transform="rotate(55 24 21.5)" />
            <path d="M24 21.5 C17.4 16.5 20.37 8.0 24 5.5 C27.63 8.0 30.6 16.5 24 21.5 Z" transform="rotate(100 24 21.5)" />
            <path d="M24 21.5 C18 16.5 20.7 10.5 24 8.0 C27.3 10.5 30 16.5 24 21.5 Z" transform="rotate(145 24 21.5)" />
            <path d="M24 21.5 C17.4 16.5 20.37 8.0 24 5.5 C27.63 8.0 30.6 16.5 24 21.5 Z" transform="rotate(190 24 21.5)" />
            <path d="M24 21.5 C18 16.5 20.7 10.5 24 8.0 C27.3 10.5 30 16.5 24 21.5 Z" transform="rotate(235 24 21.5)" />
            <path d="M24 21.5 C17.4 16.5 20.37 8.0 24 5.5 C27.63 8.0 30.6 16.5 24 21.5 Z" transform="rotate(280 24 21.5)" />
            <path d="M24 21.5 C18 16.5 20.7 10.5 24 8.0 C27.3 10.5 30 16.5 24 21.5 Z" transform="rotate(325 24 21.5)" />
          </g>
          <g fill="#f4f0e9">
            <path d="M24 21.5 C17.4 16.5 20.37 8.0 24 5.5 C27.63 8.0 30.6 16.5 24 21.5 Z" transform="rotate(10 24 21.5)" />
            <path d="M24 21.5 C18 16.5 20.7 10.5 24 8.0 C27.3 10.5 30 16.5 24 21.5 Z" transform="rotate(55 24 21.5)" />
            <path d="M24 21.5 C17.4 16.5 20.37 8.0 24 5.5 C27.63 8.0 30.6 16.5 24 21.5 Z" transform="rotate(100 24 21.5)" />
            <path d="M24 21.5 C18 16.5 20.7 10.5 24 8.0 C27.3 10.5 30 16.5 24 21.5 Z" transform="rotate(145 24 21.5)" />
            <path d="M24 21.5 C17.4 16.5 20.37 8.0 24 5.5 C27.63 8.0 30.6 16.5 24 21.5 Z" transform="rotate(190 24 21.5)" />
            <path d="M24 21.5 C18 16.5 20.7 10.5 24 8.0 C27.3 10.5 30 16.5 24 21.5 Z" transform="rotate(235 24 21.5)" />
            <path d="M24 21.5 C17.4 16.5 20.37 8.0 24 5.5 C27.63 8.0 30.6 16.5 24 21.5 Z" transform="rotate(280 24 21.5)" />
            <path d="M24 21.5 C18 16.5 20.7 10.5 24 8.0 C27.3 10.5 30 16.5 24 21.5 Z" transform="rotate(325 24 21.5)" />
          </g>
          <g stroke="#7a8d6f" strokeWidth="1" strokeLinecap="round" opacity=".55">
            <path d="M24 13.5 L24 8.5" transform="rotate(10 24 21.5)" />
            <path d="M24 13.5 L24 10.5" transform="rotate(55 24 21.5)" />
            <path d="M24 13.5 L24 8.5" transform="rotate(100 24 21.5)" />
            <path d="M24 13.5 L24 10.5" transform="rotate(145 24 21.5)" />
            <path d="M24 13.5 L24 8.5" transform="rotate(190 24 21.5)" />
            <path d="M24 13.5 L24 10.5" transform="rotate(235 24 21.5)" />
            <path d="M24 13.5 L24 8.5" transform="rotate(280 24 21.5)" />
            <path d="M24 13.5 L24 10.5" transform="rotate(325 24 21.5)" />
          </g>
          <circle cx="24" cy="21.5" r="6.2" fill="#7a8d6f" stroke="#2c3329" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
          <g fill="#e9b14a" stroke="#2c3329" strokeWidth="1">
            <circle cx="24" cy="21.5" r="1.9" />
            <circle cx="21.1" cy="20.1" r="1.9" />
            <circle cx="26.9" cy="20.1" r="1.9" />
            <circle cx="22.2" cy="24.0" r="1.9" />
            <circle cx="25.8" cy="24.0" r="1.9" />
            <circle cx="24" cy="18.4" r="1.9" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export function BadgePen({ className }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <style>{penStyle}</style>
      <path className="compact-pen-line" pathLength="1" d="M11.2 40.5 C13.6 39 15.4 42 18 40.6 S20.6 39.4 22.4 40.6" fill="none" stroke="#2c3329" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
      <g className="compact-pen">
        <g transform="translate(11.2 36.9) scale(.72) translate(-11.2 -36.9)">
          <g transform="rotate(45 26 22)">
            <rect x="19.5" y="1.5" width="13" height="8" rx="3" fill="#d8684e" stroke="#2c3329" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
            <rect x="19.5" y="9.5" width="13" height="23" fill="#f4f0e9" stroke="#2c3329" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M24 12 V30" stroke="#7a8d6f" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M19.5 32.5 H32.5 L26 43 Z" fill="#efd9c3" stroke="#2c3329" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M23.6 39.2 L26 43 L28.4 39.2 Z" fill="#2c3329" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export function BadgeAccess({ className }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <style>{accessStyle}</style>
      <circle cx="24" cy="24" r="20.5" fill="#d8684e" stroke="#2c3329" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
      <g className="compact-access-fig">
        <circle cx="24" cy="13" r="3.6" fill="#f4f0e9" stroke="#2c3329" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M13 19 C16.8 20.2 20.4 20.8 24 20.8 C27.6 20.8 31.2 20.2 35 19" fill="none" stroke="#2c3329" strokeWidth="4.6" strokeLinecap="round" />
        <path d="M24 21 V28.6 L19.6 37 M24 28.6 L28.4 37" fill="none" stroke="#2c3329" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 19 C16.8 20.2 20.4 20.8 24 20.8 C27.6 20.8 31.2 20.2 35 19" fill="none" stroke="#f4f0e9" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M24 21 V28.6 L19.6 37 M24 28.6 L28.4 37" fill="none" stroke="#f4f0e9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
