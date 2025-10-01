import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { TimerMode, Settings, SoundSettings, SoundEvent } from './types';
import { DEFAULT_SETTINGS, DEFAULT_SOUND_SETTINGS, SOUND_EVENT_URLS, MODE_LABELS } from './constants';
import { useTimer } from './hooks/useTimer';
import { useAudio } from './hooks/useAudio';
import { TimerDisplay } from './components/TimerDisplay';
import { Controls } from './components/Controls';
import { SettingsPanel } from './components/SettingsPanel';
import { TimesUpScreen } from './components/TimesUpScreen';
import { SoundSettingsScreen } from './components/SoundSettingsScreen';

enum Screen {
  Timer,
  SoundSettings,
}

const getDurationInSeconds = (mode: TimerMode, settings: Settings): number => {
  switch (mode) {
    case TimerMode.Focus:
      return settings.focusDuration * 60;
    case TimerMode.ShortBreak:
      return settings.shortBreakDuration * 60;
    case TimerMode.LongBreak:
      return settings.longBreakDuration * 60;
    default:
      return settings.focusDuration * 60;
  }
};

const showNotification = (mode: TimerMode) => {
  if (!('Notification' in window)) return;

  if (Notification.permission === 'granted') {
    new Notification("Time's Up!", {
      body: `Your ${MODE_LABELS[mode].toLowerCase()} session has ended.`,
      icon: 'https://lh3.googleusercontent.com/a/ACg8ocK_3_x3i-hB13-N5A5cw5f8i2QQUmoa5x1g2tqJqGYIkg=s96-c',
    });
  }
};

