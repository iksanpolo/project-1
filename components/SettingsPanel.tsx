import React from 'react';
import { Settings } from '../types';

interface SettingsPanelProps {
  settings: Settings;
  onSettingsChange: (newSettings: Partial<Settings>) => void;
  isTimerActive: boolean;
  onCustomizeSoundClick: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSettingsChange, isTimerActive, onCustomizeSoundClick }) => {
  const handleCycleChange = (amount: number) => {
    onSettingsChange({ cycles: Math.max(1, settings.cycles + amount) });
  };

  const disabledClass = isTimerActive ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <div className={`bg-white p-4 pt-6 rounded-t-3xl shadow-2xl mt-auto ${disabledClass}`}>
      <h3 className="text-[#1b0d14] tracking-light text-2xl font-bold leading-tight px-4 text-left pb-4">Customize Durations</h3>
      <fieldset disabled={isTimerActive} className="flex flex-col gap-5 px-4">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label className="text-[#1b0d14] text-base font-medium" htmlFor="focus-duration">Focus Duration</label>
            <span className="text-[#1b0d14] font-medium">{settings.focusDuration} min</span>
          </div>
          <input
            id="focus-duration"
            type="range"
            min="5"
            max="60"
            step="1"
            value={settings.focusDuration}
            onChange={(e) => onSettingsChange({ focusDuration: parseInt(e.target.value, 10) })}
            className="w-full h-2 bg-[#e7cfdb] rounded-lg appearance-none cursor-pointer"
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label className="text-[#1b0d14] text-base font-medium" htmlFor="short-break">Short Break</label>
            <span className="text-[#1b0d14] font-medium">{settings.shortBreakDuration} min</span>
          </div>
          <input
            id="short-break"
            type="range"
            min="1"
            max="15"
            step="1"
            value={settings.shortBreakDuration}
            onChange={(e) => onSettingsChange({ shortBreakDuration: parseInt(e.target.value, 10) })}
            className="w-full h-2 bg-[#e7cfdb] rounded-lg appearance-none cursor-pointer"
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label className="text-[#1b0d14] text-base font-medium" htmlFor="long-break">Long Break</label>
            <span className="text-[#1b0d14] font-medium">{settings.longBreakDuration} min</span>
          </div>
          <input
            id="long-break"
            type="range"
            min="10"
            max="30"
            step="1"
            value={settings.longBreakDuration}
            onChange={(e) => onSettingsChange({ longBreakDuration: parseInt(e.target.value, 10) })}
            className="w-full h-2 bg-[#e7cfdb] rounded-lg appearance-none cursor-pointer"
          />
        </div>
        <div className="flex items-center justify-between">
          <label className="text-[#1b0d14] text-base font-medium" htmlFor="cycles">Cycles before Long Break</label>
          <div className="flex items-center gap-2">
            <button onClick={() => handleCycleChange(-1)} className="flex items-center justify-center w-8 h-8 rounded-full bg-[#f3e7ed] text-[#1b0d14] font-bold text-lg">-</button>
            <span className="text-[#1b0d14] font-medium w-8 text-center">{settings.cycles}</span>
            <button onClick={() => handleCycleChange(1)} className="flex items-center justify-center w-8 h-8 rounded-full bg-[#f3e7ed] text-[#1b0d14] font-bold text-lg">+</button>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 pb-4">
          <label className="text-[#1b0d14] text-base font-medium" htmlFor="sound-settings">Sounds</label>
          <button onClick={onCustomizeSoundClick} className="flex items-center gap-2 text-[#f04299] font-bold">
            <span>Customize</span>
            <span className="material-symbols-outlined">arrow_forward_ios</span>
          </button>
        </div>
      </fieldset>
    </div>
  );
};
