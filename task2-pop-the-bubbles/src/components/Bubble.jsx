import React, { useCallback } from 'react';

/**
 * Individual Bubble Component
 * Renders a single interactive bubble with floating animation
 */
function Bubble({ bubble, onPop }) {
  const { id, x, y, size, background, emoji, driftX, driftY, floatDuration, popping } = bubble;

  const handleClick = useCallback(
    (e) => {
      if (popping) return;
      // Get click position for particles
      const rect = e.currentTarget.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      onPop(id, cx, cy);
    },
    [id, onPop, popping]
  );

  const handleTouch = useCallback(
    (e) => {
      e.preventDefault();
      if (popping) return;
      const touch = e.touches[0] || e.changedTouches[0];
      onPop(id, touch.clientX, touch.clientY);
    },
    [id, onPop, popping]
  );

  return (
    <div
      className={`bubble ${popping ? 'bubble-popping' : 'bubble-float'}`}
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background: background,
        boxShadow: `0 8px 25px rgba(0,0,0,0.18), inset 0 -4px 10px rgba(0,0,0,0.1)`,
        '--drift-x': `${driftX}px`,
        '--drift-y': `${driftY}px`,
        '--float-duration': `${floatDuration}s`,
        animationDelay: `${Math.random() * 2}s`,
      }}
      onClick={handleClick}
      onTouchStart={handleTouch}
      role="button"
      aria-label={`Pop the ${emoji} bubble`}
      tabIndex={0}
    >
      <span className="bubble-emoji">{emoji}</span>
    </div>
  );
}

export default React.memo(Bubble);
