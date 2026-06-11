import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

/**
 * Celebration Screen Component
 * Shown after child pops 10 bubbles
 * Features confetti, star reward, and play again button
 */
function CelebrationScreen({ score, onPlayAgain }) {
  const confettiLaunched = useRef(false);

  useEffect(() => {
    if (confettiLaunched.current) return;
    confettiLaunched.current = true;

    // Play celebration sound
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.value = freq;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime + i * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.15 + 0.8);
        osc.start(audioCtx.currentTime + i * 0.15);
        osc.stop(audioCtx.currentTime + i * 0.15 + 0.8);
      });
    } catch (e) {
      // Audio not supported
    }

    // Multi-burst confetti
    const launchConfetti = () => {
      const defaults = {
        spread: 360,
        ticks: 100,
        gravity: 0.6,
        decay: 0.94,
        startVelocity: 30,
        colors: ['#ff6b6b', '#ffa502', '#ffd32a', '#2ed573', '#45aaf2', '#a55eea', '#ff6b81'],
      };

      confetti({ ...defaults, particleCount: 50, origin: { x: 0.2, y: 0.5 } });
      confetti({ ...defaults, particleCount: 50, origin: { x: 0.8, y: 0.5 } });

      setTimeout(() => {
        confetti({ ...defaults, particleCount: 80, origin: { x: 0.5, y: 0.3 } });
      }, 300);

      setTimeout(() => {
        confetti({
          ...defaults,
          particleCount: 100,
          origin: { x: 0.5, y: 0.6 },
          shapes: ['star'],
          scalar: 1.5,
        });
      }, 600);
    };

    launchConfetti();

    // Second wave
    const timer = setTimeout(launchConfetti, 1500);
    return () => clearTimeout(timer);
  }, []);

  const stars = Array.from({ length: 5 }, (_, i) => i);

  return (
    <div className="celebration-screen" id="celebration-screen">
      {/* Big Star */}
      <div className="celebration-star" role="img" aria-label="Star reward">
        ⭐
      </div>

      {/* Title */}
      <h1 className="celebration-title">SUPERSTAR! 🎉</h1>
      <p className="celebration-subtitle">You popped all the bubbles!</p>

      {/* Score */}
      <div className="celebration-score">
        🫧 {score} Bubbles Popped!
      </div>

      {/* Stars Row */}
      <div className="celebration-stars-row">
        {stars.map((i) => (
          <span key={i} className="celebration-star-item">⭐</span>
        ))}
      </div>

      {/* Fun fact */}
      <p className="celebration-subtitle" style={{ marginTop: '0.5rem', fontSize: '1rem' }}>
        🏅 Badge Unlocked: "Bubble Champion!"
      </p>

      {/* Play Again */}
      <button
        className="play-again-button"
        id="play-again-button"
        onClick={onPlayAgain}
        aria-label="Play again"
      >
        🔄 Play Again!
      </button>
    </div>
  );
}

export default CelebrationScreen;
