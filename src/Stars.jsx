import React from 'react';

function Stars({
  count = 5,
  value = 0,
  size = 24,
  activeColor = '#ffd700',
  inactiveColor = '#e0e0e0',
  edit = true,
  onChange,
  ariaLabel = 'rating'
}) {
  const roundedValue = Math.max(0, Math.min(count, Number(value) || 0));

  const handleSelect = (index) => {
    if (!edit) return;
    if (typeof onChange === 'function') {
      onChange(index + 1);
    }
  };

  const handleKeyDown = (event, index) => {
    if (!edit) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSelect(index);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      if (typeof onChange === 'function') onChange(Math.max(1, index));
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      if (typeof onChange === 'function') onChange(Math.min(count, index + 2));
    }
  };

  return (
    <div role={edit ? 'radiogroup' : 'img'} aria-label={ariaLabel} style={{ display: 'inline-flex', alignItems: 'center' }}>
      {Array.from({ length: count }).map((_, index) => {
        const filled = index < roundedValue;
        const commonStyle = {
          cursor: edit ? 'pointer' : 'default',
          fontSize: size,
          lineHeight: 1,
          color: filled ? activeColor : inactiveColor,
          userSelect: 'none',
          padding: 0,
          margin: 0,
          background: 'transparent',
          border: 'none'
        };
        return edit ? (
          <button
            key={index}
            type="button"
            role="radio"
            aria-checked={filled && index === Math.floor(roundedValue) - 1}
            onClick={() => handleSelect(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            style={commonStyle}
          >
            {filled ? '★' : '☆'}
          </button>
        ) : (
          <span key={index} style={commonStyle}>
            {filled ? '★' : '☆'}
          </span>
        );
      })}
    </div>
  );
}

export default Stars;