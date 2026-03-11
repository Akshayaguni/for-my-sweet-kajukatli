import { useEffect, useRef, useState } from "react";

const MUSIC_URL = "/music.mp3.mp3";

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.2;
    // Attempt autoplay; browsers may require a user gesture.
    const playAttempt = audio.play();
    if (playAttempt !== undefined) {
      playAttempt
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="sticky bottom-6 z-40 mx-auto flex max-w-6xl justify-end px-6">
      <div className="flex items-center gap-4 rounded-full bg-white/80 px-6 py-3 shadow-soft backdrop-blur dark:bg-slate-900/80">
        <span className="text-sm font-semibold text-rose-500">Romantic Music 🎵</span>
        <button
          type="button"
          onClick={togglePlay}
          className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:scale-105"
        >
          {isPlaying ? "Pause ❣️" : "Play 💗"}
        </button>
        <audio ref={audioRef} src={MUSIC_URL} loop />
      </div>
    </div>
  );
}
