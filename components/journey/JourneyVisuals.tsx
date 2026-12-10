import type { CSSProperties, ReactNode } from "react";

// One small animated diagram per stop of "From sensor to screen".
// Shapes are SVG; motion is CSS keyframes (journey-* in globals.css), which the
// global reduced-motion rule switches off, leaving a still diagram that still reads.

const W = 480;
const H = 280;

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="journey-visual block h-auto w-full font-sans">
      {children}
    </svg>
  );
}

function Box({
  x,
  y,
  w,
  h,
  label,
  sub,
  tone = "plain",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  tone?: "plain" | "signal";
}) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        strokeWidth={1.5}
        className={
          tone === "signal" ? "fill-signal-tint stroke-signal" : "fill-panel stroke-line-strong"
        }
      />
      <text
        x={cx}
        y={sub ? cy - 2 : cy + 5}
        textAnchor="middle"
        className="fill-ink text-[15px] font-medium"
      >
        {label}
      </text>
      {sub && (
        <text x={cx} y={cy + 16} textAnchor="middle" className="mono fill-ink-subtle text-[12px]">
          {sub}
        </text>
      )}
    </g>
  );
}

/** A message on the move: starts at (x, y) and travels by (dx, dy), on a loop. */
function Packet({
  x,
  y,
  dx = 0,
  dy = 0,
  delay = 0,
  duration = 2.4,
  motion = "travel",
  label,
}: {
  x: number;
  y: number;
  dx?: number;
  dy?: number;
  delay?: number;
  duration?: number;
  motion?: "travel" | "drop";
  label?: string;
}) {
  const style = {
    "--dx": `${dx}px`,
    "--dy": `${dy}px`,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
  } as CSSProperties;
  return (
    <g className={`journey-anim journey-${motion}`} style={style}>
      <rect x={x - 8} y={y - 6} width={16} height={12} rx={3} className="fill-signal" />
      {label && (
        <text x={x} y={y - 14} textAnchor="middle" className="mono fill-signal text-[12px]">
          {label}
        </text>
      )}
    </g>
  );
}

function Caption({ children }: { children: string }) {
  return (
    <text x={W / 2} y={H - 18} textAnchor="middle" className="mono fill-ink-muted text-[13px]">
      {children}
    </text>
  );
}

function Wire({
  x1,
  y1,
  x2,
  y2,
  flowing = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  flowing?: boolean;
}) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      strokeWidth={1.5}
      strokeDasharray={flowing ? "4 6" : undefined}
      className={`stroke-line-strong ${flowing ? "journey-anim journey-flow" : ""}`}
    />
  );
}

function Sensor() {
  return (
    <Frame>
      <path
        d="M40 70 q 15 -22 30 0 t 30 0 t 30 0 t 30 0"
        fill="none"
        strokeWidth={2}
        strokeDasharray="6 4"
        className="journey-anim journey-flow stroke-signal"
      />
      <Box x={40} y={100} w={120} h={80} label="Sensor" />
      <Wire x1={160} y1={140} x2={300} y2={140} />
      <Box x={300} y={90} w={140} h={100} label="Controller" sub="Linux" />
      <Packet x={168} y={140} dx={124} label="t₀" />
      <Caption>each reading carries the time it was taken</Caption>
    </Frame>
  );
}

function Network() {
  return (
    <Frame>
      <Box x={20} y={100} w={120} h={80} label="Controller" />
      <Wire x1={140} y1={140} x2={340} y2={140} flowing />
      <Box x={340} y={100} w={120} h={80} label="Service" />
      <Packet x={148} y={140} dx={184} delay={0} />
      <Packet x={148} y={140} dx={92} delay={0.8} motion="drop" />
      <Packet x={148} y={140} dx={184} delay={1.6} />
      <text
        x={240}
        y={210}
        textAnchor="middle"
        className="journey-anim journey-blink mono fill-ink-subtle text-[12px]"
      >
        lost, and that is fine
      </text>
      <Caption>UDP: no handshake, no resend</Caption>
    </Frame>
  );
}

function Service() {
  const slots = [150, 188, 226, 264];
  const workers = [56, 118, 180];
  return (
    <Frame>
      <Box x={20} y={105} w={100} h={70} label="Receive" sub="thread" />
      <text x={207} y={112} textAnchor="middle" className="mono fill-ink-subtle text-[12px]">
        queue
      </text>
      {slots.map((x) => (
        <rect
          key={x}
          x={x}
          y={124}
          width={32}
          height={32}
          rx={4}
          strokeWidth={1.5}
          className="fill-well stroke-line-strong"
        />
      ))}
      {workers.map((y) => (
        <Wire key={y} x1={298} y1={140} x2={340} y2={y + 22} />
      ))}
      {workers.map((y, index) => (
        <g key={y}>
          <Box x={340} y={y} w={120} h={44} label={`Worker ${index + 1}`} />
          <rect
            x={352}
            y={y + 36}
            width={96}
            height={3}
            rx={1.5}
            className="journey-anim journey-work fill-signal"
            style={{ animationDelay: `${index * 0.5}s` }}
          />
        </g>
      ))}
      {[0, 0.6, 1.2, 1.8].map((delay) => (
        <Packet key={delay} x={128} y={140} dx={154} delay={delay} />
      ))}
      <Caption>a slow step never holds up the network</Caption>
    </Frame>
  );
}

