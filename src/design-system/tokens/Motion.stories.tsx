import type { Meta, StoryObj } from "@storybook/react-vite";
import { motion, zIndex } from "./index.ts";

const meta = { title: "Tokens/Motion", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;
type Story = StoryObj;

export const Durations: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16, padding: 32, maxWidth: 560 }}>
      <p style={{ margin: 0 }}>Ease {motion.ease}. Reduced motion: {motion.reducedMotion}.</p>
      {([
        ["fast", motion.durationFast],
        ["base", motion.duration],
        ["slow", motion.durationSlow],
      ] as const).map(([name, ms]) => (
        <div key={name}>
          <div style={{ marginBottom: 6 }}>{name} · {ms}ms</div>
          <div style={{ height: 8, width: 48, background: "#fff", borderRadius: 99, animation: `slide ${ms}ms ${motion.ease} infinite alternate` }} />
        </div>
      ))}
      <style>{`@keyframes slide { from { transform: translateX(0); } to { transform: translateX(240px); } }`}</style>
      <h3 style={{ fontWeight: 500 }}>Z-index</h3>
      {Object.entries(zIndex).map(([name, value]) => (
        <div key={name}>{name}: {value}</div>
      ))}
    </div>
  ),
};