function App() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [soundSettings, setSoundSettings] = useState<SoundSettings>(DEFAULT_SOUND_SETTINGS);
  const [mode, setMode] = useState<TimerMode>(TimerMode.Focus);
  const [cycleCount, setCycleCount] = useState(0);
  const [showTimesUpScreen, setShowTimesUpScreen] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Timer);
  
  const playPomodoroStart = useAudio(SOUND_EVENT_URLS[SoundEvent.PomodoroStart]);
  const playFiveMinsRemaining = useAudio(SOUND_EVENT_URLS[SoundEvent.FiveMinsRemaining]);
  const playOneMinRemaining = useAudio(SOUND_EVENT_URLS[SoundEvent.OneMinRemaining]);
  const playPomodoroCompleted = useAudio(SOUND_EVENT_URLS[SoundEvent.PomodoroCompleted]);
  const playPomodoroPausedResumed = useAudio(SOUND_EVENT_URLS[SoundEvent.PomodoroPausedResumed]);

  const playSounds = useMemo(() => ({
    [SoundEvent.PomodoroStart]: playPomodoroStart,
    [SoundEvent.FiveMinsRemaining]: playFiveMinsRemaining,
    [SoundEvent.OneMinRemaining]: playOneMinRemaining,
    [SoundEvent.PomodoroCompleted]: playPomodoroCompleted,
    [SoundEvent.PomodoroPausedResumed]: playPomodoroPausedResumed,
  }), [playPomodoroStart, playFiveMinsRemaining, playOneMinRemaining, playPomodoroCompleted, playPomodoroPausedResumed]);

  const playSoundWithSettings = useCallback((event: SoundEvent) => {
    const masterVol = soundSettings.masterVolume / 100;
    const eventVol = soundSettings.eventVolumes[event] / 100;
    playSounds[event](masterVol * eventVol);
    if (soundSettings.vibrationEnabled && 'vibrate' in navigator) {
      navigator.vibrate(200);
    }
  }, [soundSettings, playSounds]);

  const handleTimerComplete = useCallback(() => {
    playSoundWithSettings(SoundEvent.PomodoroCompleted);
    showNotification(mode);
    setShowTimesUpScreen(true);
    if (mode === TimerMode.Focus) {
      setCycleCount(prev => prev + 1);
    }
  }, [mode, playSoundWithSettings]);

  const durationInSeconds = useMemo(() => getDurationInSeconds(mode, settings), [mode, settings]);
  
  const { secondsLeft, isActive, start, pause, reset } = useTimer({
    durationInSeconds,
    onComplete: handleTimerComplete,
  });

  useEffect(() => {
    if (isActive) {
        if (mode === TimerMode.Focus) {
            if (secondsLeft === 5 * 60) {
                playSoundWithSettings(SoundEvent.FiveMinsRemaining);
            } else if (secondsLeft === 1 * 60) {
                playSoundWithSettings(SoundEvent.OneMinRemaining);
            }
        }
    }
  }, [secondsLeft, isActive, mode, playSoundWithSettings]);
  
  const handleStartPause = () => {
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
    if (isActive) {
      pause();
      playSoundWithSettings(SoundEvent.PomodoroPausedResumed);
    } else {
      start();
      const isFreshStart = secondsLeft === durationInSeconds;
      playSoundWithSettings(isFreshStart ? SoundEvent.PomodoroStart : SoundEvent.PomodoroPausedResumed);
    }
  };

  const handleReset = () => {
    reset();
    if(isActive) {
        playSoundWithSettings(SoundEvent.PomodoroPausedResumed);
    }
  }
  
  const handleSettingsChange = (newSettings: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const changeMode = useCallback((newMode: TimerMode, autoStart = false) => {
      setMode(newMode);
      setShowTimesUpScreen(false);
      if (autoStart) {
        setTimeout(() => start(), 100);
      }
  }, [start]);

  const handleStartBreak = () => {
    const nextMode = cycleCount % settings.cycles === 0 ? TimerMode.LongBreak : TimerMode.ShortBreak;
    changeMode(nextMode, true);
  };
  
  const handleRepeatFocus = () => {
    changeMode(TimerMode.Focus, true);
  };
  
  const handleDismiss = () => {
    let nextMode = TimerMode.Focus;
    if (mode === TimerMode.Focus) {
        nextMode = cycleCount % settings.cycles === 0 ? TimerMode.LongBreak : TimerMode.ShortBreak;
    }
    changeMode(nextMode, false);
  };

  useEffect(() => {
    setCycleCount(0);
  }, [settings.cycles]);

  if (currentScreen === Screen.SoundSettings) {
    return (
      <SoundSettingsScreen 
        settings={soundSettings}
        onSettingsChange={setSoundSettings}
        onBack={() => setCurrentScreen(Screen.Timer)}
      />
    );
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-[#fcf8fa]">
      {showTimesUpScreen && (
        <TimesUpScreen
          isFocusMode={mode === TimerMode.Focus}
          onStartBreak={handleStartBreak}
          onRepeatFocus={handleRepeatFocus}
          onDismiss={handleDismiss}
        />
      )}
      <div className="flex items-center p-4 pb-2 justify-between">
        <div className="w-12"></div>
        <h2 className="text-[#1b0d14] text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Pomodoro Timer
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button onClick={() => setCurrentScreen(Screen.SoundSettings)} className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 bg-transparent text-[#1b0d14] gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
            <span className="material-symbols-outlined text-[#1b0d14]">settings</span>
          </button>
        </div>
      </div>
      
      <main className="flex-grow flex flex-col items-center justify-center px-4">
        <TimerDisplay 
            secondsLeft={secondsLeft}
            totalSeconds={durationInSeconds}
            mode={mode}
        />
        <div className="mt-4 flex justify-center h-48 items-center">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-xUle_5TqColrr8ba7Vxv9yt1mMrxmpU89QSZMegNajqurhRhGm3FlItQnvJywvEHDeXG5iRSa2aBrWbwzlpIOXYqSHo-UPQrIvbcoihjrP4l_kZHvP9AcelTQyO5guDi47aYDvaVxrDvpEju_AoqSZN0DjHD9sOSp9-S0_WoJVZ1EgBQxTu2Ifj72K4DT47ncRWUu7gRAR-vZDuHGDIg8_D1-j6TA7D1kUy0fCaGkOv7rOJ3cBuO6vVxEyM5jlsSsW4lKGMIuRE" 
              alt="Cute anime girl in pink uniform" 
              className="h-full w-auto animate-bob" 
            />
        </div>
        <Controls 
          isActive={isActive}
          onStartPause={handleStartPause}
          onReset={handleReset}
        />
      </main>

      <SettingsPanel
        settings={settings}
        onSettingsChange={handleSettingsChange}
        isTimerActive={isActive}
        onCustomizeSoundClick={() => setCurrentScreen(Screen.SoundSettings)}
      />
    </div>
  );
}

export default App;
