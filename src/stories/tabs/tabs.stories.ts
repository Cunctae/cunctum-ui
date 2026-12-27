import type { Meta, StoryObj } from "@storybook/html-vite";
import { createTabs, type TabsProps } from "./tabs";

const meta: Meta<TabsProps> = {
  title: "Molecules/Tabs",
  argTypes: { selected: { control: { type: "number", min: 0 } } },
  args: { items: [{ label: "Account", content: "Account settings." }, { label: "Password", content: "Change your password." }, { label: "Billing", content: "Manage billing." }] },
  render: (args) => createTabs(args),
};
export default meta;

export const Default: StoryObj<TabsProps> = {};
