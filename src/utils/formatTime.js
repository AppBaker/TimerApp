// utils/formatTime.js
export const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 36000000);
    const mins = Math.floor(seconds / 6000) % 60;
    const secs = Math.floor(seconds / 100) % 60;
    const mSec = seconds % 100;
  
    const pad = (num) => String(num).padStart(2, '0');
    // const padMs = (num) => String(num).padStart(2, '0');
  
    if (hrs > 0) {
      return `${pad(hrs)}:${pad(mins)}:${pad(secs)},${pad(mSec)}`;
    }
    return `${pad(mins)}:${pad(secs)},${pad(mSec)}`;
  };