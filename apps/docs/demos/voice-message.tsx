"use client";

import { VoiceMessage } from "@replicas/ui";
import { useEffect, useState } from "react";

const bars = [0.3, 0.5, 0.4, 0.7, 0.9, 0.6, 0.4, 0.8, 1, 0.7, 0.5, 0.3, 0.6, 0.9, 0.8, 0.5, 0.4, 0.7, 0.6, 0.3, 0.5, 0.8, 0.6, 0.4, 0.3, 0.5, 0.7, 0.4];
const speeds = ["1×", "1.5×", "2×"];
const length = 8;

export default function VoiceMessageDemo() {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setElapsed((value) => {
        const next = value + 0.1 * Number.parseFloat(speeds[speed]);
        if (next < length) return next;
        setPlaying(false);
        return 0;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [playing, speed]);

  const shown = Math.ceil(playing || elapsed ? length - elapsed : length);

  return (
    <VoiceMessage.Root>
      <VoiceMessage.Play playing={playing} onClick={() => setPlaying(!playing)} />
      <VoiceMessage.Waveform bars={bars} progress={elapsed / length} />
      <VoiceMessage.Speed aria-label={`Playback speed ${speeds[speed]}`} onClick={() => setSpeed((speed + 1) % speeds.length)}>
        {speeds[speed]}
      </VoiceMessage.Speed>
      <VoiceMessage.Duration>0:{String(shown).padStart(2, "0")}</VoiceMessage.Duration>
    </VoiceMessage.Root>
  );
}
