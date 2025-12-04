import type { Meta, StoryObj } from "@storybook/react";
import { Test } from "@/components/Test";

const meta = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    header1: {
      control: { type: "text" },
      description: "Text content for the main header (h1)",
    },
    header2: {
      control: { type: "text" },
      description: "Text content for the secondary header (h2)",
    },
    header3: {
      control: { type: "text" },
      description: "Text content for the tertiary header (h3)",
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    header1: "Header 1",
    header2: "Header 2",
    header3: "Header 3",
  },
};

export const CustomHeaders: Story = {
  args: {
    header1: "Welcome to Our Site",
    header2: "Discover Amazing Features",
    header3: "Get Started Today",
  },
};

export const PartialHeaders: Story = {
  args: {
    header1: "Main Title Only",
  },
};
