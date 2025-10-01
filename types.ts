export enum TimerMode {
  Focus = 'Focus',
  ShortBreak = 'ShortBreak',
  LongBreak = 'LongBreak',
}

export interface Settings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  cycles: number;
}

export enum VoiceOption {
  Pack = 'Pack',
  TTS = 'TTS',
}

export enum SoundEvent {
  PomodoroStart = 'PomodoroStart',
  FiveMinsRemaining = 'FiveMinsRemaining',
  OneMinRemaining = 'OneMinRemaining',
  PomodoroCompleted = 'PomodoroCompleted',
  PomodoroPausedResumed = 'PomodoroPausedResumed',
}

export interface SoundSettings {
  voiceOption: VoiceOption;
  masterVolume: number; // 0-100
  eventVolumes: Record<SoundEvent, number>; // 0-100
  vibrationEnabled: boolean;
  backgroundSoundEnabled: boolean;
}
