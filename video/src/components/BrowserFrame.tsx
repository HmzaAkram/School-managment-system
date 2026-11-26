import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts } from "../theme";
import { Icon } from "./Icon";

/** Screenshots are captured at 1600x1000 CSS px (x2 for sharpness). */
export const SHOT_W = 1600;
export const SHOT_H = 1000;
const ASPECT = SHOT_W / SHOT_H;

export type Rect = { x: number; y: number; w: number; h: number };
/** A camera position: the centre and width (in screenshot px) to show at a frame. */
export type CameraKey = { frame: number; cx: number; cy: number; w: number };

export const FULL: Omit<CameraKey, "frame"> = { cx: SHOT_W / 2, cy: SHOT_H / 2, w: SHOT_W };

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

/** Smoothly move the camera between keyframes. */
export function cameraAt(frame: number, keys: CameraKey[]): Rect {
  let a = keys[0];
  let b = keys[keys.length - 1];
  if (frame <= a.frame) b = a;
  else if (frame >= b.frame) a = b;
  else {
    for (let i = 0; i < keys.length - 1; i++) {
      if (frame >= keys[i].frame && frame <= keys[i + 1].frame) {
        a = keys[i];
        b = keys[i + 1];
        break;
      }
    }
  }
  const t = a === b ? 1 : Easing.inOut(Easing.cubic)((frame - a.frame) / (b.frame - a.frame));
  const w = a.w + (b.w - a.w) * t;
  const h = w / ASPECT;
  const cx = a.cx + (b.cx - a.cx) * t;
  const cy = a.cy + (b.cy - a.cy) * t;
  return { x: clamp(cx - w / 2, 0, SHOT_W - w), y: clamp(cy - h / 2, 0, SHOT_H - h), w, h };
}

export type ToView = (x: number, y: number) => { x: number; y: number };

export const BrowserFrame: React.FC<{
  width: number;
  /** Screenshot paths in /public with their opacity (for cross-fades). */
  shots: { src: string; opacity?: number }[];
  camera: Rect;
  label?: string;
  overlay?: (toView: ToView, scale: number) => React.ReactNode;
  style?: React.CSSProperties;
}> = ({ width, shots, camera, label = "Skoolms · School Admin", overlay, style }) => {
  const height = width / ASPECT;
  const scale = width / camera.w;
  const toView: ToView = (x, y) => ({ x: (x - camera.x) * scale, y: (y - camera.y) * scale });

  return (
    <div
      style={{
        width,
        borderRadius: 18,
        overflow: "hidden",
        background: colors.white,
        border: "1px solid #E2DBCD",
        boxShadow: "0 40px 90px -30px rgba(35,32,27,0.45), 0 12px 30px -12px rgba(35,32,27,0.25)",
        ...style,
      }}
    >
      <div
        style={{
          height: 44,
          background: "#F3F0EA",
          borderBottom: "1px solid #E6E0D4",
          display: "flex",
          alignItems: "center",
          padding: "0 18px",
          gap: 8,
        }}
      >
        {["#E7796E", "#E9C46A", "#7BC47F"].map((c) => (
          <div key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />
        ))}
        <div
          style={{
            margin: "0 auto",
            height: 28,
            padding: "0 18px",
            borderRadius: 14,
            background: colors.white,
            border: "1px solid #E6E0D4",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: fonts.body,
            fontSize: 15,
            color: colors.muted,
          }}
        >
          <Icon name="lock" size={14} color={colors.muted} />
          {label}
        </div>
        <div style={{ width: 52 }} />
      </div>
      <div style={{ position: "relative", width, height, overflow: "hidden", background: colors.cream }}>
        {shots.map(({ src, opacity = 1 }) => (
          <Img
            key={src}
            src={staticFile(src)}
            style={{
              position: "absolute",
              left: -camera.x * scale,
              top: -camera.y * scale,
              width: SHOT_W * scale,
              height: SHOT_H * scale,
              opacity,
            }}
          />
        ))}
        {overlay?.(toView, scale)}
      </div>
    </div>
  );
};

/** A gold outline with a soft spotlight around one area of the screenshot. */
export const Highlight: React.FC<{ toView: ToView; scale: number; rect: Rect; opacity: number; radius?: number }> = ({
  toView,
  scale,
  rect,
  opacity,
  radius = 16,
}) => {
  const p = toView(rect.x, rect.y);
  return (
    <div
      style={{
        position: "absolute",
        left: p.x,
        top: p.y,
        width: rect.w * scale,
        height: rect.h * scale,
        borderRadius: radius,
        border: `4px solid ${colors.gold}`,
        boxShadow: `0 0 0 9999px rgba(24,22,18,${0.38 * opacity}), 0 0 30px rgba(212,168,67,0.7)`,
        opacity,
      }}
    />
  );
};

/**
 * A mouse pointer that glides from one point to another (screenshot px) and
 * clicks at `clickFrame`, with a ripple.
 */
export const Cursor: React.FC<{
  toView: ToView;
  from: { x: number; y: number };
  to: { x: number; y: number };
  moveStart: number;
  moveEnd: number;
  clickFrame: number;
  appear?: number;
  disappear?: number;
}> = ({ toView, from, to, moveStart, moveEnd, clickFrame, appear = moveStart - 8, disappear = 9999 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = interpolate(frame, [moveStart, moveEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const pos = toView(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t);
  const opacity =
    interpolate(frame, [appear, appear + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [disappear, disappear + 8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const press = frame >= clickFrame && frame < clickFrame + 6 ? 0.85 : 1;
  const ripple = spring({ frame: frame - clickFrame, fps, config: { damping: 30, mass: 0.6 } });
  const showRipple = frame >= clickFrame && frame < clickFrame + 22;

  return (
    <>
      {showRipple && (
        <div
          style={{
            position: "absolute",
            left: pos.x - 40 * ripple,
            top: pos.y - 40 * ripple,
            width: 80 * ripple,
            height: 80 * ripple,
            borderRadius: "50%",
            border: `4px solid ${colors.gold}`,
            opacity: 1 - interpolate(frame, [clickFrame, clickFrame + 22], [0, 1]),
          }}
        />
      )}
      <svg
        width={38}
        height={38}
        viewBox="0 0 24 24"
        style={{
          position: "absolute",
          left: pos.x - 6,
          top: pos.y - 3,
          opacity,
          transform: `scale(${press})`,
          transformOrigin: "6px 3px",
          filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.35))",
        }}
      >
        <path d="M4 2 L4 19 L8.5 14.8 L11.6 21.5 L14.4 20.3 L11.4 13.7 L17.6 13.4 Z" fill="#fff" stroke="#111" strokeWidth={1.4} strokeLinejoin="round" />
      </svg>
    </>
  );
};
