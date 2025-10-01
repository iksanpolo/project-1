import { Settings, TimerMode, SoundSettings, VoiceOption, SoundEvent } from './types';

export const DEFAULT_SETTINGS: Settings = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  cycles: 4,
};

export const MODE_LABELS: Record<TimerMode, string> = {
  [TimerMode.Focus]: 'Focus Time',
  [TimerMode.ShortBreak]: 'Short Break',
  [TimerMode.LongBreak]: 'Long Break',
};

export const ALARM_SOUND_URL = 'https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg';

export const DEFAULT_SOUND_SETTINGS: SoundSettings = {
  voiceOption: VoiceOption.Pack,
  masterVolume: 75,
  eventVolumes: {
    [SoundEvent.PomodoroStart]: 80,
    [SoundEvent.FiveMinsRemaining]: 60,
    [SoundEvent.OneMinRemaining]: 70,
    [SoundEvent.PomodoroCompleted]: 90,
    [SoundEvent.PomodoroPausedResumed]: 50,
  },
  vibrationEnabled: true,
  backgroundSoundEnabled: false,
};

export const SOUND_EVENT_LABELS: Record<SoundEvent, string> = {
  [SoundEvent.PomodoroStart]: 'Pomodoro Start',
  [SoundEvent.FiveMinsRemaining]: '5 Mins Remaining',
  [SoundEvent.OneMinRemaining]: '1 Min Remaining',
  [SoundEvent.PomodoroCompleted]: 'Pomodoro Completed',
  [SoundEvent.PomodoroPausedResumed]: 'Pomodoro Paused/Resumed',
};

// Placeholder URLs for different sound events
export const SOUND_EVENT_URLS: Record<SoundEvent, string> = {
  [SoundEvent.PomodoroStart]: 'https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg',
  [SoundEvent.FiveMinsRemaining]: 'https://actions.google.com/sounds/v1/notifications/quick_notice.ogg',
  [SoundEvent.OneMinRemaining]: 'https://actions.google.com/sounds/v1/notifications/quick_notice.ogg',
  [SoundEvent.PomodoroCompleted]: ALARM_SOUND_URL,
  [SoundEvent.PomodoroPausedResumed]: 'https://actions.google.com/sounds/v1/ui/ui_tap_reverse.ogg',
};
