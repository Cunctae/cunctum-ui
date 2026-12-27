import type { Meta, StoryObj } from "@storybook/html-vite";
import { createSwitch, type SwitchProps } from "./switch";

const meta: Meta<SwitchProps> = {
  title: "Atoms/Switch",
  argTypes: { onChange: { action: "changed" } },
  args: { label: "Airplane mode", checked: false, disabled: false },
  render: (args) => createSwitch(args),
};
export default meta;

export const Default: StoryObj<SwitchProps> = {};
