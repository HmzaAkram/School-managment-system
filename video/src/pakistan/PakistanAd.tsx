import React from "react";
import { AbsoluteFill, Audio, getStaticFiles, interpolate, staticFile, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { PK_SCENES, SceneId, TRANSITION_FRAMES } from "./content";
import { AbsenceAlerts, CallToAction, Everything, FeeReminders, Hook, NoApp, Problems, Reveal } from "./scenes";

const SCENES: Record<SceneId, React.FC> = {
  hook: Hook,
  problems: Problems,
  reveal: Reveal,
  fees: FeeReminders,
  absence: AbsenceAlerts,
  everything: Everything,
  noApp: NoApp,
  cta: CallToAction,
};

/** Audio is optional: drop these files into video/public/audio/ and re-render. */
export const VOICEOVER_FILE = "audio/pk-voiceover.mp3";
export const MUSIC_FILE = "audio/music.mp3";

const hasFile = (name: string) => getStaticFiles().some((f) => f.name === name);

export const PakistanAd: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const hasVoice = hasFile(VOICEOVER_FILE);
  const hasMusic = hasFile(MUSIC_FILE);
  // Music sits under the voice; louder when there is no voice-over.
  const musicLevel = hasVoice ? 0.14 : 0.5;

  return (
    <AbsoluteFill style={{ background: "#1A1A1A" }}>
      <TransitionSeries>
        {PK_SCENES.flatMap((scene, i) => {
          const Scene = SCENES[scene.id];
          const items = [
            <TransitionSeries.Sequence key={scene.id} durationInFrames={scene.frames}>
              <Scene />
            </TransitionSeries.Sequence>,
          ];
          if (i < PK_SCENES.length - 1) {
            items.push(
              <TransitionSeries.Transition
                key={`${scene.id}-fade`}
                presentation={fade()}
                timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
              />,
            );
          }
          return items;
        })}
      </TransitionSeries>

      {hasVoice && <Audio src={staticFile(VOICEOVER_FILE)} />}
      {hasMusic && (
        <Audio
          src={staticFile(MUSIC_FILE)}
          loop
          volume={(f) =>
            interpolate(f, [0, 30, durationInFrames - 75, durationInFrames - 5], [0, musicLevel, musicLevel, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      )}
    </AbsoluteFill>
  );
};
