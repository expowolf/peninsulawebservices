/**
 * Shared treatment for the site's photography: dimmed and desaturated by
 * default so it reads as texture behind the type, warming to full colour and
 * easing in when the enclosing `.group` is hovered.
 *
 * Always render inside a `relative` + `overflow-hidden` parent that carries
 * the `group` class.
 */
export default function Photo({ src, alt, priority = false, className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      // If the photo fails to load, drop the element entirely rather than
      // leaving alt text sprawled across the card. Every caller renders the
      // photo behind its own gradient + copy, so the panel still reads as
      // intentional without it.
      onError={(e) => {
        e.currentTarget.style.display = 'none';
      }}
      className={`absolute inset-0 w-full h-full object-cover opacity-45 grayscale
                  transition-all duration-700 ease-out
                  group-hover:opacity-75 group-hover:grayscale-0 group-hover:scale-105
                  motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${className}`}
    />
  );
}
