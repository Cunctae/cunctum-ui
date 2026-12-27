import { Meta, StoryObj } from "@storybook/html-vite";
import { IconProps, createIcon } from "./icon";
import { coordinatesPaths } from "./icon.paths";

const meta: Meta<IconProps> = {
  title: "Atoms/Icon",
  decorators: [
    (story) => {
      const decorator = document.createElement("section");
      decorator.appendChild(story() as Node);
      return decorator;
    },
  ],
  argTypes: {
    name: { control: { type: 'select' }, options: Object.keys(coordinatesPaths) },
    coordinates: { control: false },
  }
};
export default meta;

type Story = StoryObj<IconProps>;

const Template = ({ ...args }: IconProps) => {
  return createIcon({
    ...args,
  });
};

export const Default: Story = {
  render: Template,
};

Default.args = {
  height: '15',
  width: '15',
  name: 'hamburger'
};
