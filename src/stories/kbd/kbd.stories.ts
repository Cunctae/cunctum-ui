import type { Meta, StoryObj } from "@storybook/html-vite";
import { createKbd, type KbdProps } from "./kbd";

const meta: Meta<KbdProps> = {
  title: "Atoms/Kbd",
  argTypes: {},
  args: { keys: ["⌘", "K"] },
  render: (args) => createKbd(args),
};
export default meta;

export const Default: StoryObj<KbdProps> = {};
