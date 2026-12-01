import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { Stepper } from "./Stepper.tsx";
const meta = { title: "Molecules/Stepper", component: Stepper, tags: ["autodocs"], decorators: [(Story) => <MemoryRouter><div style={{ width: 420 }}><Story /></div></MemoryRouter>] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Play: Story = { render: () => { function Demo() { const [step, setStep] = useState(0); return <div><Stepper steps={["Audio", "Artwork", "Delivery"]} current={step} /><button type="button" onClick={() => setStep((n) => Math.min(2, n + 1))}>Next</button></div>; } return <Demo />; } };
