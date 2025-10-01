import React from 'react';

interface TimesUpScreenProps {
  isFocusMode: boolean;
  onStartBreak: () => void;
  onRepeatFocus: () => void;
  onDismiss: () => void;
}

export const TimesUpScreen: React.FC<TimesUpScreenProps> = ({ isFocusMode, onStartBreak, onRepeatFocus, onDismiss }) => {
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="times-up-title"
    >
      <div className="relative flex w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-[#fcf8fa] shadow-xl m-4">
        <div
          className="h-48 w-full bg-cover bg-center"
          style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAaQp6fa6eJh1hHgYItmUF2vHXktXxMHpcL9ydImh2MCPkvo9vL2tzqlEFUv56-6vlxNJNGtYBAQ7cPgOw6NH6135lhaLWF6cAOzZysSv0b4lyWKNngRM4UpUggrkirvB0zU72TAm9z3axsV_FWvkG4rHaLxgMz1wKL1OukId6nQCqzIKgDAmbe9cud2J6LyBYf04uCYe9jA4zlILFkh6bJG4Fcbb2-5fVRODZRABaVCu35BN0eUYcg1-1jIeD9QkADNNDJmRGcduY")` }}
        ></div>

        <div className="p-6 text-center">
            <h1 id="times-up-title" className="text-[#1b0d14] tracking-tight text-2xl font-bold leading-tight">Time's Up!</h1>
            <p className="text-[#1b0d14] text-base font-normal leading-normal mt-2">
                {isFocusMode ? "Great job! Ready for your break?" : "Break's over! Time to focus."}
            </p>
        </div>

        <div className="flex flex-col gap-3 px-6 pb-6">
           {isFocusMode ? (
            <button onClick={onStartBreak} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-4 bg-[#f04299] text-[#fcf8fa] text-base font-bold">
              <span className="truncate">Start Break</span>
            </button>
          ) : (
             <button onClick={onRepeatFocus} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-4 bg-[#f04299] text-[#fcf8fa] text-base font-bold">
              <span className="truncate">Start Focus</span>
            </button>
          )}

          {isFocusMode && (
            <button onClick={onRepeatFocus} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-4 bg-[#f3e7ed] text-[#1b0d14] text-base font-bold">
              <span className="truncate">Repeat Focus</span>
            </button>
          )}

          <button onClick={onDismiss} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-4 bg-transparent text-[#1b0d14] text-base font-medium">
            <span className="truncate">Dismiss</span>
          </button>
        </div>
      </div>
    </div>
  );
};
