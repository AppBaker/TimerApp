// hooks/useStopwatch.js
import { useState, useRef, useEffect } from 'react';

export const useStopwatch = () => {
  const [time, setTime] = useState(0); // Время в секундах
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const countRef = useRef(null); // Для хранения ID интервала

  const handleStart = () => {
    setIsActive(true);
    setIsPaused(true);
    countRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 10);
  };

  const handlePause = () => {
    clearInterval(countRef.current);
    setIsPaused(false);
  };

  const handleResume = () => {
    setIsPaused(true);
    countRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 10);
  };

  const handleReset = () => {
    clearInterval(countRef.current);
    setIsActive(false);
    setIsPaused(false);
    setTime(0);
  };

  // Очистка интервала при размонтировании компонента
  useEffect(() => {
    return () => clearInterval(countRef.current);
  }, []);

  return { time, isActive, isPaused, handleStart, handlePause, handleResume, handleReset };
};