// A status dot. Colour carries meaning (ISA-101): never use it without a word beside it.

export type LampTone = "nominal" | "signal" | "attention" | "alarm" | "idle";

const toneClass: Record<LampTone, string> = {
  nominal: "bg-nominal",
  signal: "bg-signal",
  attention: "bg-attention",
  alarm: "bg-alarm",
  idle: "bg-ink-subtle",
};

export function Lamp({ tone, live = false }: { tone: LampTone; live?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-2 shrink-0 rounded-full ${toneClass[tone]} ${live ? "animate-pulse" : ""}`}
    />
  );
}
