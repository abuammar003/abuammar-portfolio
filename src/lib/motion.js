import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Shared handle so other components (e.g. "Back to top") can use smooth scroll.
export const lenisRef = { current: null }

export { gsap, ScrollTrigger }
