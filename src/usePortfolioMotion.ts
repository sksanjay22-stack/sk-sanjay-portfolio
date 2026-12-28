import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePortfolioMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const stage = document.querySelector<HTMLElement>('.stage')!
      const portrait = stage.querySelector<HTMLElement>('.person')!

      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('h1 span, .outline span', {
          yPercent: 65, opacity: 0, duration: .85,
          stagger: i => (i % 9) * .045
        })
        .from(portrait, { '--lift': '90px', opacity: 0, duration: 1.1 }, .18)
        .from('.stage small, .stage strong, .stage .social a', {
          opacity: 0, y: 12, stagger: .06, duration: .55
        }, .7)

      gsap.to('.track', {
        xPercent: -200, ease: 'none',
        scrollTrigger: { trigger: '#start', start: 'top top', end: 'bottom bottom', scrub: true }
      })
      gsap.from('.cta > *', {
        y: 65, opacity: 0, stagger: .15,
        scrollTrigger: { trigger: '#start', start: '60% top', end: 'bottom bottom', scrub: true }
      })
      gsap.to('.progress', {
        scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true }
      })
      for (const section of document.querySelectorAll('main section')) {
        gsap.from(section.querySelectorAll('h2, article, .btn'), {
          scrollTrigger: { trigger: section, start: 'top 85%', once: true },
          y: 36, opacity: 0, duration: .65, stagger: .075, ease: 'power3.out'
        })
      }
      gsap.from('#about img', {
        rotation: -6, y: 70, scale: .91,
        scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'center center', scrub: .5 }
      })

      // Move the silhouette while keeping both layers of lettering aligned.
      const shift = gsap.quickTo(portrait, '--shift', { duration: .75, ease: 'power3.out' })
      const move = (e: PointerEvent) => {
        if (e.pointerType === 'mouse') shift((e.clientX / innerWidth - .5) * 44)
      }
      const reset = () => shift(0)
      stage.addEventListener('pointermove', move)
      stage.addEventListener('pointerleave', reset)
      return () => {
        stage.removeEventListener('pointermove', move)
        stage.removeEventListener('pointerleave', reset)
      }
    })
    return () => media.revert()
  }, [])
}
