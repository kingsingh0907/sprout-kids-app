import React, { useState, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen.jsx';
import GameScreen from './components/GameScreen.jsx';
import CelebrationScreen from './components/CelebrationScreen.jsx';

/**
 * Sprout — Pop The Bubbles
 * Main App Component
 * 
 * State Machine:
 *   welcome → playing → celebration → welcome (loop)
 */
function App() {
  const [gameState, setGameState] = useState('welcome'); // welcome | playing | celebration
  const [finalScore, setFinalScore] = useState(0);

  const handleStart = useCallback(() => {
    setGameState('playing');
    setFinalScore(0);
  }, []);

  const handleWin = useCallback((score) => {
    setFinalScore(score);
    setGameState('celebration');
  }, []);

  const handlePlayAgain = useCallback(() => {
    setGameState('welcome');
  }, []);

  return (
    <div className="app-container">
      {gameState === 'welcome' && (
        <WelcomeScreen onStart={handleStart} />
      )}
      {gameState === 'playing' && (
        <GameScreen onWin={handleWin} targetScore={10} />
      )}
      {gameState === 'celebration' && (
        <CelebrationScreen score={finalScore} onPlayAgain={handlePlayAgain} />
      )}
    </div>
  );
}

export default App;
