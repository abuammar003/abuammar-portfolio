import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, lenisRef } from '../lib/motion'

// All page-level animation: smooth scroll, hero intro + parallax, reveals,
// stacked cards, count-up, magnetic buttons and the custom cursor.
// Everything runs inside one gsap.context so StrictMode / unmount cleans up fully.
export default function useSiteMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const qa = (s, c = root) => Array.from(c.querySelectorAll(s))
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = matchMedia('(hover:hover) and (pointer:fine)').matches
    const off = []
    const on = (t, e, f, o) => { t.addEventListener(e, f, o); off.push(() => t.removeEventListener(e, f, o)) }

    /* nav hides when scrolling down */
    const nav = document.getElementById('nav')
    let lastY = window.scrollY
    on(window, 'scroll', () => {
      const y = window.scrollY
      const menuOpen = document.getElementById('menu')?.classList.contains('open')
      nav?.classList.toggle('hide', y > lastY && y > 200 && !menuOpen)
      lastY = y
    }, { passive: true })

    const countUp = (el, animate) => {
      const end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0
      if (!animate) { el.textContent = end.toFixed(dec); return }
      const o = { v: 0 }
      gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = o.v.toFixed(dec) } })
    }

    if (reduce) {
      qa('[data-count]').forEach((el) => countUp(el, false))
      return () => off.forEach((f) => f())
    }

    let lenis = null
    let tickFn = null
    let mqTimer = null

    const ctx = gsap.context(() => {
      /* smooth scroll (desktop / mouse only) */
      if (!matchMedia('(pointer:coarse)').matches) {
        lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
        lenisRef.current = lenis
        lenis.on('scroll', ScrollTrigger.update)
        tickFn = (t) => lenis.raf(t * 1000)
        gsap.ticker.add(tickFn)
        gsap.ticker.lagSmoothing(0)
        on(document, 'click', (e) => {
          const a = e.target.closest?.('a[href^="#"]')
          if (!a) return
          const id = a.getAttribute('href')
          if (id.length < 2) return
          const el = document.querySelector(id)
          if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -70 }) }
        })
      }

      /* hero intro */
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.disc', { scale: 0.5, opacity: 0, duration: 1.4 }, 0)
        .from('.mega .w', { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.1)
        .from('.cutout', { y: 80, opacity: 0, duration: 1.3 }, 0.25)
        .from('.hero .pill,.roles li,.hero-left>p,.hero-left .btn,.badge', { y: 24, opacity: 0, duration: 1, stagger: 0.07 }, 0.6)
        .from('.nav .wrap', { y: -30, opacity: 0, duration: 1 }, 0.5)

      /* hero parallax */
      const hero = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.mega .l1', { xPercent: -10, ease: 'none', scrollTrigger: hero })
      gsap.to('.mega .l2', { xPercent: 10, ease: 'none', scrollTrigger: hero })
      gsap.to('.cutout', { yPercent: -5, ease: 'none', scrollTrigger: hero })
      gsap.to('.disc', { scale: 1.14, ease: 'none', scrollTrigger: hero })

      /* marquee speeds up with scroll velocity */
      const mq = gsap.to('#track', { xPercent: -50, ease: 'none', duration: 36, repeat: -1 })
      ScrollTrigger.create({
        onUpdate: (s) => {
          const v = s.getVelocity()
          gsap.to(mq, { timeScale: (v >= 0 ? 1 : -1) * (1 + Math.min(Math.abs(v) / 260, 5)), duration: 0.25, overwrite: true })
          clearTimeout(mqTimer)
          mqTimer = setTimeout(() => gsap.to(mq, { timeScale: 1, duration: 1.2 }), 120)
        },
      })

      /* heading word reveals + generic fade-ups */
      qa('[data-split]').forEach((h) => {
        gsap.from(qa('.sw>span', h), { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: h, start: 'top 88%' } })
      })
      qa('[data-rv]').forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } })
      })

      /* stacked sticky cards shrink as the next one arrives (desktop) */
      if (matchMedia('(min-width:1001px)').matches) {
        qa('.stack').forEach((stack) => {
          const cards = qa('.pcard', stack)
          cards.forEach((c, i) => {
            const next = cards[i + 1]
            if (!next) return
            gsap.to(c, { scale: 0.93, filter: 'brightness(.55)', ease: 'none', scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 22%', scrub: true } })
          })
        })
      }

      /* about statement lights up word by word + counters */
      gsap.set('.statement .wd', { opacity: 0.18 })
      gsap.to('.statement .wd', { opacity: 1, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: '#statement', start: 'top 80%', end: 'bottom 45%', scrub: true } })
      qa('[data-count]').forEach((el) => {
        ScrollTrigger.create({ trigger: '.stats', start: 'top 85%', once: true, onEnter: () => countUp(el, true) })
      })

      /* magnetic buttons + custom cursor (mouse only) */
      if (fine) {
        qa('[data-magnet]').forEach((b) => {
          const xt = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' })
          const yt = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' })
          on(b, 'pointermove', (e) => {
            const r = b.getBoundingClientRect()
            xt((e.clientX - r.left - r.width / 2) * 0.28)
            yt((e.clientY - r.top - r.height / 2) * 0.28)
          })
          on(b, 'pointerleave', () => { xt(0); yt(0) })
        })
        const cur = document.getElementById('cur'), dot = document.getElementById('dot')
        if (cur && dot) {
          const cx = gsap.quickTo(cur, 'x', { duration: 0.45, ease: 'power3' })
          const cy = gsap.quickTo(cur, 'y', { duration: 0.45, ease: 'power3' })
          const dx = gsap.quickTo(dot, 'x', { duration: 0.08 })
          const dy = gsap.quickTo(dot, 'y', { duration: 0.08 })
          on(window, 'pointermove', (e) => { cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY) })
          qa('[data-cursor]').forEach((f) => {
            on(f, 'pointerenter', () => cur.classList.add('big'))
            on(f, 'pointerleave', () => cur.classList.remove('big'))
          })
        }
      }
    }, root)

    const refresh = () => ScrollTrigger.refresh()
    on(window, 'load', refresh)
    if (document.fonts?.ready) document.fonts.ready.then(refresh)

    return () => {
      clearTimeout(mqTimer)
      off.forEach((f) => f())
      ctx.revert()
      if (tickFn) gsap.ticker.remove(tickFn)
      if (lenis) { lenis.destroy(); lenisRef.current = null }
    }
  }, [rootRef])
}
