import type { Preview } from "@storybook/react-vite";
import "../src/styles/global.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    controls: { expanded: true },
    a11y: { test: "todo" },
  },
  decorators: [
    (Story) => (
      <div style={{ color: "var(--lw-color-text)", fontFamily: "var(--lw-font-family)" }}>
        <Story />
      </div>
    ),
  ],
};

export default preview;
