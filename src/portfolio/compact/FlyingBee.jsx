import React from 'react'

function BeeMark() {
  return (
    <svg viewBox="4 10 106 100" className="h-full w-full" aria-hidden="true" focusable="false">
      <g transform="rotate(-12 64 64)">
        <g className="compact-bee-wing-a">
          <ellipse cx="59" cy="40" rx="9.5" ry="15" transform="rotate(-22 59 40)" fill="#f4f0e9" stroke="#2c3329" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        </g>
        <path d="M88 64 Q98 68 88 72" fill="#2c3329" stroke="#2c3329" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        <ellipse cx="66" cy="68" rx="25" ry="22" fill="#e9b14a" stroke="#2c3329" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        <clipPath id="compact-bee-clip">
          <ellipse cx="66" cy="68" rx="25" ry="22" />
        </clipPath>
        <g clipPath="url(#compact-bee-clip)" fill="#2c3329">
          <rect x="60" y="40" width="7.5" height="56" />
          <rect x="74" y="40" width="7.5" height="56" />
        </g>
        <ellipse cx="66" cy="68" rx="25" ry="22" fill="none" stroke="#2c3329" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        <g className="compact-bee-wing-b">
          <ellipse cx="74" cy="41" rx="10" ry="15.5" transform="rotate(24 74 41)" fill="#f4f0e9" stroke="#2c3329" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        </g>
        <circle cx="42.5" cy="67" r="14" fill="#2c3329" />
        <path d="M36 56 C31 46 24 44 20 46 M42 54 C41 44 37 39 32 39" fill="none" stroke="#2c3329" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="19" cy="46.5" r="3" fill="#2c3329" />
        <circle cx="31.5" cy="38.5" r="3" fill="#2c3329" />
        <path d="M54 53 q5-3.5 9.5-2.5" stroke="#f4f0e9" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.75" />
      </g>
    </svg>
  )
}

