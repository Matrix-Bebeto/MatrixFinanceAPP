import { memo, useId } from "react"
import "./flux.css"

// The same optical ribbon is seen behind the login and through the balance card.
// It's decorative: these contours never encode a transaction or a trend.
const surfaces = [
  ["haze", "M-20 106C239 65 153 386 365 352S473 11 719 37S879 231 1090 38L1090 248C792 470 764 60 630 145S452 504 218 365S85 302 -20 349Z"],
  ["iris", "M-20 437C187 459 300 266 429 300C597 344 673 158 748 62C811 -18 895 -15 1090 113L1090 274C823 68 760 118 661 295C536 518 209 301 -20 578Z"],
  ["smoke", "M-20 112C218 56 223 431 455 323S575 25 776 64S889 234 1090 15L1090 206C897 390 816 107 678 154S538 489 337 467S142 206 -20 256Z"],
  ["aqua", "M-20 185C153 87 265 425 420 364C600 293 612 80 771 89C928 98 899 268 1090 141L1090 309C897 428 861 86 680 174C558 233 566 447 384 454C199 461 205 198 -20 343Z"],
] as const

// A few nested specular highlights give the polished edge its varying thickness.
const rim = (t: number) => `M-20 ${185+158*t}
  C${153+52*t} ${87+111*t} ${265-66*t} ${425+36*t} ${420-36*t} ${364+90*t}
  C${600-34*t} ${293+154*t} ${612-54*t} ${80+153*t} ${771-91*t} ${89+85*t}
  C${928-67*t} ${98-12*t} ${899-2*t} ${268+160*t} 1090 ${141+168*t}`

const edge = [0, .006, .013, .027, .054, .063, .08, .12, .17, .26, .57, .84, .92, .96, .98, .99, 1]

export const Flux = memo(function Flux() {
  const id = useId()
  const paint = (name: string) => `url(#${id}-${name})`
  return (
    <svg aria-hidden="true" className="mf-flux" viewBox="0 0 1040 490" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id={`${id}-haze`} x2=".9" y2=".16">
          <stop stopColor="#665aff" stopOpacity=".8" /><stop offset=".26" stopColor="#272ca3" stopOpacity=".02" />
          <stop offset=".54" stopColor="#3289ff" stopOpacity=".17" /><stop offset=".67" stopColor="#44fff0" stopOpacity=".61" />
          <stop offset=".77" stopColor="#368fff" stopOpacity=".06" /><stop offset="1" stopColor="#a08fff" stopOpacity=".85" />
        </linearGradient>
        <linearGradient id={`${id}-iris`} x2=".95" y2="-.04">
          <stop stopColor="#5258ed" stopOpacity=".03" /><stop offset=".11" stopColor="#bfbbff" stopOpacity=".84" />
          <stop offset=".26" stopColor="#5970ff" stopOpacity=".27" /><stop offset=".43" stopColor="#261d78" stopOpacity=".37" />
          <stop offset=".68" stopColor="#10e7df" stopOpacity=".46" /><stop offset=".92" stopColor="#0c4663" stopOpacity=".12" />
          <stop offset="1" stopColor="#50cbff" stopOpacity=".47" />
        </linearGradient>
        <linearGradient id={`${id}-smoke`} x1="0" x2=".98" y2=".28">
          <stop stopColor="#674bf7" /><stop offset=".14" stopColor="#a98aff" stopOpacity=".63" />
          <stop offset=".25" stopColor="#3379ff" stopOpacity=".19" /><stop offset=".39" stopColor="#161145" stopOpacity=".7" />
          <stop offset=".56" stopColor="#2446af" stopOpacity=".42" /><stop offset=".665" stopColor="#46dff6" stopOpacity=".6" />
          <stop offset=".73" stopColor="#063855" stopOpacity=".68" /><stop offset="1" stopColor="#6047ea" stopOpacity=".53" />
        </linearGradient>
        <linearGradient id={`${id}-aqua`} x1="0" x2=".98" y2=".25">
          <stop stopColor="#4634b8" stopOpacity=".36" /><stop offset=".14" stopColor="#6969ff" stopOpacity=".73" />
          <stop offset=".25" stopColor="#bba3ff" stopOpacity=".8" /><stop offset=".31" stopColor="#535bff" stopOpacity=".35" />
          <stop offset=".42" stopColor="#080f4a" stopOpacity=".35" /><stop offset=".52" stopColor="#479bff" stopOpacity=".54" />
          <stop offset=".61" stopColor="#62f1ff" stopOpacity=".68" /><stop offset=".68" stopColor="#086899" stopOpacity=".3" />
          <stop offset=".76" stopColor="#8affea" stopOpacity=".56" /><stop offset=".91" stopColor="#245188" stopOpacity=".21" />
          <stop offset="1" stopColor="#8268fa" stopOpacity=".8" />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x2="1" y2="0">
          <stop stopColor="#968fff" /><stop offset=".1" stopColor="#ffe7ff" />
          <stop offset=".21" stopColor="#879fff" /><stop offset=".27" stopColor="#fff" />
          <stop offset=".39" stopColor="#a170ff" /><stop offset=".52" stopColor="#47beff" />
          <stop offset=".59" stopColor="#fdffff" /><stop offset=".64" stopColor="#71fff4" />
          <stop offset=".77" stopColor="#83fff5" /><stop offset=".86" stopColor="#9ba7ff" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <radialGradient id={`${id}-flare`}>
          <stop stopColor="white" /><stop offset=".15" stopColor="#b3ffff" stopOpacity=".75" />
          <stop offset="1" stopColor="#79faff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {surfaces.map(([name, path]) => (
        <path key={name} d={path} fill={paint(name)} stroke={paint("shine")} strokeOpacity=".5" strokeWidth=".9" />
      ))}
      <g stroke={paint("shine")}>
        {edge.map((t, i) => (
          <path key={t} d={rim(t)} strokeWidth={i === 0 ? 2 : 1}
            opacity={i === 0 || t === 1 ? 1 : .06 + .45 * (2*t - 1) ** 8} />
        ))}
        <path d="M-20 255C145 91 243 414 410 368S567 30 803 95S909 306 1090 62" opacity=".6" />
        <path d="M-20 196C213 -38 230 550 463 361S555 66 790 68S900 260 1090 17" opacity=".45" />
      </g>
      <path d="M29 169C160 142 220 347 365 369C236 357 131 133 29 169ZM393 389C599 344 596 74 779 90C602 78 590 340 393 389Z" fill={paint("shine")} />
      <ellipse cx="769" cy="89" rx="68" ry="9" fill={paint("flare")} />
      <ellipse cx="769" cy="89" rx="18" ry="16" fill={paint("flare")} />
    </svg>
  )
})
