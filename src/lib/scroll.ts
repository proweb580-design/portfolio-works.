import { SECTIONS } from '../store'

/**
 * Continuous section index for the viewport center: 0 = hero, 1 = skills, 2 = projects, 3 = contact.
 * 1.5 means the viewport center is halfway between the centers of skills and projects.
 * Reads the DOM every call (cheap: 5 rects), so it is always correct after resizes.
 */
export function getSectionProgress(): number {
  const mid = window.innerHeight / 2
  const centers = SECTIONS.map((id) => {
    const r = document.getElementById(id)?.getBoundingClientRect()
    // a page without these sections (resume.html) stays at progress 0
    return r ? r.top + r.height / 2 : Infinity
  })
  if (mid <= centers[0]) return 0
  for (let i = 0; i < centers.length - 1; i++) {
    if (mid <= centers[i + 1]) return i + (mid - centers[i]) / (centers[i + 1] - centers[i] || 1)
  }
  return centers.length - 1
}
