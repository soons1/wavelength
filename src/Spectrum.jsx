// Spectrum.jsx
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import spectrumPairs from "./data/spectrumPairs.json";

export default function Spectrum({ target, targetBoundaries, onGuess }) {
  const [needle, setNeedle] = useState(90);
  const [leftCategory, setleftCategory] = useState("");
  const [rightCategory, setrightCategory] = useState("");

  useEffect(() => {
    // Get a random pair from the JSON data
    const randomPair = spectrumPairs[Math.floor(Math.random() * spectrumPairs.length)];
    setleftCategory(randomPair.left);
    setrightCategory(randomPair.right);
  }, []);

  const angleToCoords = (angleDeg, radius = 70) => {
    const rad = (angleDeg * Math.PI) / 180;
    const x = 100 + radius * Math.cos(rad);
    const y = 110 - radius * Math.sin(rad);
    return { x, y };
  };

  const handleSet = () => onGuess(needle);

  return (
    <div className="flex flex-col items-center mt-4">
      <div className="relative">
        <svg viewBox="0 0 200 120" className="w-128 h-80">
          <path
            d="M 10 110 A 90 90 0 0 1 190 110"
            fill="none"
            stroke="#ccc"
            strokeWidth="4"
          /> 

          {/* Score boundary cones */}
          {targetBoundaries && Object.entries(targetBoundaries).reverse().map(([scoreKey, [leftBound, rightBound]], index) => {
            const colors = ['#ef4444', '#eab308', '#22c55e']; // Red to green (reversed)
            const color = colors[index];
            const opacity = 1
            
            // Clamp bounds to valid range
            const clampedLeft = Math.max(0, Math.min(180, leftBound));
            const clampedRight = Math.max(0, Math   .min(180, rightBound));
            
            if (clampedLeft < clampedRight) {
              // Create arc path for the cone
              const startRad = (clampedLeft * Math.PI) / 180;
              const endRad = (clampedRight * Math.PI) / 180;
              
              const startX = 100 + 85 * Math.cos(startRad);
              const startY = 110 - 85 * Math.sin(startRad);
              const endX = 100 + 85 * Math.cos(endRad);
              const endY = 110 - 85 * Math.sin(endRad);
              
              // For a semicircle, we want the outer arc (convex), so largeArcFlag should be 0
              const largeArcFlag = 0;
              
              return (
                <path
                  key={scoreKey}
                  d={`M 100 110 L ${startX} ${startY} A 85 85 0 ${largeArcFlag} 0 ${endX} ${endY} Z`}
                  fill={color}
                  fillOpacity={opacity}
                  stroke={color}
                  strokeWidth="1"
                />
              );
            }
            return null;
          })}
          
          {/* Needle */}
          <line
            x1="100"
            y1="110"
            x2={angleToCoords(needle).x}
            y2={angleToCoords(needle).y}
            stroke="red"
            strokeWidth="1.5"
          />
        </svg>
        
        <div className="absolute left-0 -bottom-4 w-20 text-l bg-transparent border-none outline-none cursor-default">
          {leftCategory}
        </div>
        <div className="absolute right-0 -bottom-4 w-20 text-l bg-transparent border-none outline-none cursor-default">
          {rightCategory}
        </div>
      </div>
      
      <input
        type="range"
        min="0"
        max="180"
        value={needle}
        onChange={(e) => setNeedle(Number(e.target.value))}
        className="w-128 mt-8 mb-8"
      />
      <Button onClick={handleSet} className="mt-4">Lock Guess</Button>
    </div>
  );
}

