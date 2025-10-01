import React from 'react';

interface ControlsProps {
  isActive: boolean;
  onStartPause: () => void;
  onReset: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ isActive, onStartPause, onReset }) => {
  return (
    <div className="flex justify-center mt-4">
      <div className="flex flex-1 gap-4 flex-wrap px-4 py-3 max-w-[480px] justify-center">
        <button
          onClick={onStartPause}
          className="flex min-w-[120px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-6 bg-[#f04299] text-[#fcf8fa] text-lg font-bold leading-normal tracking-[0.015em] grow shadow-md hover:bg-opacity-90 transition-colors"
        >
          <span className="truncate">{isActive ? 'Pause' : 'Start'}</span>
        </button>
        <button
          onClick={onReset}
          className="flex min-w-[120px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-6 bg-[#f3e7ed] text-[#1b0d14] text-lg font-bold leading-normal tracking-[0.015em] grow shadow-md hover:bg-[#e7cfdb] transition-colors"
        >
          <span className="truncate">Reset</span>
        </button>
      </div>
    </div>
  );
};
