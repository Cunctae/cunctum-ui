import type { Meta, StoryObj } from "@storybook/html-vite";
import { createEmpty, type EmptyProps } from "./empty";

const meta: Meta<EmptyProps> = {
  title: "Atoms/Empty",
  argTypes: {},
  args: { title: "No results", description: "Try adjusting your search." },
  render: (args) => createEmpty(args),
};
export default meta;

export const Default: StoryObj<EmptyProps> = {};
