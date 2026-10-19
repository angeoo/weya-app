interface RevealProps {
  children: React.ReactNode
  className?: string
}

/** Fades content in as it scrolls into view (CSS scroll-driven animation, see globals.css). */
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={`reveal ${className}`}>{children}</div>
}
