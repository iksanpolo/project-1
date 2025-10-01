import React from 'react';
import { TimerMode } from '../types';
import { MODE_LABELS } from '../constants';

interface TimerDisplayProps {
  secondsLeft: number;
  totalSeconds: number;
  mode: TimerMode;
}

const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

const RADIUS = 45;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ secondsLeft, totalSeconds, mode }) => {
  const progress = totalSeconds > 0 ? secondsLeft / totalSeconds : 0;
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle
          className="text-[#e7cfdb]"
          strokeWidth="8"
          stroke="currentColor"
          fill="transparent"
          r={RADIUS}
          cx="50"
          cy="50"
        />
        <circle
          className="text-[#f04299] transform -rotate-90 origin-center transition-all duration-500"
          strokeWidth="8"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
          stroke="currentColor"
          fill="transparent"
          r={RADIUS}
          cx="50"
          cy="50"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <h1 className="text-[#1b0d14] tracking-tight text-5xl sm:text-6xl font-bold leading-tight">
          {formatTime(secondsLeft)}
        </h1>
        <p className="text-[#1b0d14] text-lg font-medium leading-normal mt-2">{MODE_LABELS[mode]}</p>
      </div>
    </div>
  );
};
