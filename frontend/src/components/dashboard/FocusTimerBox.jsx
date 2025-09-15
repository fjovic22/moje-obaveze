import { useState, useEffect, useRef } from 'react';

function FocusTimerBox() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const startTimer = () => {
    if (isRunning) return;

    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setSecondsLeft(25 * 60);
    setIsRunning(false);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="dashboard-box gradient-box" style={{ textAlign: 'center' }}>
      <h4>Tajmer fokusa</h4>
      <h2 style={{ fontSize: '32px' }}>{formatTime(secondsLeft)}</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
        {!isRunning && (
          <button className="btn btn-primary" onClick={startTimer}>
            Pokreni
          </button>
        )}
        {isRunning && (
          <button className="btn btn-warning" onClick={pauseTimer}>
            Pauziraj
          </button>
        )}
        <button className="btn btn-secondary" onClick={resetTimer}>
          Resetuj
        </button>
      </div>
    </div>
  );
}

export default FocusTimerBox;
