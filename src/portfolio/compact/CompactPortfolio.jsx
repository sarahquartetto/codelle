import React from 'react'
import emailjs from '@emailjs/browser'
import projects from '../../projectData.js'
import sarahImg from '../../assets/SarahNew.jpg'
import { BadgeAccess, BadgeEdelweiss, BadgePen } from './BadgeIcons'
import iconeMessageEnvoye from '../../assets/contact/compact-message-envoye.svg'
import iconeMessageErreur from '../../assets/contact/compact-message-erreur.svg'
import { useLanguage } from '../../contexts/LanguageContext'
import Layout from '../Layout'
import FlyingBee from './FlyingBee'

const TONE = {
  ink: 'text-[#2c3329]',
  inkBold: 'text-[#2c3329]',
  coral: 'text-[#2c3329]',
  mission: 'text-[#2c3329]',
  green: 'text-[#2c3329]',
}

const BADGE_ICONS = [BadgeEdelweiss, BadgePen, BadgeAccess]

function ProjectsArrow() {
  return (
    <svg viewBox="4 -10 130 120" className="h-[3.25rem] w-[3.5rem] shrink-0 translate-y-5 sm:h-[3.85rem] sm:w-[4.15rem] sm:translate-y-7" aria-hidden="true">
      <g transform="translate(2.6 2.6)">
        <path d="M106 18 C82 8 54 10 45 28 C36 48 66 60 71 41 C75 24 47 21 36 38 C27 52 25 68 25 83" fill="none" stroke="#2c3329" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 80 Q25 78 34 80 Q30 89 25 96 Q20 89 16 80 Z" fill="#2c3329" stroke="#2c3329" strokeWidth="5" strokeLinejoin="round" />
      </g>
      <path d="M106 18 C82 8 54 10 45 28 C36 48 66 60 71 41 C75 24 47 21 36 38 C27 52 25 68 25 83" fill="none" stroke="#2c3329" strokeWidth="10.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 80 Q25 78 34 80 Q30 89 25 96 Q20 89 16 80 Z" fill="#2c3329" stroke="#2c3329" strokeWidth="5" strokeLinejoin="round" />
      <path d="M106 18 C82 8 54 10 45 28 C36 48 66 60 71 41 C75 24 47 21 36 38 C27 52 25 68 25 83" fill="none" stroke="#e9b149" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 80 Q25 78 34 80 Q30 89 25 96 Q20 89 16 80 Z" fill="#e9b149" stroke="#e9b149" strokeWidth="0.5" strokeLinejoin="round" transform="translate(25 86) scale(.72) translate(-25 -86)" />
    </svg>
  )
}

function scrollTo(selector) {
  document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
}

