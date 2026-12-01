import type { Meta, StoryObj } from "@storybook/react-vite";
import { motion } from "./motion.ts";

const curves = [
  ["Standard", motion.ease, motion.press],
  ["Morph", motion.easeMorph, motion.morphLabel],
  ["Drawer", motion.easeDrawer, motion.drawer],
] as const;

const meta = { title: "Tokens/Motion", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Curves: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--lw-space-4)", padding: "var(--lw-space-8)", maxWidth: 640 }}>
      {curves.map(([name, easing, duration]) => (
        <div key={name}>
          <div>{name} · {easing} · {duration}ms</div>
          <div style={{ height: "var(--lw-space-2)", width: "var(--lw-space-12)", borderRadius: "var(--lw-radius-full)", background: "var(--lw-color-text)", animation: `lw-slide ${duration}ms ${easing} infinite alternate` }} />
        </div>
      ))}
      <style>{`@keyframes lw-slide { from { transform: translateX(0); } to { transform: translateX(240px); } }`}</style>
    </div>
  ),
};
