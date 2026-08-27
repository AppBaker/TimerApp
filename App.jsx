
import '../styles.css'
import { Button } from "@mui/material";
// import { Button } from "@/components/ui/button"; // Пример импорта из shadcn/ui
import { useStopwatch } from "../hooks/useStopwatch";
import { formatTime } from "../utils/formatTime";
import { useState } from 'react';

const LapButton = ({ onClick }) => (
  <button className="lap-btn" onClick={onClick}>Lap</button>
);

export default function App() {
  const { time, isActive, isPaused, handleStart, handlePause, handleResume, handleReset } = useStopwatch();
  const [laps, setLaps] =  useState([]);

  const takeLap = () => {
    if (isActive && isPaused) {
      setLaps(prev => [...prev, formatTime(time)]);
    }
  };

  return (
    <div className="stopwatch-container">
      <div className="time-display">{formatTime(time)}</div>
      
      <div className="controls">
        {!isActive ? (
          <Button size="lg" onClick={handleStart}>
            Start
          </Button>
        ) : isPaused ? (
          <>
            <Button size="lg" variant="outline" onClick={handlePause}>
              Pause
            </Button>
            <LapButton onClick={takeLap} />
          </>
        ) : (
          <Button size="lg" onClick={handleResume}>
            Resume
          </Button>
        )}
        {(isActive || laps.length > 0) && (
          <Button size="lg" variant="destructive" onClick={handleReset}>
            Reset
          </Button>
        )}
      </div>

      {laps.length > 0 && (
        <div className="laps">
          {laps.map((lap, idx) => (
            <div key={idx} className="lap-item">Lap {laps.length - idx}: {lap}</div>
          ))}
        </div>
      )}
    </div>
  );
}