function ContactMobileMark({ className }) {
  return (
    <svg viewBox="0 0 52 52" className={className} aria-hidden="true">
      <circle cx="27.5" cy="27.5" r="22.5" fill="#2c3329" />
      <circle cx="25" cy="25" r="22.5" fill="#f4f0e9" stroke="#2c3329" strokeWidth="1.73" />
      <g transform="translate(9.2 8.6) scale(.88)">
        <rect x="3.5" y="8" width="29" height="21" rx="3.5" fill="#f4f0e9" stroke="#2c3329" strokeWidth="1.97" strokeLinejoin="round" />
        <path d="M5 10 L18 19.5 L31 10" fill="#c2513a" stroke="#2c3329" strokeWidth="1.97" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

function CompactHeader() {
  const { t, language, toggleLanguage } = useLanguage()

  const choose = (code) => {
    if (code !== language) toggleLanguage()
  }

  return (
    <header className="relative z-20">
      <div className="bg-[#c2513a]">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-5 py-1.5 sm:px-8 sm:py-2">
        <div className="justify-self-start">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={language === 'fr' ? 'EN, English' : 'FR, Français'}
            className="rounded-full border-[1.5px] border-black bg-[#f7f3ec] px-3 py-1.5 text-xs font-bold text-[#2c3329] sm:hidden"
          >
            {language === 'fr' ? 'EN' : 'FR'}
          </button>
          <div className="hidden items-center gap-1 rounded-full border-[1.5px] border-black bg-[#f7f3ec] p-1 sm:inline-flex" role="group" aria-label={language === 'fr' ? 'Langue' : 'Language'}>
            <button type="button" onClick={() => choose('fr')} aria-pressed={language === 'fr'} aria-label="Français" className={language === 'fr' ? 'rounded-full bg-[#2c3329] px-2.5 py-1 text-xs font-bold text-white' : 'rounded-full px-2.5 py-1 text-xs font-bold text-[#2c3329]'}>
              FR
            </button>
            <button type="button" onClick={() => choose('en')} aria-pressed={language === 'en'} aria-label="English" className={language === 'en' ? 'rounded-full bg-[#2c3329] px-2.5 py-1 text-xs font-bold text-white' : 'rounded-full px-2.5 py-1 text-xs font-bold text-[#2c3329]'}>
              EN
            </button>
          </div>
        </div>

        <div className="w-[8rem] justify-self-center sm:w-[9.75rem]">
          <span className="compact-wordmark-stroke block w-full">
          <span className="compact-wordmark block w-full" role="img" aria-label="codelle">
            <img
              src="/codelle-logo-degrade-corail.png"
              alt=""
              width="2172"
              height="724"
            />
          </span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => scrollTo('#contact')}
          aria-label={t.nav.contact}
          className="inline-flex items-center justify-self-end text-[#2c3329] sm:rounded-full sm:border-[1.5px] sm:border-black sm:bg-[#f7f3ec] sm:px-4 sm:py-1.5 sm:text-sm sm:font-bold sm:transition-colors sm:hover:bg-white"
        >
          <span className="hidden sm:inline">{t.nav.contact}</span>
          <ContactMobileMark className="h-10 w-10 sm:hidden" />
        </button>
      </div>
      </div>
      <svg className="-mt-px block h-10 w-full sm:h-12" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#c2513a" d="M0 30C180 6 320 56 520 42C760 24 920 58 1120 40C1280 28 1360 36 1440 46V0H0Z" />
      </svg>
    </header>
  )
}

function ProjectCard({ project, featured, showCopy = false, decorative = false }) {
  const { t, language } = useLanguage()
  const title = project?.title?.[language] ?? project?.title?.en
  const description = project?.description?.[language] ?? project?.description?.en
  const image = project.image
  const imagePosition = project.imagePosition || 'center top'
  const linked = Boolean(project.demo) && !decorative
  const Frame = linked ? 'a' : 'div'

  return (
    <Frame
      className={`group block overflow-hidden rounded-[1.35rem] border-[1.5px] border-[#2c3329] bg-[#d9e3c6] text-inherit no-underline shadow-[0_22px_50px_-28px_rgba(44,51,41,0.28)] ${featured ? 'cursor-pointer' : ''}`}
      {...(linked ? { href: project.demo, target: '_blank', rel: 'noopener noreferrer', tabIndex: featured ? undefined : -1 } : {})}
    >
      <div className={`bg-[#d9e3c6] px-4 pt-4 ${featured ? '' : 'pb-4'}`}>
        <div className="overflow-hidden rounded-xl border-[1.5px] border-[#2c3329] bg-[#fbf8f4]">
          <div className="flex h-7 items-center gap-1.5 border-b border-[#2c3329] px-3" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[#5a463c] bg-[#c2513a]" />
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[#5a463c] bg-[#e4c4a4]" />
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[#5a463c] bg-[#7a8d6f]" />
          </div>
          <div className="relative aspect-[16/11] overflow-hidden">
            {image && (
              <img
                src={image}
                alt={featured ? title : ''}
                className="h-full w-full object-cover"
                style={{ objectPosition: imagePosition }}
              />
            )}
          </div>
        </div>
      </div>
      {(featured || showCopy) && (
        <div className="space-y-3 bg-[#d9e3c6] px-6 pb-7 pt-4 sm:px-7">
          <h3 className="compact-display compact-display-firm text-2xl text-[#2c3329]">{title}</h3>
          <p className="leading-relaxed text-[#2c3329]">{description}</p>
          {project.tags?.length > 0 && (
            <ul className="flex flex-wrap items-center gap-2">
              {project.tags.map((tech) => (
                <li key={tech} className="rounded-full bg-[#eef2e8] px-3 py-1 text-sm text-[#4f5c48]">
                  {t.compact.tags[tech] || tech}
                </li>
              ))}
            </ul>
          )}
          {linked && <span className="sr-only"> — {t.compact.opensNewTab}</span>}
        </div>
      )}
    </Frame>
  )
}

const MOBILE_CARD_GAP = 12
const MOBILE_CARD_PEEK = 28

function cardPlacement(rel, slideWidth, viewportWidth) {
  const distance = Math.abs(rel)
  const sign = rel < 0 ? -1 : 1
  const mobile = viewportWidth < 640
  const focusLeft = mobile ? 0 : Math.max(0, (viewportWidth - slideWidth) / 2)
  const center = focusLeft + slideWidth / 2
  const margin = focusLeft
  const wide = viewportWidth >= 640 && margin > 48
  const hiddenRatio = 0.18
  const sideVisual = wide ? Math.min(slideWidth * 0.62, margin / (1 - hiddenRatio)) : slideWidth
  const tuck = wide ? sideVisual * hiddenRatio : 0
  const leftEdge = wide
    ? Math.max(0, focusLeft + tuck - sideVisual)
    : focusLeft - slideWidth - (mobile ? MOBILE_CARD_GAP : 0)
  const step = center - (leftEdge + sideVisual / 2)
  const visualCenter = center + sign * distance * (step || slideWidth)
  const scale = wide ? (distance >= 1 ? sideVisual / slideWidth : 1 - (1 - sideVisual / slideWidth) * distance) : 1
  let opacity = 1
  if (wide) {
    if (distance >= 1.45) opacity = 0
    else if (distance >= 1) opacity = 0.66 * (1 - (distance - 1) / 0.45)
    else opacity = 1 - 0.34 * distance
  }
  return {
    x: visualCenter - center,
    y: wide ? Math.min(distance, 1) * 32 : 0,
    scale,
    opacity,
    zIndex: 28 - Math.round(Math.min(distance, 2) * 9),
    focused: distance < 0.45,
    left: focusLeft,
  }
}

function ProjectCarousel() {
  const { t, language } = useLanguage()
  const viewportRef = React.useRef(null)
  const indexRef = React.useRef(0)
  const offsetRef = React.useRef(0)
  const strideRef = React.useRef(1)
  const slideWidthRef = React.useRef(0)
  const gapRef = React.useRef(28)
  const smoothRef = React.useRef(false)
  const animatingRef = React.useRef(false)
  const animToken = React.useRef(0)
  const settleTimer = React.useRef(0)
  const reduceRef = React.useRef(false)
  const [frame, setFrame] = React.useState({
    index: 0,
    offset: 0,
    smooth: false,
    slideWidth: 0,
    gap: 28,
    stride: 1,
    viewportWidth: 0,
  })

  const count = projects.length

  const publish = React.useCallback((smooth) => {
    smoothRef.current = smooth
    const viewportWidth = viewportRef.current?.clientWidth || 0
    setFrame({
      index: indexRef.current,
      offset: offsetRef.current,
      smooth,
      slideWidth: slideWidthRef.current,
      gap: gapRef.current,
      stride: strideRef.current,
      viewportWidth,
    })
  }, [])

  const measure = React.useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const width = viewport.clientWidth
    const wide = width >= 640
    const slide = wide
      ? Math.min(40 * 16, width * 0.72)
      : Math.max(220, width - MOBILE_CARD_PEEK - MOBILE_CARD_GAP)
    const gap = wide ? 28 : MOBILE_CARD_GAP
    slideWidthRef.current = slide
    gapRef.current = gap
    strideRef.current = slide + gap
    publish(smoothRef.current)
  }, [publish])

  React.useLayoutEffect(() => {
    reduceRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    measure()
    const viewport = viewportRef.current
    if (!viewport) return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [measure])

  const commitShift = React.useCallback((shift) => {
    if (!shift) return
    indexRef.current = (indexRef.current + shift + count) % count
    offsetRef.current = 0
    animatingRef.current = false
    publish(false)
  }, [count, publish])

  const animateTo = React.useCallback((target) => {
    const token = animToken.current + 1
    animToken.current = token
    animatingRef.current = true
    const start = () => {
      if (token !== animToken.current) return
      offsetRef.current = target
      publish(true)
    }
    if (smoothRef.current) start()
    else {
      publish(true)
      window.requestAnimationFrame(start)
    }
  }, [publish])

  const settle = React.useCallback(() => {
    const stride = strideRef.current
    const offset = offsetRef.current
    if (!stride) return
    const threshold = Math.min(72, stride * 0.16)
    if (Math.abs(offset) < 1) {
      offsetRef.current = 0
      animatingRef.current = false
      publish(false)
      return
    }
    if (reduceRef.current) {
      if (offset <= -threshold) commitShift(1)
      else if (offset >= threshold) commitShift(-1)
      else {
        offsetRef.current = 0
        publish(false)
      }
      return
    }
    if (offset <= -threshold) animateTo(-stride)
    else if (offset >= threshold) animateTo(stride)
    else animateTo(0)
  }, [animateTo, commitShift, publish])

  const scheduleSettle = React.useCallback(() => {
    window.clearTimeout(settleTimer.current)
    settleTimer.current = window.setTimeout(settle, 90)
  }, [settle])

  const applyDelta = React.useCallback((delta) => {
    animToken.current += 1
    animatingRef.current = false
    window.clearTimeout(settleTimer.current)
    let offset = offsetRef.current - delta
    const stride = strideRef.current || 1
    let shift = 0
    while (offset <= -stride) {
      offset += stride
      shift += 1
    }
    while (offset >= stride) {
      offset -= stride
      shift -= 1
    }
    if (shift) indexRef.current = (indexRef.current + shift + count) % count
    offsetRef.current = offset
    publish(false)
    scheduleSettle()
  }, [count, publish, scheduleSettle])

  const go = React.useCallback((direction) => {
    if (animatingRef.current) return
    const stride = strideRef.current
    if (!stride || reduceRef.current) {
      commitShift(direction)
      return
    }
    window.clearTimeout(settleTimer.current)
    animateTo(direction > 0 ? -stride : stride)
  }, [animateTo, commitShift])

  const onTrackTransitionEnd = (event) => {
    if (event.propertyName !== 'transform' || event.target !== event.currentTarget) return
    const stride = strideRef.current
    const offset = offsetRef.current
    if (!stride) return
    if (Math.abs(Math.abs(offset) - stride) < 2) commitShift(offset < 0 ? 1 : -1)
    else animatingRef.current = false
  }

  React.useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport || count < 2) return undefined

    const onWheel = (event) => {
      const absX = Math.abs(event.deltaX)
      const absY = Math.abs(event.deltaY)
      if (absX <= absY || absX < 1) return
      event.preventDefault()
      let delta = event.deltaX
      if (event.deltaMode === 1) delta *= 16
      if (event.deltaMode === 2) delta *= viewport.clientWidth
      applyDelta(delta)
    }

    let originX = 0
    let originY = 0
    let lastX = 0
    let tracking = false
    let horizontalLock = false
    let suppressClick = false

    const onTouchStart = (event) => {
      if (event.touches.length !== 1) return
      originX = lastX = event.touches[0].clientX
      originY = event.touches[0].clientY
      tracking = true
      horizontalLock = false
    }
    const onTouchMove = (event) => {
      if (!tracking || event.touches.length !== 1) return
      const x = event.touches[0].clientX
      const y = event.touches[0].clientY
      if (!horizontalLock) {
        const dx = Math.abs(x - originX)
        const dy = Math.abs(y - originY)
        if (dx < 8 && dy < 8) return
        if (dy > dx) {
          tracking = false
          return
        }
        horizontalLock = true
      }
      event.preventDefault()
      applyDelta(lastX - x)
      lastX = x
    }
    const onTouchEnd = () => {
      if (!horizontalLock) {
        tracking = false
        return
      }
      tracking = false
      horizontalLock = false
      suppressClick = true
      window.setTimeout(() => {
        suppressClick = false
      }, 500)
      window.clearTimeout(settleTimer.current)
      settle()
    }
    const onClickCapture = (event) => {
      if (!suppressClick) return
      suppressClick = false
      event.preventDefault()
      event.stopPropagation()
    }

    viewport.addEventListener('wheel', onWheel, { passive: false })
    viewport.addEventListener('touchstart', onTouchStart, { passive: true })
    viewport.addEventListener('touchmove', onTouchMove, { passive: false })
    viewport.addEventListener('touchend', onTouchEnd)
    viewport.addEventListener('click', onClickCapture, true)

    return () => {
      viewport.removeEventListener('wheel', onWheel)
      viewport.removeEventListener('touchstart', onTouchStart)
      viewport.removeEventListener('touchmove', onTouchMove)
      viewport.removeEventListener('touchend', onTouchEnd)
      viewport.removeEventListener('click', onClickCapture, true)
      window.clearTimeout(settleTimer.current)
    }
  }, [applyDelta, count, settle])

  const { index, offset, smooth, slideWidth, stride, viewportWidth } = frame
  const mid = count > 1 ? 2 : 0
  const slots = Array.from({ length: count > 1 ? 5 : 1 }, (_, slot) => (
    projects[(index + (slot - mid) + count * 8) % count]
  ))
  let nearest = mid
  if (stride && slots.length > 1) {
    let bestDist = Infinity
    slots.forEach((_, slot) => {
      const dist = Math.abs((slot - mid) + offset / stride)
      if (dist < bestDist) {
        bestDist = dist
        nearest = slot
      }
    })
  }

  const slideLabel = (project) => {
    const position = projects.findIndex((item) => item.slug === project.slug) + 1
    return t.compact.projectStatus
      .replace('{current}', String(position))
      .replace('{total}', String(count))
  }

  return (
    <div className="mt-8 sm:mt-12">
      <div className="relative mx-auto mt-6 max-w-6xl pl-5 pr-0 sm:px-8">
        <div
          ref={viewportRef}
          className="relative overflow-hidden overscroll-x-contain touch-pan-y"
          role="region"
          aria-roledescription="carousel"
          aria-label={t.compact.projectsLabel}
        >
          <div inert="" aria-hidden="true" className="pointer-events-none invisible grid" style={{ width: slideWidth || '100%' }}>
            {projects.map((project) => (
              <div key={project.slug} className="col-start-1 row-start-1">
                <ProjectCard project={project} featured decorative />
              </div>
            ))}
          </div>
          {slideWidth > 0 && slots.map((project, slot) => {
            const rel = (slot - mid) + (stride ? offset / stride : 0)
            const place = cardPlacement(rel, slideWidth, viewportWidth)
            const active = slot === nearest
            return (
              <div
                key={slot}
                role={active ? 'group' : undefined}
                aria-roledescription={active ? 'slide' : undefined}
                aria-label={active ? slideLabel(project) : undefined}
                aria-hidden={active ? undefined : true}
                className={`absolute top-0 ${active ? '' : 'pointer-events-none'} ${smooth ? 'carousel-slide is-smooth' : ''}`}
                style={{
                  left: place.left,
                  width: slideWidth,
                  opacity: place.opacity,
                  zIndex: place.zIndex,
                  transform: `translate3d(${place.x}px, ${place.y}px, 0) scale(${place.scale})`,
                  transformOrigin: 'center top',
                }}
                onTransitionEnd={onTrackTransitionEnd}
              >
                <ProjectCard project={project} featured={place.focused} />
              </div>
            )
          })}

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t.compact.prevProject}
                className="absolute left-3 top-[calc(28%+12px)] z-40 hidden h-16 w-16 items-center justify-center sm:left-8 sm:flex"
              >
                <img src="/fleche-carrousel-gauche.svg" alt="" className="h-full w-full" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t.compact.nextProject}
                className="absolute right-3 top-[calc(28%+12px)] z-40 hidden h-16 w-16 items-center justify-center sm:right-8 sm:flex"
              >
                <img src="/fleche-carrousel-droite.svg" alt="" className="h-full w-full" />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="relative z-20 mt-4 text-center">
        {count > 1 && (
          <div className="mt-2 flex items-center justify-center gap-1">
            {projects.map((project, dotIndex) => {
              const selected = dotIndex === index && Math.abs(offset) < 8
              return (
                <button
                  key={project.slug}
                  type="button"
                  aria-label={project.title?.[language] ?? project.title?.en}
                  aria-current={selected ? 'true' : undefined}
                  onClick={() => {
                    if (dotIndex === indexRef.current) return
                    const forward = (dotIndex - indexRef.current + count) % count
                    const backward = (indexRef.current - dotIndex + count) % count
                    go(forward <= backward ? 1 : -1)
                  }}
                  className="inline-flex h-6 w-6 items-center justify-center"
                >
                  <span className={selected ? 'h-2 w-6 rounded-full bg-[#3c5340]' : 'h-2 w-2 rounded-full bg-[#5d6b54]'} />
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

function HeroLines({ t }) {
  return t.compact.headline.map((line) => {
    const parts = line.parts || [{ text: line.text, tone: line.tone }]
    return (
      <span key={parts.map((part) => part.text).join('')} className="block whitespace-nowrap">
        {parts.map((part) => (
          <span key={part.text} className={TONE[part.tone] || TONE.ink}>
            {part.text}
          </span>
        ))}
      </span>
    )
  })
}

function CompactHero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="relative pb-8 sm:pb-10">
      <div className="relative">
        <div className="mx-auto flex max-w-6xl flex-col px-5 pt-8 sm:px-8 sm:pt-14">
          <h1 id="compact-hero-title" className="compact-milk relative z-[60] text-left text-[clamp(1.32rem,3.1vw,2.95rem)] leading-[1.35] text-[#2c3329] sm:leading-[1.25]">
            <HeroLines t={t} />
          </h1>
          <div className="mt-3 flex items-end justify-end gap-2 self-end sm:mt-4">
            <ProjectsArrow />
            <h2 className="compact-baltime m-0 whitespace-nowrap text-[2rem] text-[#2c3329] sm:text-[2.35rem]">
              {t.compact.projectsLabel}
            </h2>
          </div>
        </div>
        <ProjectCarousel />
      </div>
    </section>
  )
}

function CompactHighlights({ paused, onTogglePause }) {
  const { t } = useLanguage()

  return (
    <section id="compact-highlights" className="relative bg-[#c2513a] pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pb-20 lg:pt-10">
      <h2 className="sr-only">{t.compact.strengthsLabel}</h2>
      <div className="lg:pr-[19rem] xl:pr-[13rem] 2xl:pr-6">
        <ul className="mx-auto grid w-full max-w-[64rem] grid-cols-1 gap-4 px-5 sm:gap-5 sm:px-8 lg:grid-cols-3">
          {t.compact.badges.map((badge, index) => {
            const Icon = BADGE_ICONS[index]
            return (
            <li
              key={badge.title}
              className="flex flex-col gap-3 rounded-2xl border-[1.5px] border-black bg-white px-5 py-5 sm:px-6 sm:py-6"
            >
              <Icon className="h-12 w-12 shrink-0 sm:h-16 sm:w-16" />
              <div>
                <h3 className="m-0 font-[inherit] text-lg font-bold leading-snug text-[#2c3329]">{badge.title}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#5c6556]">{badge.text}</p>
              </div>
            </li>
            )
          })}
        </ul>
      </div>
      <button
        type="button"
        aria-pressed={paused}
        aria-label={paused ? t.compact.motionStart : t.compact.motionStop}
        onClick={onTogglePause}
        className="absolute bottom-4 right-4 z-30 h-12 w-12 sm:bottom-5 sm:right-6"
      >
        <img
          src={paused ? '/bouton-start.svg' : '/bouton-pause.svg'}
          alt=""
          className="h-full w-full"
        />
      </button>
      <div id="compact-portrait" className="absolute right-16 top-0 z-20 -translate-y-[calc(33.333%+6.3rem)] sm:right-20 sm:-translate-y-[calc(33.333%+9.1rem)] lg:-translate-y-[calc(33.333%+10.5rem)] xl:right-28">
        <div className="compact-photo-orange rounded-full">
          <div className="compact-photo-ring flex h-48 w-48 items-center justify-center rounded-full lg:h-[17rem] lg:w-[17rem]">
            <img
              src={sarahImg}
              alt="Sarah Quartetto"
              className="aspect-square h-auto w-full rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function CompactContact() {
  const { t } = useLanguage()
  const [formData, setFormData] = React.useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSuccess, setIsSuccess] = React.useState(false)
  const [submitError, setSubmitError] = React.useState(false)
  const successRef = React.useRef(null)
  const [fieldErrors, setFieldErrors] = React.useState({})
  const focusField = React.useRef(null)

  const fieldMessage = {
    name: t.compact.formNameError,
    email: t.compact.formEmailError,
    emailInvalid: t.compact.formEmailInvalid,
    message: t.compact.formMessageError,
  }

  React.useEffect(() => {
    if (!focusField.current) return
    document.getElementById(focusField.current)?.focus()
    focusField.current = null
  }, [fieldErrors])

  React.useEffect(() => {
    if (isSuccess) successRef.current?.focus()
  }, [isSuccess])

  const updateField = (key, value) => {
    setFormData((current) => ({ ...current, [key]: value }))
    setFieldErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const next = {}
    if (!formData.name.trim()) next.name = 'name'
    if (!formData.email.trim()) next.email = 'email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) next.email = 'emailInvalid'
    if (!formData.message.trim()) next.message = 'message'
    setFieldErrors(next)
    const firstInvalid = ['name', 'email', 'message'].find((key) => next[key])
    if (firstInvalid) {
      focusField.current = firstInvalid === 'name' ? 'compact-name' : firstInvalid === 'email' ? 'compact-email' : 'compact-message'
      return
    }

    setIsSubmitting(true)
    setSubmitError(false)

    try {
      await emailjs.send(
        'service_o2agbrt',
        'template_fhccxqj',
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          reply_to: formData.email,
        },
        '2mm7OhtfSAG2NfBqO'
      )

      setIsSuccess(true)
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('Error sending email:', error)
      setSubmitError(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-[#6a7860] bg-white px-3 py-2.5 text-base text-[#2c3329] placeholder:text-[#5c6556]'

  return (
    <div>
      <div id="contact" className="scroll-mt-8 overflow-hidden rounded-[1.6rem] border-2 border-[#e9b14a] bg-white shadow-[0_18px_40px_-28px_rgba(44,51,41,0.28)]">
        <div className="compact-form-title-wrap px-5 py-6 sm:px-7 sm:py-7">
          <h2 className="compact-milk compact-form-title leading-snug text-[#2c3329]">
            {t.compact.formTitleBefore}
            <span>{t.compact.formTitleEm}</span>
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[#2c3329]">{t.compact.formLead}</p>

          {isSuccess ? (
          <div ref={successRef} tabIndex={-1} className="mt-6 rounded-xl bg-white px-4 py-8 text-center" role="status">
            <img src={iconeMessageEnvoye} alt="" className="mx-auto mb-3 h-14 w-14" />
            <p className="font-medium text-ink">{t.contact.success}</p>
            <p className="mt-1 text-sm text-ink-muted">{t.contact.thankYou}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <p className="text-sm text-[#5c6556]">
              <span className="text-[#c2513a]" aria-hidden="true">* </span>
              {t.compact.formRequired}
            </p>
            <div>
              <label htmlFor="compact-name" className="mb-1.5 block text-sm font-bold text-[#2c3329]">
                {t.contact.yourName}
                <span className="text-[#c2513a]" aria-hidden="true"> *</span>
              </label>
              <input
                id="compact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={formData.name}
                aria-invalid={fieldErrors.name ? 'true' : 'false'}
                aria-describedby={fieldErrors.name ? 'compact-name-error' : undefined}
                onChange={(event) => updateField('name', event.target.value)}
                className={`${inputClass} ${fieldErrors.name ? 'border-[#8f3a28]' : ''}`}
              />
              {fieldErrors.name && (
                <p id="compact-name-error" className="mt-1.5 text-sm text-[#8f3a28]">{fieldMessage[fieldErrors.name]}</p>
              )}
            </div>
            <div>
              <label htmlFor="compact-email" className="mb-1.5 block text-sm font-bold text-[#2c3329]">
                {t.compact.formEmailLabel}
                <span className="text-[#c2513a]" aria-hidden="true"> *</span>
              </label>
              <input
                id="compact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={formData.email}
                aria-invalid={fieldErrors.email ? 'true' : 'false'}
                aria-describedby={fieldErrors.email ? 'compact-email-error' : undefined}
                onChange={(event) => updateField('email', event.target.value)}
                className={`${inputClass} ${fieldErrors.email ? 'border-[#8f3a28]' : ''}`}
              />
              {fieldErrors.email && (
                <p id="compact-email-error" className="mt-1.5 text-sm text-[#8f3a28]">{fieldMessage[fieldErrors.email]}</p>
              )}
            </div>
            <div>
              <label htmlFor="compact-message" className="mb-1.5 block text-sm font-bold text-[#2c3329]">
                {t.contact.projectDetails}
                <span className="text-[#c2513a]" aria-hidden="true"> *</span>
              </label>
              <textarea
                id="compact-message"
                name="message"
                rows="4"
                required
                value={formData.message}
                aria-invalid={fieldErrors.message ? 'true' : 'false'}
                aria-describedby={fieldErrors.message ? 'compact-message-error' : undefined}
                onChange={(event) => updateField('message', event.target.value)}
                className={`${inputClass} resize-y ${fieldErrors.message ? 'border-[#8f3a28]' : ''}`}
              />
              {fieldErrors.message && (
                <p id="compact-message-error" className="mt-1.5 text-sm text-[#8f3a28]">{fieldMessage[fieldErrors.message]}</p>
              )}
            </div>
            {submitError && (
              <div className="rounded-xl bg-white px-4 py-4 text-center" role="alert">
                <img src={iconeMessageErreur} alt="" className="mx-auto mb-2 h-12 w-12" />
                <p className="text-sm font-medium text-ink">{t.contact.error}</p>
              </div>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center rounded-full border-2 border-[#e9b14a] bg-[#c2513a] px-4 py-3 text-base font-bold text-white transition hover:bg-[#a3412e] disabled:opacity-60"
            >
              {isSubmitting ? t.contact.sending : t.contact.send}
            </button>
          </form>
        )}
        </div>
      </div>
      <p className="mt-4 text-center text-lg leading-relaxed text-[#2c3329]">
        {t.compact.formDirect}{' '}
        <a href="mailto:sarah@codelle.ch" className="font-bold underline-offset-4 hover:underline focus-visible:underline hover:text-[#c2513a]">
          sarah@codelle.ch
        </a>
      </p>
    </div>
  )
}

function CompactStudio() {
  const { t } = useLanguage()

  return (
    <section id="about" className="scroll-mt-8 bg-[#d9e3c6] pb-16 pt-6 sm:pb-20 sm:pt-8 lg:pb-24 lg:pt-10">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:gap-16">
        <div>
          <p className="compact-baltime text-[1.85rem] text-[#2c3329] sm:text-[2.15rem]">
            {t.compact.aboutEyebrow}
          </p>
          <h2 className="compact-milk mt-5 text-[1.85rem] leading-snug text-[#2c3329] sm:text-[2.15rem]">
            {t.compact.aboutTitle.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h2>
          <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-[#2c3329]">
            {t.compact.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <CompactContact />
      </div>
    </section>
  )
}

export default function CompactPortfolio() {
  const { t } = useLanguage()
  const [paused, setPaused] = React.useState(false)

  return (
    <Layout showSayHi={false} showLanguage={false} showBlobs={false}>
      <div className={`compact-page relative ${paused ? 'is-paused' : ''}`}>
        <div className="hero-section">
          <CompactHeader />
          <CompactHero />
          <svg id="compact-highlights-wave" className="-mb-px block h-40 w-full sm:h-52 lg:h-60" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#c2513a" d="M0 150C520 190 900 10 1440 80V220H0Z" />
          </svg>
        </div>
        <CompactHighlights paused={paused} onTogglePause={() => setPaused((current) => !current)} />
        <svg className="-mb-px block h-28 w-full bg-[#c2513a] sm:h-36" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#d9e3c6" d="M0 58C220 118 300 2 560 42C820 82 900 0 1140 52C1320 92 1380 18 1440 48V120H0Z" />
        </svg>
        <CompactStudio />
        <footer className="bg-[#d9e3c6] text-[#f4f1ea]">
          <svg className="block h-14 w-full sm:h-16" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#2c3329" d="M0 34C180 58 320 8 520 22C760 40 920 6 1120 24C1280 36 1360 28 1440 18V64H0Z" />
          </svg>
          <div className="bg-[#2c3329] px-5 pb-10 pt-2 sm:px-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
              <img
                src="/favicon-codelle.png?v=3"
                alt=""
                aria-hidden="true"
                className="mb-4 h-10 w-10 rounded-xl object-cover sm:h-12 sm:w-12"
              />
              <p className="text-sm tracking-wide">
                © {new Date().getFullYear()} codelle. {t.footer.copyright}
              </p>
              <div className="mt-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-3 py-1 text-sm">
                  🇨🇭 {t.footer.swissMade}
                </span>
              </div>
            </div>
          </div>
        </footer>
        <FlyingBee paused={paused} />
      </div>
    </Layout>
  )
}
