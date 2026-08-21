import { useReveal } from '../hooks/useReveal.js';

export default function Reveal({ as: Tag = 'div', className = '', delay = 0, style, children, ...rest }) {
  const { ref, isVisible } = useReveal();
  const classes = ['reveal', isVisible ? 'is-visible' : '', className].filter(Boolean).join(' ');
  const mergedStyle = delay ? { ...style, transitionDelay: `${delay}ms` } : style;
  return (
    <Tag ref={ref} className={classes} style={mergedStyle} {...rest}>
      {children}
    </Tag>
  );
}
