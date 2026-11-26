import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts } from "../theme";

/** A phone showing the parent's chat with the school, as a parent would see it. */
export const Phone: React.FC<{
  width?: number;
  height?: number;
  contact: string;
  initials: string;
  clock?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ width = 410, height = 830, contact, initials, clock = "8:30", children, style }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 62,
      background: "#121212",
      padding: 14,
      boxShadow: "0 50px 100px -30px rgba(20,18,14,0.6), inset 0 0 0 2px #2b2b2b",
      ...style,
    }}
  >
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 48,
        overflow: "hidden",
        background: colors.waChat,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Status bar + chat header */}
      <div style={{ background: colors.waHeader, color: colors.white, paddingBottom: 14 }}>
        <div
          style={{
            height: 40,
            padding: "0 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: fonts.body,
            fontSize: 16,
            fontWeight: 700,
          }}
        >
          <span>{clock}</span>
          <div style={{ width: 110, height: 28, borderRadius: 14, background: "#0b0b0b" }} />
          <span style={{ letterSpacing: 2 }}>●●●</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "4px 18px 0" }}>
          <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              background: colors.gold,
              color: colors.ink,
              fontFamily: fonts.heading,
              fontWeight: 800,
              fontSize: 15,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {initials}
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontFamily: fonts.body,
                fontWeight: 700,
                fontSize: 19,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: 270,
              }}
            >
              {contact}
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 14, opacity: 0.8 }}>online</div>
          </div>
        </div>
      </div>
      <div style={{ flex: 1, padding: "18px 14px", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
        <div
          style={{
            alignSelf: "center",
            background: "#E1F2FB",
            color: "#55636B",
            fontFamily: fonts.body,
            fontSize: 14,
            fontWeight: 500,
            padding: "5px 12px",
            borderRadius: 8,
          }}
        >
          Today
        </div>
        {children}
      </div>
    </div>
  </div>
);

/** An incoming message. Pass Urdu lines with `rtl` so they use the Nastaliq font. */
export const Bubble: React.FC<{ appearAt: number; time: string; rtl?: boolean; lines: string[]; fontSize?: number; out?: boolean }> = ({
  appearAt,
  time,
  rtl = false,
  lines,
  fontSize,
  out = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < appearAt) return null;
  const s = spring({ frame: frame - appearAt, fps, config: { damping: 14, mass: 0.6 } });

  return (
    <div
      style={{
        alignSelf: out ? "flex-end" : "flex-start",
        maxWidth: "92%",
        background: out ? "#D9FDD3" : colors.white,
        borderRadius: 14,
        ...(out ? { borderTopRightRadius: 2 } : { borderTopLeftRadius: 2 }),
        padding: rtl ? "10px 14px 6px" : "10px 14px 6px",
        boxShadow: "0 1px 1px rgba(0,0,0,0.12)",
        transform: `scale(${0.6 + 0.4 * s})`,
        transformOrigin: out ? "top right" : "top left",
        opacity: Math.min(1, s * 1.5),
      }}
    >
      {lines.map((line, i) => (
        <div
          key={i}
          dir={rtl ? "rtl" : "ltr"}
          style={{
            fontFamily: rtl ? `${fonts.urdu}, ${fonts.body}` : fonts.body,
            fontSize: fontSize ?? (rtl ? 17 : 18),
            lineHeight: rtl ? 2.05 : 1.38,
            color: "#111B21",
            textAlign: rtl ? "right" : "left",
          }}
        >
          {line}
        </div>
      ))}
      <div style={{ textAlign: "right", fontFamily: fonts.body, fontSize: 12, color: "#667781", marginTop: 2 }}>{time}{out && <span style={{ color: "#53BDEB", marginLeft: 4 }}>✓✓</span>}</div>
    </div>
  );
};

/** "typing…" dots shown just before a message arrives. */
export const Typing: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  return (
    <div
      style={{
        alignSelf: "flex-start",
        background: colors.white,
        borderRadius: 14,
        borderTopLeftRadius: 2,
        padding: "14px 18px",
        display: "flex",
        gap: 6,
        boxShadow: "0 1px 1px rgba(0,0,0,0.12)",
      }}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 9,
            height: 9,
            borderRadius: 5,
            background: "#9AA5AB",
            transform: `translateY(${interpolate(Math.sin((frame - from) / 4 - i), [-1, 1], [3, -3])}px)`,
          }}
        />
      ))}
    </div>
  );
};
