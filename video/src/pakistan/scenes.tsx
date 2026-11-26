import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts } from "../theme";
import { BrowserFrame, CameraKey, Cursor, FULL, Highlight, cameraAt } from "../components/BrowserFrame";
import { Icon, IconName } from "../components/Icon";
import { Bubble, Phone, Typing } from "../components/Phone";
import { Backdrop, Caption, Eyebrow, FadeUp, Logo, Pill } from "../components/Text";
import { PK } from "./content";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fade = (frame: number, start: number, end: number) => interpolate(frame, [start, end], [0, 1], clamp);
const shot = (name: string) => `screens/pk/${name}`;

/** Phone that slides in from the right at `enterAt`. */
const SlideInPhone: React.FC<{ enterAt: number; children: React.ReactNode }> = ({ enterAt, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - enterAt, fps, config: { damping: 16, mass: 0.8 } });
  return (
    <div style={{ position: "absolute", left: 1385, top: 125, transform: `translateX(${(1 - s) * 700}px) rotate(${(1 - s) * 8}deg)` }}>
      <Phone contact={PK.school} initials={PK.schoolInitials}>
        {children}
      </Phone>
    </div>
  );
};

/** Browser frame that rises into place. */
const useRise = (delay: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  return { opacity: s, transform: `translateY(${(1 - s) * 80}px)` };
};

// ───────────────────────────── 1. Hook ─────────────────────────────

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const dim = interpolate(frame, [100, 118], [1, 0.32], clamp);
  const lines: { icon: IconName; text: string }[] = [
    { icon: "book", text: "Paper registers." },
    { icon: "banknote", text: "Unpaid fees." },
    { icon: "phone", text: "Endless phone calls." },
  ];

  return (
    <AbsoluteFill>
      <Backdrop dark />
      <AbsoluteFill style={{ justifyContent: "center", paddingLeft: 210, gap: 26 }}>
        {lines.map((line, i) => (
          <FadeUp key={line.text} delay={8 + i * 24} distance={50}>
            <div style={{ display: "flex", alignItems: "center", gap: 36, opacity: dim }}>
              <div
                style={{
                  width: 104,
                  height: 104,
                  borderRadius: 28,
                  background: "rgba(212,168,67,0.12)",
                  border: "1px solid rgba(212,168,67,0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name={line.icon} size={52} color={colors.gold} />
              </div>
              <div style={{ fontFamily: fonts.heading, fontWeight: 800, fontSize: 100, letterSpacing: -3, color: colors.white }}>
                {line.text}
              </div>
            </div>
          </FadeUp>
        ))}
        <FadeUp delay={108} distance={30}>
          <div style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 66, color: colors.gold, marginTop: 34, letterSpacing: -1 }}>
            Every month, the same story.
          </div>
        </FadeUp>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───────────────────────────── 2. Problems ─────────────────────────────

export const Problems: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards: { icon: IconName; title: string; text: string }[] = [
    { icon: "wallet", title: "Chasing fee defaulters by hand", text: "Registers, calls and reminders, and the dues still pile up." },
    { icon: "userX", title: "Parents hear about absences too late", text: "A child misses school and nobody at home knows." },
    { icon: "monitor", title: "Software the staff never use", text: "Too complicated, so it sits unused." },
  ];

  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 70 }}>
        <FadeUp>
          <div style={{ textAlign: "center" }}>
            <Eyebrow>Sound familiar?</Eyebrow>
            <div style={{ fontFamily: fonts.heading, fontWeight: 800, fontSize: 70, letterSpacing: -2, color: colors.ink, marginTop: 14 }}>
              Running a school shouldn&apos;t feel like this.
            </div>
          </div>
        </FadeUp>
        <div style={{ display: "flex", gap: 40 }}>
          {cards.map((card, i) => {
            const s = spring({ frame: frame - (26 + i * 26), fps, config: { damping: 14, mass: 0.7 } });
            return (
              <div
                key={card.title}
                style={{
                  width: 500,
                  minHeight: 330,
                  background: colors.white,
                  borderRadius: 28,
                  padding: 40,
                  border: `1px solid ${colors.border}`,
                  boxShadow: "0 30px 60px -30px rgba(35,32,27,0.35)",
                  opacity: Math.min(1, s * 1.4),
                  transform: `translateY(${(1 - s) * 90}px) scale(${0.9 + 0.1 * s})`,
                }}
              >
                <div
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 22,
                    background: colors.redSoft,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name={card.icon} size={44} color={colors.red} />
                </div>
                <div style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 38, lineHeight: 1.15, color: colors.ink, marginTop: 30 }}>
                  {card.title}
                </div>
                <div style={{ fontFamily: fonts.body, fontSize: 26, lineHeight: 1.4, color: colors.muted, marginTop: 14 }}>{card.text}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───────────────────────────── 3. Reveal ─────────────────────────────

export const Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame: frame - 4, fps, config: { damping: 11, mass: 0.9 } });
  const underline = interpolate(frame, [52, 80], [0, 1], { ...clamp });

  return (
    <AbsoluteFill>
      <Backdrop dark />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <Logo size={1.35} dark progress={logo} />
        <FadeUp delay={30}>
          <div style={{ marginTop: 54, textAlign: "center" }}>
            <div style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 58, color: colors.white, letterSpacing: -1 }}>
              School management that works on <span style={{ color: colors.wa }}>WhatsApp</span>.
            </div>
            <div
              style={{
                height: 5,
                borderRadius: 3,
                margin: "22px auto 0",
                width: 560 * underline,
                background: `linear-gradient(90deg, ${colors.goldDeep}, ${colors.gold})`,
              }}
            />
          </div>
        </FadeUp>
        <FadeUp delay={58}>
          <div style={{ marginTop: 40 }}>
            <Pill bg="rgba(212,168,67,0.14)" color={colors.gold} style={{ border: "1px solid rgba(212,168,67,0.4)", boxShadow: "none" }}>
              Built for schools in Pakistan
            </Pill>
          </div>
        </FadeUp>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ───────────────────────────── 4. Fee reminders ─────────────────────────────

