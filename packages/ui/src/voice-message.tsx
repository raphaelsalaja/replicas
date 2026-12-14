import { Button as SdkButton } from "@ui-sdk/react/button";
import type { ComponentProps, CSSProperties } from "react";
import { join } from "./utils";

function Root({ className, ...props }: ComponentProps<"div">) {
  return <div className={join("ui-voice-message", className)} {...props} />;
}

type PlayProps = Omit<ComponentProps<typeof SdkButton>, "className"> & { className?: string; playing?: boolean };

function Play({ className, playing = false, ...props }: PlayProps) {
  return (
    <SdkButton
      className={join("ui-voice-message-play", className)}
      aria-label={playing ? "Pause" : "Play"}
      data-playing={playing || undefined}
      {...props}
    >
      {playing ? (
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
          <rect x="4" y="3" width="3" height="10" rx="1" />
          <rect x="9" y="3" width="3" height="10" rx="1" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
          <path d="M5 3.4v9.2a.6.6 0 0 0 .9.52l7.6-4.6a.6.6 0 0 0 0-1.04l-7.6-4.6A.6.6 0 0 0 5 3.4z" />
        </svg>
      )}
    </SdkButton>
  );
}

type WaveformProps = Omit<ComponentProps<"div">, "children"> & { bars: number[]; progress?: number };

function Waveform({ className, bars, progress = 0, ...props }: WaveformProps) {
  const played = Math.round(bars.length * Math.min(Math.max(progress, 0), 1));
  return (
    <div className={join("ui-voice-message-waveform", className)} aria-hidden {...props}>
      {bars.map((height, index) => (
        <span
          key={`bar-${index}`}
          className="ui-voice-message-bar"
          data-played={index < played || undefined}
          style={{ "--bar-height": height } as CSSProperties}
        />
      ))}
    </div>
  );
}

function Speed({ className, ...props }: Omit<ComponentProps<typeof SdkButton>, "className"> & { className?: string }) {
  return <SdkButton className={join("ui-voice-message-speed", className)} {...props} />;
}

function Duration({ className, ...props }: ComponentProps<"span">) {
  return <span className={join("ui-voice-message-duration", className)} {...props} />;
}

export const VoiceMessage = {
  Root,
  Play,
  Waveform,
  Speed,
  Duration,
};
