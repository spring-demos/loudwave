import type { Preview } from "@storybook/react-vite";
import "../src/styles/global.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    controls: { expanded: true },
    a11y: { test: "error" },
  },
  decorators: [
    (Story, context) => {
      const canvas =
        context.parameters.layout === "fullscreen" ? (
          <Story />
        ) : (
          <div
            style={{
              background: "var(--lw-color-bg)",
              color: "var(--lw-color-text)",
              fontFamily: "var(--lw-font-family)",
              padding: "var(--lw-space-8)",
              minWidth: 480,
              border: "var(--lw-border)",
              borderRadius: "var(--lw-radius-md)",
            }}
          >
            <Story />
          </div>
        );
      return (
        <main>
          <h1
            style={{
              position: "absolute",
              width: 1,
              height: 1,
              padding: 0,
              margin: -1,
              overflow: "hidden",
              clip: "rect(0, 0, 0, 0)",
              whiteSpace: "nowrap",
              border: 0,
            }}
          >
            {context.name}
          </h1>
          {canvas}
        </main>
      );
    },
  ],
};

export default preview;
