import { useRef, useCallback } from 'react';

export const useAudio = (url: string) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Lazy initialization of Audio object
  const getAudio = useCallback(() => {
    if (!audioRef.current && typeof Audio !== 'undefined') {
      audioRef.current = new Audio(url);
    }
    return audioRef.current;
  }, [url]);


  const play = useCallback((volume: number = 1.0) => {
    const audio = getAudio();
    if (audio) {
      audio.volume = Math.max(0, Math.min(1, volume));
      audio.currentTime = 0;
      audio.play().catch(error => console.error("Audio play failed:", error));
    }
  }, [getAudio]);

  return play;
};
