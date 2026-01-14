import React, { useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// Using a royalty-free playful track
const BGM_URL = "https://cdn.pixabay.com/download/audio/2022/10/25/audio_5506093554.mp3?filename=funny-kids-123746.mp3"; 

const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <audio ref={audioRef} src={BGM_URL} loop />
      <button
        onClick={togglePlay}
        className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-rose-100 transition-colors text-rose-500"
        aria-label="Toggle music"
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>
    </div>
  );
};

export default AudioPlayer;