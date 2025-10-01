// App.jsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Spectrum from "./Spectrum";

export default function App() {
  const [round, setRound] = useState(1);
  const [target, setTarget] = useState(Math.random() * 180);
  const [guess, setGuess] = useState(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [role, setRole] = useState(1);
  const [showTarget, setShowTarget] = useState(false);

  const handleGuess = (val) => {
    setGuess(val);
    const diff = Math.abs(val - target);
    
    // Discrete scoring system based on angle ranges
    let roundScore;
    if (diff <= 5) {
      roundScore = 4;
    } else if (diff <= 15) {
      roundScore = 3;
    } else if (diff <= 25) {
      roundScore = 2;
    } else {
      roundScore = 0;
    }
    
    setScore(roundScore);
    setTotal(total + roundScore);
    setShowTarget(true); // Always show target after guess is locked
  };

  const nextRound = () => {
    if (round < 10) {
      setRound(round + 1);
      setRole(role === 1 ? 2 : 1);
      setTarget(Math.random() * 180);
      setGuess(null);
      setScore(0);
      setShowTarget(false); // Hide target for new round
    }
  };

  const newGame = () => {
    setRound(1);
    setRole(1);
    setTarget(Math.random() * 180);
    setGuess(null);
    setScore(0);
    setTotal(0);
    setShowTarget(false); // Hide target for new game
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-2xl font-bold">Wavelength</h1>
      <p>Round {round}/10 | Guesser: Player {role}</p>
      <Button 
        onClick={() => setShowTarget(!showTarget)}
        className="mt-4 mb-4"
        variant={showTarget ? "default" : "outline"}
      >
        {showTarget ? "Hide Target" : "Show Target"}
      </Button>
      <Spectrum 
        target={showTarget ? target : null} 
        targetBoundaries={showTarget ? {
          score4: [Math.max(0, target - 5), Math.min(180, target + 5)],
          score3: [Math.max(0, target - 15), Math.min(180, target + 15)],
          score2: [Math.max(0, target - 25), Math.min(180, target + 25)]
        } : null}
        onGuess={handleGuess} 
      />
      {guess !== null && (
        <>
          <p>Round Score: {score}</p>
          <p>Total Score: {total}</p>
          <Button onClick={round === 10 ? newGame : nextRound}>
            {round === 10 ? "New Game" : "Next Round"}
          </Button>
        </>
      )}
      {round === 10 && guess !== null && (
        <p className="mt-4 font-bold">Final Score: {total}</p>
      )}
    </div>
  );
}
