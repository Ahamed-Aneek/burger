import { useEffect } from 'react'
import { animate, stagger, createAnimatable } from 'animejs'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function animateMenuCardsIn(cards) {
  return animate(cards, {
    opacity: [0, 1],
    rotateX: [68, 0],
    rotateY: [-12, 0],
    y: [48, 0],
    z: [-120, 0],
    scale: [0.82, 1],
    delay: stagger(75, { from: 'first' }),
    duration: 920,
    ease: 'out(3)',
  })
}

export function bindMenuCardTilt(card) {
  const image = card.querySelector('.mimg img')
  const cardMotion = createAnimatable(card, {
    rotateX: 420,
    rotateY: 420,
    y: 420,
    z: 420,
    ease: 'out(3)',
  })
  const imageMotion = image
    ? createAnimatable(image, {
        scale: 380,
        rotateX: 380,
        ease: 'out(2)',
      })
    : null

  const onMove = (event) => {
    const box = card.getBoundingClientRect()
    const px = (event.clientX - box.left) / box.width - 0.5
    const py = (event.clientY - box.top) / box.height - 0.5
    cardMotion.rotateY(px * 18)
    cardMotion.rotateX(py * -14)
    cardMotion.y(-12)
    cardMotion.z(42)
    imageMotion?.scale(1.1)
    imageMotion?.rotateX(py * -6)
  }

  const onLeave = () => {
    cardMotion.rotateY(0)
    cardMotion.rotateX(0)
    cardMotion.y(0)
    cardMotion.z(0)
    imageMotion?.scale(1)
    imageMotion?.rotateX(0)
  }

  card.addEventListener('mousemove', onMove)
  card.addEventListener('mouseleave', onLeave)

  return () => {
    card.removeEventListener('mousemove', onMove)
    card.removeEventListener('mouseleave', onLeave)
    cardMotion.revert()
    imageMotion?.revert()
  }
}

export function animateMenuGrid(grid) {
  const cards = grid.querySelectorAll('.mcard')
  if (!cards.length) {
    return () => {}
  }

  if (prefersReducedMotion()) {
    cards.forEach((card) => {
      card.style.opacity = '1'
    })
    return () => {}
  }

  const intro = animateMenuCardsIn(cards)
  const unbind = [...cards].map((card) => bindMenuCardTilt(card))

  return () => {
    intro.revert()
    unbind.forEach((fn) => fn())
  }
}

export function useMenuGridAnimation(gridRef, key) {
  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return undefined
    return animateMenuGrid(grid)
  }, [gridRef, key])
}