// Positions on the 1600x1000 Parent Alerts screenshot.
const TOTAL_OVERDUE_CARD = { x: 604, y: 357, w: 312, h: 82 };
const FIRST_ROW = { x: 288, y: 558, w: 1264, h: 76 };
const FIRST_ROW_WHATSAPP = { x: 1476, y: 594 };

export const FeeReminders: React.FC = () => {
  const frame = useCurrentFrame();
  const camera = cameraAt(frame, [
    { frame: 0, ...FULL },
    { frame: 45, ...FULL },
    { frame: 80, cx: 900, cy: 420, w: 1000 },
    { frame: 140, cx: 900, cy: 420, w: 1000 },
    { frame: 175, cx: 920, cy: 640, w: 1300 },
  ] as CameraKey[]);
  const sent = fade(frame, 214, 226);

  return (
    <AbsoluteFill>
      <Backdrop />
      <div style={{ position: "absolute", left: 110, top: 62 }}>
        <Caption
          eyebrow="Fee reminders"
          title="Every defaulter. One tap."
          subtitle="A polite WhatsApp reminder in Urdu, Roman Urdu or English."
          width={1180}
        />
      </div>
      <div style={{ position: "absolute", left: 110, top: 290, ...useRise(10) }}>
        <BrowserFrame
          width={1130}
          shots={[{ src: shot("alerts-fees.jpg") }, { src: shot("alerts-fees-sent.jpg"), opacity: sent }]}
          camera={camera}
          overlay={(toView, scale) => (
            <>
              <Highlight toView={toView} scale={scale} rect={TOTAL_OVERDUE_CARD} opacity={fade(frame, 82, 96) * (1 - fade(frame, 136, 148))} />
              <Highlight toView={toView} scale={scale} rect={FIRST_ROW} opacity={fade(frame, 232, 246) * (1 - fade(frame, 340, 355))} radius={10} />
              <Cursor toView={toView} from={{ x: 1150, y: 860 }} to={FIRST_ROW_WHATSAPP} moveStart={172} moveEnd={204} clickFrame={210} disappear={250} />
            </>
          )}
        />
      </div>
      <SlideInPhone enterAt={50}>
        <Typing from={222} to={250} />
        <Bubble appearAt={250} time="8:31 am" rtl lines={PK.feeReminderUrdu} />
      </SlideInPhone>
    </AbsoluteFill>
  );
};

// ───────────────────────────── 5. Absence alerts ─────────────────────────────

const ATTENDANCE_BANNER = { x: 288, y: 294, w: 1264, h: 72 };
const TELL_PARENTS = { x: 1468, y: 329 };

