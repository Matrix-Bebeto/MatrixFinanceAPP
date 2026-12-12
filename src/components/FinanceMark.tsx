import { useId } from "react"
import "./finance-mark.css"

// Product lockup; the original MatrixLabs image remains available to other pages.
export function FinanceMark() {
  const id = useId()
  return (
    <span className="mf-mark">
      <svg viewBox="0 0 48 42" width="44" height="40" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1=".17" y1="1" x2=".73" y2="0">
            <stop stopColor="#7f68ff" /><stop offset=".42" stopColor="#52b9ff" /><stop offset="1" stopColor="#62ffcd" />
          </linearGradient>
        </defs>
        <g fill={`url(#${id})`} stroke="currentColor" strokeOpacity=".35" strokeWidth=".65" strokeLinejoin="round">
          <path d="M2 38V8Q2 -1 10 5L24 20L38 5Q46 -1 46 8V38H36V20L24 33L12 20V38Z" />
          <path d="M24 20L38 5Q46 -1 46 8V38H36V20L24 33Z" />
        </g>
        <path d="M12 20L2 8V38H12ZM36 20L46 8V38H36Z" fill="#122d73" opacity=".4" />
        <path d="M4 7L24 28L43 7" fill="none" stroke="white" opacity=".52" />
      </svg>
      <span>Matrix<span>Finance</span></span>
    </span>
  )
}
