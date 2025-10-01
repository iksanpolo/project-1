import React, { useMemo, useCallback } from 'react';
import { SoundSettings, SoundEvent } from '../types';
import { SOUND_EVENT_LABELS, SOUND_EVENT_URLS } from '../constants';
import { useAudio } from '../hooks/useAudio';

interface SoundSettingsScreenProps {
  settings: SoundSettings;
  onSettingsChange: (newSettings: SoundSettings) => void;
  onBack: () => void;
}

const soundEvents = Object.keys(SOUND_EVENT_LABELS) as SoundEvent[];

export const SoundSettingsScreen: React.FC<SoundSettingsScreenProps> = ({ settings, onSettingsChange, onBack }) => {

  const playPomodoroStart = useAudio(SOUND_EVENT_URLS[SoundEvent.PomodoroStart]);
  const playFiveMinsRemaining = useAudio(SOUND_EVENT_URLS[SoundEvent.FiveMinsRemaining]);
  const playOneMinRemaining = useAudio(SOUND_EVENT_URLS[SoundEvent.OneMinRemaining]);
  const playPomodoroCompleted = useAudio(SOUND_EVENT_URLS[SoundEvent.PomodoroCompleted]);
  const playPomodoroPausedResumed = useAudio(SOUND_EVENT_URLS[SoundEvent.PomodoroPausedResumed]);

  const playSoundHooks = useMemo(() => ({
    [SoundEvent.PomodoroStart]: playPomodoroStart,
    [SoundEvent.FiveMinsRemaining]: playFiveMinsRemaining,
    [SoundEvent.OneMinRemaining]: playOneMinRemaining,
    [SoundEvent.PomodoroCompleted]: playPomodoroCompleted,
    [SoundEvent.PomodoroPausedResumed]: playPomodoroPausedResumed,
  }), [playPomodoroStart, playFiveMinsRemaining, playOneMinRemaining, playPomodoroCompleted, playPomodoroPausedResumed]);

  const handleMasterVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSettingsChange({ ...settings, masterVolume: parseInt(e.target.value, 10) });
  };
  
  const handleEventVolumeChange = (event: SoundEvent, value: number) => {
    onSettingsChange({
      ...settings,
      eventVolumes: { ...settings.eventVolumes, [event]: value },
    });
  };

  const handleVibrationToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSettingsChange({ ...settings, vibrationEnabled: e.target.checked });
  };

  const handleBackgroundSoundToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSettingsChange({ ...settings, backgroundSoundEnabled: e.target.checked });
  };

  const playPreview = useCallback((event: SoundEvent) => {
    const masterVol = settings.masterVolume / 100;
    const eventVol = settings.eventVolumes[event] / 100;
    playSoundHooks[event](masterVol * eventVol);
  }, [settings, playSoundHooks]);

  const testVoice = () => {
    // This is a simple test, we'll use the 'completed' sound.
    playPreview(SoundEvent.PomodoroCompleted);
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-[#fdf7f9]" style={{ fontFamily: '"Spline Sans", "Noto Sans", sans-serif' }}>
        <style>{`
          input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none; appearance: none;
            width: 16px; height: 16px;
            background: #f04299;
            border-radius: 50%; cursor: pointer;
          }
          input[type="range"]::-moz-range-thumb {
            width: 16px; height: 16px;
            background: #f04299;
            border-radius: 50%; cursor: pointer;
          }
        `}</style>
      <div className="flex items-center bg-[#fdf7f9] p-4 pb-2 justify-between sticky top-0 z-10">
        <button onClick={onBack} className="text-[#3b2b32] flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-[#f3e7ed]">
          <span className="material-symbols-outlined !text-3xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#3b2b32] text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Sound Settings</h2>
        <div className="flex size-12 shrink-0"></div>
      </div>
      <div className="flex flex-col gap-6 p-4">
        <div className="flex flex-col items-stretch justify-start rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] bg-white overflow-hidden">
          <div className="flex flex-col items-stretch justify-center gap-1 p-4">
            <p className="text-[#3b2b32] text-lg font-bold leading-tight tracking-[-0.015em]">Voice Options</p>
            <p className="text-[#a88294] text-base font-normal leading-normal">Select your preferred voice for announcements.</p>
          </div>
          <div className="flex flex-col">
            {/* These are placeholders for future functionality */}
            <div className="flex items-center gap-4 bg-white px-4 min-h-14 justify-between border-t border-[#f3e7ed] opacity-50">
              <div className="flex items-center gap-4">
                <div className="text-[#3b2b32] flex items-center justify-center rounded-lg bg-[#f9f2f5] shrink-0 size-10"><span className="material-symbols-outlined">record_voice_over</span></div>
                <p className="text-[#3b2b32] text-base font-normal leading-normal flex-1 truncate">Voice Pack Selection</p>
              </div>
              <div className="shrink-0"><div className="text-[#3b2b32] flex size-7 items-center justify-center"><span className="material-symbols-outlined">arrow_forward_ios</span></div></div>
            </div>
            <div className="flex items-center gap-4 bg-white px-4 min-h-14 justify-between border-t border-[#f3e7ed] opacity-50">
              <div className="flex items-center gap-4">
                <div className="text-[#3b2b32] flex items-center justify-center rounded-lg bg-[#f9f2f5] shrink-0 size-10"><span className="material-symbols-outlined">text_to_speech</span></div>
                <p className="text-[#3b2b32] text-base font-normal leading-normal flex-1 truncate">Text-to-Speech (TTS) Voice</p>
              </div>
              <div className="shrink-0"><div className="text-[#3b2b32] flex size-7 items-center justify-center"><span className="material-symbols-outlined">arrow_forward_ios</span></div></div>
            </div>
          </div>
          <div className="flex px-4 py-4 border-t border-[#f3e7ed]">
            <button onClick={testVoice} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 flex-1 bg-[#f3e7ed] text-[#3b2b32] gap-2 pl-4 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#ebdce3]">
              <div className="text-[#3b2b32]"><span className="material-symbols-outlined">play_circle</span></div>
              <span className="truncate">Test Voice</span>
            </button>
          </div>
        </div>
        <div className="flex flex-col items-stretch justify-start rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] bg-white overflow-hidden">
          <div className="p-4"><p className="text-[#3b2b32] text-lg font-bold leading-tight tracking-[-0.015em]">Volume Control</p></div>
          <div className="flex flex-col gap-4 p-4 border-t border-[#f3e7ed]">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <p className="text-[#3b2b32] text-base font-normal leading-normal">Master Volume</p>
                <span className="material-symbols-outlined text-[#3b2b32]">{settings.masterVolume > 50 ? 'volume_up' : settings.masterVolume > 0 ? 'volume_down' : 'volume_mute'}</span>
              </div>
              <input type="range" min="0" max="100" value={settings.masterVolume} onChange={handleMasterVolumeChange} className="w-full h-2 bg-[#f3e7ed] rounded-lg appearance-none cursor-pointer" />
            </div>
            <div className="flex flex-col gap-4">
              {soundEvents.map(event => (
                <div key={event} className="flex items-center justify-between">
                  <p className="text-[#3b2b32] text-base font-normal leading-normal">{SOUND_EVENT_LABELS[event]}</p>
                  <div className="flex items-center gap-4">
                    <input type="range" min="0" max="100" value={settings.eventVolumes[event]} onChange={e => handleEventVolumeChange(event, parseInt(e.target.value, 10))} className="w-32 h-2 bg-[#f3e7ed] rounded-lg appearance-none cursor-pointer" />
                    <button onClick={() => playPreview(event)} className="text-[#3b2b32] cursor-pointer"><span className="material-symbols-outlined">play_arrow</span></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-stretch justify-start rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] bg-white overflow-hidden">
          <div className="p-4"><p className="text-[#3b2b32] text-lg font-bold leading-tight tracking-[-0.015em]">Additional Options</p></div>
          <div className="flex flex-col border-t border-[#f3e7ed]">
            <div className="flex items-center gap-4 bg-white px-4 min-h-14 justify-between">
              <div className="flex items-center gap-4">
                <div className="text-[#3b2b32] flex items-center justify-center rounded-lg bg-[#f9f2f5] shrink-0 size-10"><span className="material-symbols-outlined">vibration</span></div>
                <p className="text-[#3b2b32] text-base font-normal leading-normal flex-1 truncate">Vibration Feedback</p>
              </div>
              <div className="shrink-0">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" value="" className="sr-only peer" checked={settings.vibrationEnabled} onChange={handleVibrationToggle} />
                  <div className="w-11 h-6 bg-[#f3e7ed] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#f04299]"></div>
                </label>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white px-4 min-h-14 justify-between border-t border-[#f3e7ed] opacity-50">
              <div className="flex items-center gap-4">
                <div className="text-[#3b2b32] flex items-center justify-center rounded-lg bg-[#f9f2f5] shrink-0 size-10"><span className="material-symbols-outlined">notifications_active</span></div>
                <p className="text-[#3b2b32] text-base font-normal leading-normal flex-1 truncate">Sound in Background</p>
              </div>
              <div className="shrink-0">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" value="" className="sr-only peer" checked={settings.backgroundSoundEnabled} onChange={handleBackgroundSoundToggle} disabled/>
                  <div className="w-11 h-6 bg-[#f3e7ed] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#f04299]"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-5 bg-[#fdf7f9]"></div>
    </div>
  );
};