function createPath() {
  const samples = []
  const push = (x, y) => {
    const prev = samples[samples.length - 1]
    const step = prev ? Math.hypot(x - prev.x, y - prev.y) : 0
    if (prev && step < 0.4) return
    samples.push({ x, y, d: (prev?.d || 0) + step })
  }
  const addCurve = (points) => {
    for (let i = 0; i < points.length - 1; i += 1) {
      const p0 = points[Math.max(0, i - 1)]
      const p1 = points[i]
      const p2 = points[i + 1]
      const p3 = points[Math.min(points.length - 1, i + 2)]
      const steps = 28
      for (let s = 0; s < steps; s += 1) {
        const t = s / steps
        const t2 = t * t
        const t3 = t2 * t
        push(
          0.5 * ((2 * p1.x) + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
          0.5 * ((2 * p1.y) + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
        )
      }
    }
    const last = points[points.length - 1]
    push(last.x, last.y)
  }
  return {
    addCurve,
    finish() {
      return { samples, length: samples[samples.length - 1]?.d || 1 }
    },
  }
}

function pointAlong(path, t) {
  const dist = Math.max(0, Math.min(1, t)) * path.length
  const samples = path.samples
  let lo = 1
  let hi = samples.length - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (samples[mid].d < dist) lo = mid + 1
    else hi = mid
  }
  const b = samples[lo]
  const a = samples[lo - 1]
  const span = b.d - a.d || 1
  const u = (dist - a.d) / span
  return {
    x: a.x + (b.x - a.x) * u,
    y: a.y + (b.y - a.y) * u,
  }
}

function cruisePose(vx, vy, faceRight) {
  const pitch = Math.atan2(vy, Math.abs(vx) + 12) * (180 / Math.PI)
  return {
    rotate: Math.max(-50, Math.min(64, pitch)),
    scaleX: faceRight ? -1 : 1,
    scaleY: 1,
  }
}

function cornerSpot(page, bee) {
  const card = document.querySelector('#compact-highlights li')
  if (!card || !page) return null
  const pageBox = page.getBoundingClientRect()
  const box = card.getBoundingClientRect()
  if (box.width < 4) return null
  const w = bee?.offsetWidth || 72
  return {
    x: box.left - pageBox.left + w * 0.13,
    y: box.top - pageBox.top - w * 0.25,
    rotate: -38,
  }
}

export default function FlyingBee({ paused }) {
  const beeRef = React.useRef(null)
  const pausedRef = React.useRef(paused)
  pausedRef.current = paused

  React.useEffect(() => {
    const bee = beeRef.current
    const page = bee?.closest('.compact-page')
    const section = document.getElementById('compact-highlights')
    if (!bee || !page || !section) return undefined

    let frame = 0
    let followFrame = 0
    let perched = false
    let started = false
    let flown = false
    let seen = false
    let faceRight = true
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    let tilt = null
    const LAND = { scaleX: -1, scaleY: 1 }

    const place = (x, y, pose, perched) => {
      const w = bee.offsetWidth || 72
      const h = bee.offsetHeight || 68
      bee.style.opacity = '1'
      bee.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0) rotate(${pose.rotate}deg) scale(${pose.scaleX}, ${pose.scaleY})`
      bee.classList.toggle('is-perched', perched)
    }

    const fly = (path, duration) => {
      const started = performance.now()
      let held = 0
      let heldFrom = 0
      faceRight = true
      tilt = null
      bee.classList.remove('is-perched')
      const tick = (now) => {
        if (pausedRef.current) {
          if (!heldFrom) heldFrom = now
          frame = window.requestAnimationFrame(tick)
          return
        }
        if (heldFrom) {
          held += now - heldFrom
          heldFrom = 0
        }
        const t = Math.min(1, (now - started - held) / duration)
        const spot = pointAlong(path, t)
        const ahead = pointAlong(path, Math.min(1, t + 0.03))
        const vx = ahead.x - spot.x
        const vy = ahead.y - spot.y
        if (vx > 10) faceRight = true
        else if (vx < -10) faceRight = false
        let pose = cruisePose(vx, vy, faceRight)
        tilt = tilt == null ? pose.rotate : tilt + (pose.rotate - tilt) * 0.22
        pose = { ...pose, rotate: tilt }
        if (t > 0.82) {
          const k = (t - 0.82) / 0.18
          const land = cornerSpot(page, bee)
          pose = {
            rotate: pose.rotate + ((land?.rotate ?? -38) - pose.rotate) * k,
            scaleX: LAND.scaleX,
            scaleY: 1,
          }
        }
        const tangent = Math.atan2(vy, vx)
        const bob = Math.sin((now - started) / 1400 * Math.PI * 2) * 7 * Math.min(1, t / 0.12) * (t > 0.82 ? (1 - t) / 0.18 : 1)
        const aim = t > 0.88 ? cornerSpot(page, bee) : null
        const x = aim ? spot.x + (aim.x - spot.x) * ((t - 0.88) / 0.12) : spot.x
        const y = aim ? spot.y + (aim.y - spot.y) * ((t - 0.88) / 0.12) : spot.y
        place(
          x + Math.cos(tangent + Math.PI / 2) * bob,
          y + Math.sin(tangent + Math.PI / 2) * bob,
          pose,
          false,
        )
        if (t < 1) {
          frame = window.requestAnimationFrame(tick)
        } else {
          flown = true
          perched = true
          settle()
        }
      }
      frame = window.requestAnimationFrame(tick)
    }

    const settle = () => {
      const land = cornerSpot(page, bee)
      if (!land) return
      place(land.x, land.y, { ...LAND, rotate: land.rotate }, true)
    }

    const hideBee = () => {
      window.cancelAnimationFrame(frame)
      window.cancelAnimationFrame(followFrame)
      if (!flown) started = false
      perched = false
      bee.style.opacity = '0'
      bee.classList.remove('is-perched')
    }

    const follow = () => {
      if (!desktopQuery.matches || !perched) return
      window.cancelAnimationFrame(followFrame)
      followFrame = window.requestAnimationFrame(settle)
    }

    const onScreenChange = () => {
      window.cancelAnimationFrame(followFrame)
      followFrame = window.requestAnimationFrame(() => {
        if (!desktopQuery.matches) {
          hideBee()
          return
        }
        if (flown) {
          perched = true
          settle()
          return
        }
        if (seen) begin()
      })
    }

    const begin = () => {
      if (started || !desktopQuery.matches) return
      const spot = cornerSpot(page, bee)
      if (!spot) return
      started = true
      const beeW = bee.offsetWidth || 72
      const fromX = -beeW * 0.35
      const span = Math.max(220, spot.x - fromX)
      const path = createPath()
      path.addCurve([
        { x: fromX, y: spot.y + 46 },
        { x: fromX + span * 0.55, y: spot.y - 56 },
        { x: spot.x, y: spot.y },
      ])
      const route = path.finish()
      fly(route, Math.max(900, (route.length / 560) * 1000))
    }

    const sectionInFull = () => {
      const box = section.getBoundingClientRect()
      const height = window.innerHeight
      if (box.height < 8) return false
      if (box.height <= height) return box.top >= -1 && box.bottom <= height + 1
      return box.top <= 1 && box.bottom >= height - 1
    }
    const observer = new IntersectionObserver(() => {
      seen = sectionInFull()
      if (seen) begin()
    }, { threshold: [0, 0.25, 0.5, 0.75, 1] })
    observer.observe(section)

    const card = section.querySelector('li')
    const watched = new ResizeObserver(follow)
    watched.observe(section)
    if (card) watched.observe(card)
    window.addEventListener('resize', follow)
    desktopQuery.addEventListener('change', onScreenChange)

    return () => {
      observer.disconnect()
      watched.disconnect()
      window.removeEventListener('resize', follow)
      desktopQuery.removeEventListener('change', onScreenChange)
      window.cancelAnimationFrame(frame)
      window.cancelAnimationFrame(followFrame)
      bee.style.opacity = '0'
    }
  }, [])

  return (
    <div ref={beeRef} className="compact-bee pointer-events-none absolute left-0 top-0 z-[35] hidden w-14 opacity-0 lg:block lg:w-[4.75rem]" aria-hidden="true">
      <BeeMark />
    </div>
  )
}