function Bus() {
  const subscribers = [
    { x: 30, label: "Logger", slow: true },
    { x: 185, label: "Alarms", slow: false },
    { x: 340, label: "Display", slow: false },
  ];
  return (
    <Frame>
      <Box x={180} y={14} w={120} h={52} label="Service" sub="publisher" />
      <Wire x1={240} y1={66} x2={240} y2={120} />
      <line
        x1={30}
        y1={120}
        x2={450}
        y2={120}
        strokeWidth={3}
        strokeLinecap="round"
        className="stroke-signal-tint"
      />
      <text x={34} y={110} className="mono fill-ink-subtle text-[12px]">
        DDS topic
      </text>
      {subscribers.map((s) => (
        <Wire key={s.x} x1={s.x + 55} y1={120} x2={s.x + 55} y2={180} />
      ))}
      {subscribers.map((s) => (
        <Box key={s.x} x={s.x} y={180} w={110} h={48} label={s.label} />
      ))}
      <text x={85} y={248} textAnchor="middle" className="mono fill-attention text-[12px]">
        slow: keeps the latest
      </text>
      <Packet x={240} y={72} dy={44} duration={2.4} />
      {subscribers.map((s, index) => (
        <Packet
          key={s.x}
          x={240}
          y={122}
          dx={s.x + 55 - 240}
          dy={54}
          delay={1.9 + index * 0.05}
          duration={s.slow ? 3.6 : 2.4}
        />
      ))}
    </Frame>
  );
}

function Memory() {
  const cells = Array.from({ length: 8 }, (_, i) => ({
    x: 182 + (i % 4) * 30,
    y: 112 + Math.floor(i / 4) * 30,
    i,
  }));
  return (
    <Frame>
      <rect
        x={10}
        y={10}
        width={460}
        height={232}
        rx={12}
        strokeWidth={1.5}
        strokeDasharray="6 6"
        className="fill-none stroke-line"
      />
      <text x={26} y={34} className="mono fill-ink-subtle text-[12px]">
        one machine
      </text>
      <Box x={30} y={110} w={100} h={60} label="Writer" />
      <Wire x1={130} y1={140} x2={170} y2={140} />
      <rect
        x={170}
        y={84}
        width={136}
        height={112}
        rx={8}
        strokeWidth={1.5}
        className="fill-well stroke-signal"
      />
      <text x={238} y={102} textAnchor="middle" className="mono fill-ink-muted text-[12px]">
        shared memory
      </text>
      {cells.map((cell) => (
        <rect
          key={cell.i}
          x={cell.x}
          y={cell.y}
          width={24}
          height={24}
          rx={3}
          className="journey-anim journey-write fill-signal"
          style={{ animationDelay: `${cell.i * 0.12}s` }}
        />
      ))}
      {[74, 156].map((y) => (
        <line
          key={y}
          x1={350}
          y1={y + 25}
          x2={306}
          y2={y < 140 ? 118 : 162}
          strokeWidth={1.5}
          strokeDasharray="3 4"
          className="journey-anim journey-blink stroke-signal"
        />
      ))}
      <Box x={350} y={74} w={110} h={50} label="Reader A" />
      <Box x={350} y={156} w={110} h={50} label="Reader B" />
      <Caption>written once, read in place</Caption>
    </Frame>
  );
}

function Screen() {
  return (
    <Frame>
      <rect
        x={110}
        y={20}
        width={260}
        height={176}
        rx={10}
        strokeWidth={1.5}
        className="fill-well stroke-line-strong"
      />
      <rect x={222} y={196} width={36} height={16} className="fill-panel" />
      <rect x={180} y={212} width={120} height={6} rx={3} className="fill-line-strong" />
      <circle cx={134} cy={46} r={4} className="journey-anim journey-blink fill-signal" />
      <text x={146} y={50} className="mono fill-ink-muted text-[12px]">
        live
      </text>
      <polyline
        points="130,140 160,128 190,134 220,104 250,116 280,92 310,100 350,84"
        fill="none"
        strokeWidth={2}
        strokeLinejoin="round"
        className="journey-anim journey-draw stroke-signal"
      />
      <rect x={290} y={152} width={64} height={28} rx={4} className="fill-signal" />
      <text x={322} y={171} textAnchor="middle" className="fill-on-signal text-[14px] font-medium">
        Set
      </text>
      <Packet x={282} y={166} dx={-240} delay={1} duration={2.8} label="command" />
      <Caption>commands travel back the same way</Caption>
    </Frame>
  );
}

const visuals: Record<string, () => ReactNode> = {
  sensor: Sensor,
  network: Network,
  service: Service,
  bus: Bus,
  memory: Memory,
  screen: Screen,
};

export function JourneyVisual({ id }: { id: string }) {
  const Visual = visuals[id];
  return Visual ? <Visual /> : null;
}
