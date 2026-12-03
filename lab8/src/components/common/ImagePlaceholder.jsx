import { useState } from 'react';
import { ImageIcon } from '../icons/Icons';
import './ImagePlaceholder.css';

function ImagePlaceholder({ src, alt, className = '' }) {
  const [hasError, setHasError] = useState(false);
  const fileName = src.split('/').pop();

  return (
    <div className={`image-slot ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          className="image-slot__img"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="image-slot__placeholder" role="img" aria-label={alt}>
          <ImageIcon className="image-slot__icon" />
          <span className="image-slot__label">{fileName}</span>
        </div>
      )}
    </div>
  );
}

export default ImagePlaceholder;
