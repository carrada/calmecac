"use client"

import { motion } from "motion/react"
import { useEffect, useState } from "react"

const squares = [
  { id: 1, src: "/hero/1.jpg" },
  { id: 2, src: "/hero/2.jpg" },
  { id: 3, src: "/hero/3.jpg" },
  { id: 4, src: "/hero/4.jpg" },
  { id: 5, src: "/hero/5.jpg" },
  { id: 6, src: "/hero/6.jpg" },
  { id: 7, src: "/hero/7.jpg" },
  { id: 8, src: "/hero/8.jpg" },
  { id: 9, src: "/hero/9.jpg" },
  { id: 10, src: "/hero/10.jpg" },
  { id: 11, src: "/hero/11.jpg" },
  { id: 12, src: "/hero/12.jpg" },
  { id: 13, src: "/hero/13.jpg" },
  { id: 14, src: "/hero/14.jpg" },
  { id: 15, src: "/hero/15.jpg" },
  { id: 16, src: "/hero/16.jpg" },
]

function shuffle<T>(items: T[]) {
  const next = [...items]
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1))
    const current = next[index]
    next[index] = next[swap]
    next[swap] = current
  }
  return next
}

export function ShuffleGrid() {
  const [order, setOrder] = useState(squares)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const tick = () => setOrder((current) => shuffle(current))
    const first = window.setTimeout(tick, 400)
    const timer = window.setInterval(tick, 3000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(timer)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="grid h-72 grid-cols-4 grid-rows-4 gap-1 sm:h-[28rem]"
    >
      {order.map((square) => (
        <motion.div
          key={square.id}
          layout
          transition={{ duration: 1.5, type: "spring" }}
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${square.src})` }}
        />
      ))}
    </div>
  )
}
