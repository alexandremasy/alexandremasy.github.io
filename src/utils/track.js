// Sends a Google Analytics (GA4) event through the gtag snippet loaded in index.html.
// Silent when gtag is missing (blocked by an extension, or running locally without it).
export default function track(name, params = {}){
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, params)
  }
}
