import type { Meta, StoryObj } from "@storybook/html-vite";
import { createSelect, type SelectProps } from "./select";

const meta: Meta<SelectProps> = {
  title: "Atoms/Select",
  argTypes: { onChange: { action: "changed" } },
  args: { options: ["Apple", "Banana", "Cherry"], placeholder: "Pick a fruit" },
  render: (args) => createSelect(args),
};
export default meta;

export const Default: StoryObj<SelectProps> = {};
