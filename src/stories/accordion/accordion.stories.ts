import type { Meta, StoryObj } from "@storybook/html-vite";
import { createAccordion, type AccordionProps } from "./accordion";

const meta: Meta<AccordionProps> = {
  title: "Molecules/Accordion",
  argTypes: { multiple: { control: "boolean" } },
  args: { items: [{ title: "What is Cunctum UI?", content: "A vanilla TypeScript design system.", open: true }, { title: "Does it need a framework?", content: "No." }] },
  render: (args) => createAccordion(args),
};
export default meta;

export const Default: StoryObj<AccordionProps> = {};
