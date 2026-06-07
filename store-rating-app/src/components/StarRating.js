import React, { useState } from 'react';

const StarRating = ({ value = 0, onChange, readOnly = false, size = 'md' }) => {
  const [hovered, setHovered] = useState(0);
  const fontSize = size === 'lg' ? '22px' : size === 'sm' ? '13px' : '16px';

  return (
    <span className="stars" style={{ fontSize }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`star ${(hovered || value) >= star ? 'filled' : ''} ${!readOnly ? 'interactive' : ''}`}
          onMouseEnter={() => !readOnly && setHovered(star)}
          onMouseLeave={() => !readOnly && setHovered(0)}
          onClick={() => !readOnly && onChange && onChange(star)}
          style={{ cursor: readOnly ? 'default' : 'pointer' }}
        >
          ★
        </span>
      ))}
      {value > 0 && (
        <span className="rating-text" style={{ fontSize: size === 'sm' ? '11px' : '13px' }}>
          {Number(value).toFixed(1)}
        </span>
      )}
    </span>
  );
};

export default StarRating;
