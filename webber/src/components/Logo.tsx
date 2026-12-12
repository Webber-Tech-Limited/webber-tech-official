import { site } from '../config/site'

/** Text lockup. Set site.logoImage to swap in the official logo. */
export default function Logo() {
  if (site.logoImage) {
    return <img src={site.logoImage} alt="Webber Tech" className="h-9 w-auto" />
  }

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className="grid h-9 w-9 place-items-center rounded-lg bg-electric font-display text-[0.68rem] font-extrabold tracking-wide text-white"
        aria-hidden="true"
      >
        WT
      </span>
      <span className="font-display text-[1.05rem] font-extrabold tracking-tight text-white">Webber Tech</span>
    </span>
  )
}