export const AbsenceAlerts: React.FC = () => {
  const frame = useCurrentFrame();
  const camera = cameraAt(frame, [
    { frame: 0, ...FULL },
    { frame: 40, ...FULL },
    { frame: 72, cx: 920, cy: 340, w: 1100 },
    { frame: 140, cx: 920, cy: 340, w: 1100 },
    { frame: 170, cx: 920, cy: 640, w: 1300 },
  ] as CameraKey[]);
  const list = fade(frame, 136, 150);

  return (
    <AbsoluteFill>
      <Backdrop />
      <div style={{ position: "absolute", left: 110, top: 62 }}>
        <Caption
          eyebrow="Absence alerts"
          title="Absent today? Parents know today."
          subtitle="Save attendance, tap Tell parents, and send each family a ready message."
          width={1180}
        />
      </div>
      <div style={{ position: "absolute", left: 110, top: 290, ...useRise(10) }}>
        <BrowserFrame
          width={1130}
          shots={[{ src: shot("attendance.jpg") }, { src: shot("alerts-absent.jpg"), opacity: list }]}
          camera={camera}
          overlay={(toView, scale) => (
            <>
              <Highlight toView={toView} scale={scale} rect={ATTENDANCE_BANNER} opacity={fade(frame, 76, 90) * (1 - fade(frame, 128, 138))} />
              <Cursor toView={toView} from={{ x: 1000, y: 620 }} to={TELL_PARENTS} moveStart={94} moveEnd={122} clickFrame={128} disappear={140} />
              <Cursor toView={toView} from={TELL_PARENTS} to={FIRST_ROW_WHATSAPP} moveStart={176} moveEnd={200} clickFrame={206} appear={168} disappear={250} />
              <Highlight toView={toView} scale={scale} rect={FIRST_ROW} opacity={fade(frame, 214, 228) * (1 - fade(frame, 310, 325))} radius={10} />
            </>
          )}
        />
      </div>
      <SlideInPhone enterAt={30}>
        <Typing from={212} to={238} />
        <Bubble appearAt={238} time="8:24 am" lines={PK.absenceRomanUrdu} />
      </SlideInPhone>
    </AbsoluteFill>
  );
};

// ───────────────────────────── 6. Everything else ─────────────────────────────

const PANELS: { src: string; icon: IconName; title: string; text: string; focus: { cx: number; cy: number } }[] = [
  {
    src: "overview.jpg",
    icon: "dashboard",
    title: "Live dashboard",
    text: "Students, fees, attendance and results for the whole school, on one screen.",
    focus: { cx: 1000, cy: 420 },
  },
  {
    src: "fees.jpg",
    icon: "banknote",
    title: "Monthly fee invoices",
    text: "Invoice every class for the month at once. Record cash, bank and online payments.",
    focus: { cx: 1000, cy: 420 },
  },
  {
    src: "exams.jpg",
    icon: "cap",
    title: "Exams & results",
    text: "Exam terms, date sheets, marks entry and results for every class.",
    focus: { cx: 1000, cy: 380 },
  },
  {
    src: "students.jpg",
    icon: "users",
    title: "Complete student records",
    text: "Class, parent's phone, attendance and fee status for every student.",
    focus: { cx: 1000, cy: 420 },
  },
];
const PANEL_FRAMES = 88;
const PANEL_LEAD = 12;

