import React, { useState, useEffect, useRef, useCallback } from 'react';
import Bubble from './Bubble.jsx';
import { playPopSound, playBgMusic, stopBgMusic } from '../assets/sounds.js';

// Bubble config
const BUBBLE_COLORS = [
  { bg: 'radial-gradient(circle at 30% 30%, #ff9a9e, #ff6b6b)', emoji: '🐙' },
  { bg: 'radial-gradient(circle at 30% 30%, #ffc371, #ffa502)', emoji: '🦊' },
  { bg: 'radial-gradient(circle at 30% 30%, #fff176, #ffd32a)', emoji: '🐥' },
  { bg: 'radial-gradient(circle at 30% 30%, #69f0ae, #2ed573)', emoji: '🐸' },
  { bg: 'radial-gradient(circle at 30% 30%, #80d8ff, #45aaf2)', emoji: '🐳' },
  { bg: 'radial-gradient(circle at 30% 30%, #ce93d8, #a55eea)', emoji: '🦄' },
  { bg: 'radial-gradient(circle at 30% 30%, #f48fb1, #ff6b81)', emoji: '🐷' },
  { bg: 'radial-gradient(circle at 30% 30%, #80cbc4, #26de81)', emoji: '🐢' },
  { bg: 'radial-gradient(circle at 30% 30%, #ef9a9a, #e57373)', emoji: '🦀' },
  { bg: 'radial-gradient(circle at 30% 30%, #90caf9, #64b5f6)', emoji: '🐬' },
];

const PARTICLE_COLORS = ['#ff6b6b', '#ffa502', '#ffd32a', '#2ed573', '#45aaf2', '#a55eea', '#ff6b81'];

let bubbleIdCounter = 0;

function createBubble() {
  const colorSet = BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)];
  const size = 70 + Math.random() * 40; // 70–110px
  const maxX = window.innerWidth - size - 20;
  const maxY = window.innerHeight - size - 120;

  bubbleIdCounter += 1;

  return {
    id: bubbleIdCounter,
    x: 20 + Math.random() * maxX,
    y: 80 + Math.random() * maxY,
    size,
    background: colorSet.bg,
    emoji: colorSet.emoji,
    driftX: -20 + Math.random() * 40,
    driftY: -30 + Math.random() * 20,
    floatDuration: 5 + Math.random() * 5,
    popping: false,
  };
}

function generateBubbles(count) {
  return Array.from({ length: count }, () => createBubble());
}

/**
 * Game Screen Component
 * Manages bubbles, score, and game logic
 */
function GameScreen({ onWin, targetScore }) {
  const [bubbles, setBubbles] = useState(() => generateBubbles(6));
  const [score, setScore] = useState(0);
  const [particles, setParticles] = useState([]);
  const [scorePopups, setScorePopups] = useState([]);
  const scoreRef = useRef(0);
  const [scoreBump, setScoreBump] = useState(false);

  // Start background music
  useEffect(() => {
    playBgMusic();
    return () => stopBgMusic();
  }, []);

  // Check for win
  useEffect(() => {
    if (score >= targetScore) {
      stopBgMusic();
      const timer = setTimeout(() => onWin(score), 500);
      return () => clearTimeout(timer);
    }
  }, [score, targetScore, onWin]);

  // Replenish bubbles periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setBubbles((prev) => {
        const activeBubbles = prev.filter((b) => !b.popping);
        if (activeBubbles.length < 4) {
          return [...prev, createBubble(), createBubble()];
        }
        return prev;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Pop a bubble
  const handlePop = useCallback((id, x, y) => {
    // Play sound
    playPopSound();

    // Score bump animation
    setScoreBump(true);
    setTimeout(() => setScoreBump(false), 300);

    // Mark bubble as popping
    setBubbles((prev) =>
      prev.map((b) => (b.id === id ? { ...b, popping: true } : b))
    );

    // Remove bubble after animation
    setTimeout(() => {
      setBubbles((prev) => prev.filter((b) => b.id !== id));
      // Add a new bubble
      setBubbles((prev) => [...prev, createBubble()]);
    }, 400);

    // Create particles
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x,
      y,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      tx: `${-60 + Math.random() * 120}px`,
      ty: `${-60 + Math.random() * 120}px`,
    }));
    setParticles((prev) => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 700);

    // Score popup
    const popup = { id: Date.now(), x, y: y - 20 };
    setScorePopups((prev) => [...prev, popup]);
    setTimeout(() => {
      setScorePopups((prev) => prev.filter((p) => p.id !== popup.id));
    }, 1000);

    // Update score
    scoreRef.current += 1;
    setScore(scoreRef.current);
  }, []);

  return (
    <div className="game-screen" id="game-screen">
      {/* Background elements */}
      <div className="sun">☀️</div>
      <div className="cloud" style={{ top: '6%' }}>☁️</div>
      <div className="cloud" style={{ top: '14%' }}>☁️</div>
      <div className="cloud" style={{ top: '22%' }}>⛅</div>
      <div className="rainbow" />

      {/* Score Bar */}
      <div className="score-bar">
        <div className="score-display">
          <span>🫧</span>
          <span className={`score-number${scoreBump ? ' bump' : ''}`}>{score}</span>
        </div>

        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${Math.min((score / targetScore) * 100, 100)}%` }}
          />
        </div>

        <div className="score-display">
          <span>🎯</span>
          <span>{targetScore}</span>
        </div>
      </div>

      {/* Bubbles */}
      {bubbles.map((bubble) => (
        <Bubble key={bubble.id} bubble={bubble} onPop={handlePop} />
      ))}

      {/* Pop Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="pop-particle"
          style={{
            left: p.x,
            top: p.y,
            background: p.color,
            '--tx': p.tx,
            '--ty': p.ty,
          }}
        />
      ))}

      {/* Score Popups */}
      {scorePopups.map((p) => (
        <div
          key={p.id}
          className="score-popup"
          style={{ left: p.x, top: p.y }}
        >
          +1 ⭐
        </div>
      ))}
    </div>
  );
}

export default GameScreen;
