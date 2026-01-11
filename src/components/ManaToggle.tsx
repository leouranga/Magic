import * as React from "react";

type Mana = "w" | "u" | "b" | "r" | "g";

const labels: Record<Mana, string> = {
  w: "W",
  u: "U",
  b: "B",
  r: "R",
  g: "G",
};

export function ManaToggle({
  mana,
  active,
  onToggle,
}: {
  mana: Mana;
  active: boolean;
  onToggle: (mana: Mana) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onToggle(mana)}
      className={[
        "relative grid h-8 w-8 place-items-center rounded-full border text-xs font-semibold transition",
        "shadow-[0_10px_25px_rgba(0,0,0,0.35)]",
        active
          ? "border-white/[0.45] bg-white/20 text-white"
          : "border-white/[0.15] bg-black/30 text-white/80 hover:border-white/30 hover:bg-white/10",
      ].join(" ")}
      aria-pressed={active}
      aria-label={`Color ${labels[mana]}`}
      title={`Color ${labels[mana]}`}
    >
      <span className="pointer-events-none select-none">{labels[mana]}</span>
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/10" />
    </button>
  );
}
