import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts } from "../theme";

/** Fades and slides its children up, starting at `delay` frames. */
export const FadeUp: React.FC<{ delay?: number; distance?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  delay = 0,
  distance = 36,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  return (
    <div style={{ opacity: s, transform: `translateY(${(1 - s) * distance}px)`, ...style }}>{children}</div>
  );
};

export const Eyebrow: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = colors.goldDeep }) => (
  <div
    style={{
      fontFamily: fonts.heading,
      fontWeight: 700,
      fontSize: 22,
      letterSpacing: 5,
      textTransform: "uppercase",
      color,
    }}
  >
    {children}
  </div>
);

/** Eyebrow + big title + subtitle, staggered in. */
export const Caption: React.FC<{
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  delay?: number;
  dark?: boolean;
  titleSize?: number;
  width?: number;
}> = ({ eyebrow, title, subtitle, delay = 0, dark = false, titleSize = 62, width = 900 }) => (
  <div style={{ width }}>
    {eyebrow && (
      <FadeUp delay={delay}>
        <Eyebrow color={dark ? colors.gold : colors.goldDeep}>{eyebrow}</Eyebrow>
      </FadeUp>
    )}
    <FadeUp delay={delay + 6}>
      <div
        style={{
          fontFamily: fonts.heading,
          fontWeight: 800,
          fontSize: titleSize,
          lineHeight: 1.08,
          letterSpacing: -1.5,
          color: dark ? colors.white : colors.ink,
          marginTop: eyebrow ? 14 : 0,
        }}
      >
        {title}
      </div>
    </FadeUp>
    {subtitle && (
      <FadeUp delay={delay + 14}>
        <div
          style={{
            fontFamily: fonts.body,
            fontSize: 28,
            lineHeight: 1.4,
            color: dark ? "rgba(255,255,255,0.72)" : colors.muted,
            marginTop: 18,
          }}
        >
          {subtitle}
        </div>
      </FadeUp>
    )}
  </div>
);

/** Warm cream (or dark) background with slow-moving gold glows. */
export const Backdrop: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 90) * 40;
  return (
    <AbsoluteFill
      style={{
        background: dark
          ? `linear-gradient(160deg, ${colors.dark} 0%, ${colors.darkWarm} 100%)`
          : `linear-gradient(160deg, ${colors.cream} 0%, ${colors.creamDeep} 100%)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 1100,
          borderRadius: "50%",
          left: -320 + drift,
          top: -520,
          background: `radial-gradient(circle, rgba(212,168,67,${dark ? 0.16 : 0.2}) 0%, transparent 62%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          right: -260 - drift,
          bottom: -420,
          background: `radial-gradient(circle, rgba(196,153,60,${dark ? 0.12 : 0.16}) 0%, transparent 62%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/** The Skoolms mark: dark tile with "SK" plus the wordmark. */
export const Logo: React.FC<{ size?: number; dark?: boolean; progress?: number }> = ({ size = 1, dark = false, progress = 1 }) => {
  const tile = 96 * size;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 26 * size }}>
      <div
        style={{
          width: tile,
          height: tile,
          borderRadius: 24 * size,
          background: colors.ink,
          border: `${2 * size}px solid #3D382F`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: colors.gold,
          fontFamily: fonts.logo,
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: 40 * size,
          transform: `scale(${progress})`,
          boxShadow: dark ? `0 0 ${40 * size}px rgba(212,168,67,0.35)` : "0 10px 30px rgba(35,32,27,0.25)",
        }}
      >
        SK
      </div>
      <div
        style={{
          fontFamily: fonts.logo,
          fontWeight: 700,
          fontSize: 92 * size,
          letterSpacing: -2 * size,
          color: dark ? colors.white : colors.ink,
          opacity: interpolate(progress, [0.6, 1], [0, 1], { extrapolateLeft: "clamp" }),
        }}
      >
        Skoolms<span style={{ color: colors.goldDeep, fontFamily: fonts.body }}>.</span>
      </div>
    </div>
  );
};

/** A rounded label pill. */
export const Pill: React.FC<{ children: React.ReactNode; bg?: string; color?: string; style?: React.CSSProperties }> = ({
  children,
  bg = colors.white,
  color = colors.ink,
  style,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      padding: "14px 24px",
      borderRadius: 999,
      background: bg,
      color,
      fontFamily: fonts.body,
      fontWeight: 700,
      fontSize: 24,
      boxShadow: "0 10px 30px -12px rgba(35,32,27,0.35)",
      border: `1px solid ${colors.border}`,
      ...style,
    }}
  >
    {children}
  </div>
);
