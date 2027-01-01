// Scroll reveal: elements rise and fade in once, the first time they enter the screen.
// Siblings that enter together are staggered. Once shown, the reveal classes are removed
// so the element's own hover and transitions take over again.

const STAGGER = 0.08
const MAX_DELAY = 0.4

let observer = null

function show(el){
  el.classList.add('is-in')
  const delay = parseFloat(el.style.getPropertyValue('--d')) || 0
  el.dispatchEvent(new CustomEvent('reveal', { detail: { delay } }))
  setTimeout(() => {
    el.classList.remove('rv', 'is-in')
    el.style.removeProperty('--d')
  }, (delay + 1.2) * 1000)
}

function getObserver(){
  if (observer) return observer
  observer = new IntersectionObserver((entries) => {
    // Stagger what enters in the same frame, in reading order.
    let i = 0
    entries
      .filter(e => e.isIntersecting)
      .forEach(e => {
        const el = e.target
        observer.unobserve(el)
        if (!el.style.getPropertyValue('--d')) {
          el.style.setProperty('--d', `${Math.min(i * STAGGER, MAX_DELAY)}s`)
        }
        i++
        show(el)
      })
  }, { rootMargin: '0px 0px -8% 0px', threshold: .01 })
  return observer
}

export function reveal(el, delay){
  if (!el || el.classList.contains('rv')) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  el.classList.add('rv')
  if (delay != null) el.style.setProperty('--d', `${delay}s`)
  getObserver().observe(el)
}

// Reveal every element matching the selectors inside root, skipping
// elements already inside another revealed element.
export function autoReveal(root, selectors){
  if (!root || !root.querySelectorAll) return
  const found = Array.from(root.querySelectorAll(selectors.join(',')))
  found
    .filter(el => !found.some(other => other !== el && other.contains(el)))
    .forEach(el => reveal(el))
}

export const RevealDirective = {
  mounted(el, binding){ reveal(el, binding.value) }
}
