import { useId } from "react"
import "./flux.css"

// Decorative silk contours, not a graph of personal financial data.
const paths = Array.from({ length: 48 }, (_, i) => {
  const t = i / 47
  return `M-10 ${260 - 75*t}
    C 145 ${310 - 240*t}, 168 ${15 + 336*t}, 330 ${140 + 60*t}
    S 534 ${343 - 490*t}, 677 ${135 + 72*t}
    S 800 ${-86 + 220*t}, 950 ${20 + 40*t}`
})

export function Flux() {
  const id = useId()
  return (
    <svg aria-hidden="true" className="mf-flux" viewBox="0 0 920 340" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#6158ff" stopOpacity=".05" />
          <stop offset=".28" stopColor="#8171ff" />
          <stop offset=".54" stopColor="#5ca8ff" />
          <stop offset=".76" stopColor="#59f9e5" />
          <stop offset="1" stopColor="#bbffe4" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`}>
        {paths.map((path, i) => <path key={i} d={path} strokeWidth={i % 12 ? 1 : 2} opacity={.24 + .58 * (i / paths.length)} />)}
      </g>
    </svg>
  )
}
