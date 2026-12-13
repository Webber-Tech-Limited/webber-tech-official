type Props = {
  id: string
  eyebrow: string
  title: string
  text?: string
  light?: boolean
}

export default function SectionHeading({ id, eyebrow, title, text, light = false }: Props) {
  return (
    <div className="max-w-2xl">
      <p className={`text-[0.72rem] font-bold uppercase tracking-[0.22em] ${light ? 'text-electric-light' : 'text-electric-dark'}`}>
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] ${light ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      {text ? <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? 'text-slate-300' : 'text-slate-600'}`}>{text}</p> : null}
    </div>
  )
}