export const Everything: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <Backdrop />
      <div style={{ position: "absolute", left: 110, top: 96 }}>
        <FadeUp>
          <Eyebrow>And everything else</Eyebrow>
          <div style={{ fontFamily: fonts.heading, fontWeight: 800, fontSize: 52, letterSpacing: -1.5, color: colors.ink, marginTop: 12, width: 560 }}>
            Your whole school, in one place.
          </div>
        </FadeUp>
      </div>

      {PANELS.map((panel, i) => {
        const start = PANEL_LEAD + i * PANEL_FRAMES;
        const end = start + PANEL_FRAMES;
        const isLast = i === PANELS.length - 1;
        if (frame < start - 2 || (!isLast && frame > end + 14)) return null;

        const local = frame - start;
        const enter = spring({ frame: local, fps, config: { damping: 18, mass: 0.8 } });
        const leave = isLast ? 0 : interpolate(frame, [end, end + 14], [0, 1], clamp);
        const camera = cameraAt(local, [
          { frame: 0, ...FULL },
          { frame: PANEL_FRAMES + 40, cx: panel.focus.cx, cy: panel.focus.cy, w: 1380 },
        ]);

        return (
          <React.Fragment key={panel.src}>
            <div
              style={{
                position: "absolute",
                left: 110,
                top: 430,
                width: 560,
                opacity: enter * (1 - leave),
                transform: `translateY(${(1 - enter) * 40 - leave * 30}px)`,
              }}
            >
              <div
                style={{
                  width: 92,
                  height: 92,
                  borderRadius: 24,
                  background: colors.ink,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name={panel.icon} size={46} color={colors.gold} />
              </div>
              <div style={{ fontFamily: fonts.heading, fontWeight: 800, fontSize: 50, letterSpacing: -1, color: colors.ink, marginTop: 28 }}>
                {panel.title}
              </div>
              <div style={{ fontFamily: fonts.body, fontSize: 28, lineHeight: 1.45, color: colors.muted, marginTop: 14 }}>{panel.text}</div>
            </div>
            <div
              style={{
                position: "absolute",
                left: 730,
                top: 176,
                opacity: Math.min(1, enter * 1.5) * (1 - leave),
                transform: `perspective(2000px) translateX(${(1 - enter) * 260 - leave * 160}px) rotateY(${(1 - enter) * -14}deg)`,
              }}
            >
              <BrowserFrame width={1080} shots={[{ src: shot(panel.src) }]} camera={camera} />
            </div>
          </React.Fragment>
        );
      })}

      {/* Progress dots */}
      <div style={{ position: "absolute", left: 110, bottom: 110, display: "flex", gap: 12 }}>
        {PANELS.map((p, i) => {
          const active = frame >= PANEL_LEAD + i * PANEL_FRAMES;
          return (
            <div
              key={p.src}
              style={{ width: active ? 44 : 14, height: 14, borderRadius: 7, background: active ? colors.gold : colors.border }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ───────────────────────────── 7. No app needed ─────────────────────────────

export const NoApp: React.FC = () => {
  const points = ["Urdu, Roman Urdu or English", "Works on any phone with WhatsApp", "Every reminder is logged"];
  return (
    <AbsoluteFill>
      <Backdrop />
      <div style={{ position: "absolute", left: 130, top: 230 }}>
        <Caption
          title={
            <>
              Parents don&apos;t need
              <br />
              an app.
            </>
          }
          subtitle="No download. No password. If they have WhatsApp, they're connected."
          titleSize={96}
          width={1060}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 50 }}>
          {points.map((p, i) => (
            <FadeUp key={p} delay={46 + i * 14}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 23,
                    background: colors.wa,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name="check" size={26} color={colors.white} stroke={3} />
                </div>
                <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 32, color: colors.ink }}>{p}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
      <SlideInPhone enterAt={8}>
        <Bubble appearAt={24} time="8:31 am" lines={PK.feeReminderEnglish} fontSize={17} />
        <Bubble appearAt={95} time="8:40 am" out lines={["JazakAllah. I'll pay at the office tomorrow."]} />
      </SlideInPhone>
    </AbsoluteFill>
  );
};

// ───────────────────────────── 8. Call to action ─────────────────────────────

export const CallToAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame: frame - 4, fps, config: { damping: 12 } });
  const pulse = 1 + Math.max(0, Math.sin((frame - 70) / 9)) * 0.03 * fade(frame, 70, 80);

  return (
    <AbsoluteFill>
      <Backdrop dark />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <Logo size={0.95} dark progress={logo} />
        <FadeUp delay={22}>
          <div
            style={{
              fontFamily: fonts.heading,
              fontWeight: 800,
              fontSize: 76,
              letterSpacing: -2,
              color: colors.white,
              marginTop: 60,
              textAlign: "center",
            }}
          >
            Book a free demo for your school
          </div>
        </FadeUp>
        <FadeUp delay={36}>
          <div dir="rtl" style={{ fontFamily: fonts.urdu, fontSize: 46, color: colors.gold, marginTop: 18, lineHeight: 2 }}>
            اپنے اسکول کے لیے مفت ڈیمو بک کریں
          </div>
        </FadeUp>
        <FadeUp delay={58}>
          <div style={{ marginTop: 30, transform: `scale(${pulse})` }}>
            <Pill bg={colors.wa} color={colors.white} style={{ fontSize: 44, padding: "24px 44px", gap: 20, border: "none" }}>
              <Icon name="message" size={46} color={colors.white} />
              {PK.salesPhone}
            </Pill>
          </div>
        </FadeUp>
        <FadeUp delay={84}>
          <div style={{ fontFamily: fonts.body, fontSize: 30, color: "rgba(255,255,255,0.6)", marginTop: 54, letterSpacing: 1 }}>
            Less chasing. More teaching.
          </div>
        </FadeUp>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
