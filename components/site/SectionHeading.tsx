interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: "center" | "left"
  as?: "h1" | "h2"
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center", as: Tag = "h2" }: SectionHeadingProps) {
  const centered = align === "center"
  return (
    <div className={`${centered ? "text-center mx-auto" : ""} max-w-3xl`}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <Tag className="text-4xl sm:text-5xl md:text-6xl leading-[1.1] text-espresso">{title}</Tag>
      <div className={`mt-7 h-px w-16 bg-taupe ${centered ? "mx-auto" : ""}`} />
      {subtitle && <p className="mt-7 text-base md:text-lg text-stone leading-relaxed">{subtitle}</p>}
    </div>
  )
}
