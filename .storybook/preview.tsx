import type { Preview } from "@storybook/react-vite";
import "../src/styles/global.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: { expanded: true },
  },
  decorators: [
    (Story) => (
      <div style={{ color: "#ffffff", fontFamily: "Inter, sans-serif" }}>
        <Story />
      </div>
    ),
  ],
};

export default preview;
