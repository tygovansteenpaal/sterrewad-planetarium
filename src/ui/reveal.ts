/** Fades elements in once they scroll into view. */
export function reveal(selector: string) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
    { threshold: 0.25 },
  )
  document.querySelectorAll(selector).forEach((el) => io.observe(el))
}
