import useReveal from '../hooks/useReveal.js'

/**
 * <Reveal> — wraps content and fades it up on first scroll into view.
 * Pass `delay` (ms) to stagger reveals manually.
 * Use `as` to render as a different element (defaults to <div>).
 */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const [ref, visible] = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
