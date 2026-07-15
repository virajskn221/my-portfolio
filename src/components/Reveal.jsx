import useInView from "../hooks/useInView.js";

/**
 * Wraps children in a scroll-reveal container.
 * Renders as any tag via `as`, and merges extra classes.
 */
export default function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
