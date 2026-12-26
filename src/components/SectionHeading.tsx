type Props = {
  id: string
  eyebrow: string
  title: string
  text?: string
  dark?: boolean
}

export default function SectionHeading({ id, eyebrow, title, text, dark = false }: Props) {
  return (
    <div className="max-w-2xl">
      <p
        className={`eyebrow ${
          dark ? 'text-gold' : 'text-navy-900/55'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 font-display text-[clamp(1.9rem,3.8vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p
          className={`mt-4 max-w-xl text-base leading-relaxed md:text-lg ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {text}
        </p>
      ) : null}
    </div>
  )
}