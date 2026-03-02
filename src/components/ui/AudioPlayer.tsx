import React, { useRef, useState, useEffect } from "react";

interface Track {
  title: string;
  file: string;
  tag: string;
  tagColor: string;
}

const TRACKS: Track[] = [
  {
    title: "17K Revenue Call",
    file: new URL("../../audio/17k Revenue Call.mp3.mp3", import.meta.url).href,
    tag: "High Value",
    tagColor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  {
    title: "23K Revenue Call",
    file: new URL("../../audio/23K Revenue Call.mp3.mp3", import.meta.url).href,
    tag: "High Value",
    tagColor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  {
    title: "Electrical Call",
    file: new URL("../../audio/Electrical Call.mp3", import.meta.url).href,
    tag: "Service",
    tagColor: "bg-orange-500/15 text-amber-300 border-orange-500/30",
  },
  {
    title: "Price Shopper Call",
    file: new URL("../../audio/Price Shopper Call.mp3.mp3", import.meta.url).href,
    tag: "Qualifier",
    tagColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
  {
    title: "Technician Status Call",
    file: new URL("../../audio/Technician Status Call.mp3", import.meta.url).href,
    tag: "Status",
    tagColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
];

function formatTime(sec: number): string {
  if (!isFinite(sec) || isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/* Animated waveform bars */
function Waveform({ playing }: { playing: boolean }) {
  const bars = 28;
  return (
    <div className="flex items-center gap-[3px] h-8">
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className="w-[3px] rounded-full bg-orange-400/80"
          style={{
            height: playing ? `${8 + Math.sin(i * 0.7) * 8 + 4}px` : "4px",
            animation: playing
              ? `wave-step ${1.2 + (i % 4) * 0.15}s ease-in-out infinite`
              : "none",
            animationDelay: `${i * 0.06}s`,
            transition: "height 0.2s ease",
          }}
        />
      ))}
    </div>
  );
}

export function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  /* Load + play when track changes */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || activeIdx === null) return;
    audio.src = TRACKS[activeIdx].file;
    audio.load();
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [activeIdx]);

  /* Time update */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setCurrentTime(audio.currentTime);
    const onLoad = () => setDuration(audio.duration);
    const onEnd = () => { setPlaying(false); setCurrentTime(0); };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoad);
    audio.addEventListener("ended", onEnd);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoad);
      audio.removeEventListener("ended", onEnd);
    };
  }, []);

  function togglePlay(idx: number) {
    const audio = audioRef.current;
    if (!audio) return;

    if (activeIdx === idx) {
      // Same track — toggle play/pause
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        audio.play().then(() => setPlaying(true));
      }
    } else {
      // Different track — switch
      setCurrentTime(0);
      setDuration(0);
      setPlaying(false);
      setActiveIdx(idx);
    }
  }

  function handleSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const audio = audioRef.current;
    if (!audio) return;
    const t = Number(e.target.value);
    audio.currentTime = t;
    setCurrentTime(t);
  }

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="space-y-3">
      {/* Hidden audio element */}
      <audio ref={audioRef} preload="metadata" />

      {TRACKS.map((track, idx) => {
        const isActive = activeIdx === idx;
        const isPlaying = isActive && playing;

        return (
          <div
            key={track.title}
            className={`group relative flex flex-col gap-3 rounded-2xl border p-5 transition-all duration-300 ${
              isActive
                ? "border-orange-500/40 bg-orange-500/5 shadow-[0_0_32px_rgba(34,211,238,0.12)]"
                : "border-white/6 bg-slate-900/50 hover:border-white/12 hover:bg-slate-900/70"
            }`}
          >
            {/* Top row: play button + title + tag */}
            <div className="flex items-center gap-4">
              {/* Play / Pause button */}
              <button
                onClick={() => togglePlay(idx)}
                aria-label={isPlaying ? "Pause" : "Play"}
                className={`relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                  isActive
                    ? "border-orange-400/50 bg-orange-500/15 text-amber-300 hover:bg-orange-500/25 shadow-[0_0_18px_rgba(34,211,238,0.3)]"
                    : "border-slate-600 bg-slate-800 text-slate-300 hover:border-orange-500/40 hover:text-amber-300"
                }`}
              >
                {isPlaying ? (
                  /* Pause icon */
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                ) : (
                  /* Play icon */
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 translate-x-[1px]">
                    <path d="M8 5.14v14l11-7-11-7z" />
                  </svg>
                )}
                {isPlaying && (
                  <span className="absolute inset-0 rounded-full bg-orange-400/20 animate-ping" />
                )}
              </button>

              {/* Title + tag */}
              <div className="flex flex-1 items-center justify-between gap-3 min-w-0">
                <div className="min-w-0">
                  <p className={`text-sm font-semibold truncate ${isActive ? "text-white" : "text-slate-200"}`}>
                    {track.title}
                  </p>
                  {isActive && (
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </p>
                  )}
                </div>
                <span className={`flex-shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold ${track.tagColor}`}>
                  {track.tag}
                </span>
              </div>
            </div>

            {/* Expanded: waveform + scrubber */}
            {isActive && (
              <div className="flex flex-col gap-2 pl-[60px]">
                <Waveform playing={isPlaying} />
                {/* Scrubber */}
                <div className="relative">
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    step={0.1}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full"
                    style={{
                      background: `linear-gradient(to right, #22d3ee ${progress}%, #1e293b ${progress}%)`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
