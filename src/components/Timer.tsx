import React, { useState, useEffect, useCallback, useRef } from 'react';
import Icon from './Icon';

interface TimerProps {
  defaultSeconds?: number;
  label?: string;
}

export default function Timer({ defaultSeconds = 20, label = 'Practice timer' }: TimerProps) {
  const [seconds, setSeconds] = useState(defaultSeconds);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            setRunning(false);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, seconds]);

  const toggle = useCallback(() => {
    if (seconds === 0) {
      setSeconds(defaultSeconds);
      setRunning(true);
    } else {
      setRunning((r) => !r);
    }
  }, [seconds, defaultSeconds]);

  const reset = useCallback(() => {
    setRunning(false);
    setSeconds(defaultSeconds);
  }, [defaultSeconds]);

  const pct = (seconds / defaultSeconds) * 100;

  return (
    <div className="card text-center" role="timer" aria-label={label}>
      <p className="text-3xl font-display font-bold text-sea-700 dark:text-sea-300 tabular-nums mb-2">
        {seconds}s
      </p>

      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-200 dark:bg-sea-800 rounded-full mb-3 overflow-hidden">
        <div
          className="h-full bg-sea-500 rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="flex justify-center gap-2">
        <button onClick={toggle} className="btn-primary text-sm">
          <Icon name={running ? 'x' : 'play'} size={16} />
          {running ? 'Pause' : seconds === 0 ? 'Restart' : 'Start'}
        </button>
        <button onClick={reset} className="btn-secondary text-sm">
          Reset
        </button>
      </div>
    </div>
  );
}
