import React, { useEffect, useRef } from 'react';

/**
 * Welcome Screen Component
 * Animated landing page with start button
 */
function WelcomeScreen({ onStart }) {
  const decorBubbles = useRef(
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      size: 40 + Math.random() * 80,
      x: Math.random() * 90,
      y: Math.random() * 90,
      color: [
        '#ff6b6b', '#ffa502', '#ffd32a', '#2ed573',
        '#45aaf2', '#a55eea', '#ff6b81', '#26de81'
      ][i],
      delay: Math.random() * 4,
      duration: 6 + Math.random() * 6,
    }))
  );

  return (
    <div className="welcome-screen" id="welcome-screen">
      {/* Decorative floating bubbles */}
      {decorBubbles.current.map((b) => (
        <div
          key={b.id}
          className="welcome-bubble-decor"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.x}%`,
            top: `${b.y}%`,
            background: b.color,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        />
      ))}

      {/* Mascot */}
      <div className="welcome-mascot" role="img" aria-label="Bubble mascot">
        🫧
      </div>

      {/* Title */}
      <h1 className="welcome-title">Pop The Bubbles!</h1>
      <p className="welcome-subtitle">Tap the bubbles to pop them! 🎈</p>

      {/* Start Button */}
      <button
        className="start-button"
        id="start-button"
        onClick={onStart}
        aria-label="Start the game"
      >
        🚀 Let's Go!
      </button>
    </div>
  );
}

export default WelcomeScreen;
