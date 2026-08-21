import { useState } from 'react';

export default function Avatar({ src, alt, name, ...rest }) {
  const [errored, setErrored] = useState(false);
  const initial = name?.trim()?.charAt(0)?.toUpperCase() || '?';

  if (!src || errored) {
    return (
      <div className="avatar avatar-fallback" role="img" aria-label={alt} {...rest}>
        {initial}
      </div>
    );
  }

  return (
    <img
      className="avatar"
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setErrored(true)}
      {...rest}
    />
  );
}
