import type { Meta, StoryObj } from "@storybook/react";
import { DeepDive } from "@/components/DeepDive";
import { BookOpen, Code, Database, Palette } from "lucide-react";

const meta = {
  title: "Components/DeepDive",
  component: DeepDive,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "compact"],
    },
    title: {
      control: "text",
    },
    description: {
      control: "text",
    },
    badge: {
      control: "text",
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultFullFeatured: Story = {
  args: {
    title: "Understanding React Hooks",
    description: "A comprehensive guide to modern React development patterns",
    badge: "Featured",
    stats: {
      learners: 2400,
      level: "Advanced",
      hasCertificate: true,
    },
    learningPoints: [
      "Master useState, useEffect, and custom hooks",
      "Build performant React applications",
      "Understand component lifecycle and optimization",
      "Implement advanced patterns like useReducer and useContext",
    ],
  },
  render: (args) => <DeepDive {...args} icon={<BookOpen className="w-8 h-8 text-white" />} />,
};

export const CompactVariant: Story = {
  args: {
    title: "TypeScript Essentials",
    description: "Type-safe JavaScript development",
    variant: "compact",
    stats: {
      learners: 1200,
      level: "Intermediate",
    },
  },
  render: (args) => <DeepDive {...args} icon={<Code className="w-6 h-6 text-white" />} />,
};

export const WithoutLearningPoints: Story = {
  args: {
    title: "API Design Patterns",
    description: "Build scalable and maintainable REST APIs with best practices",
    badge: "New",
    stats: {
      learners: 890,
      level: "Advanced",
      hasCertificate: false,
    },
  },
  render: (args) => <DeepDive {...args} icon={<Database className="w-8 h-8 text-white" />} />,
};

export const Minimal: Story = {
  args: {
    title: "UI/UX Design Fundamentals",
    description: "Learn the core principles of user interface and user experience design",
  },
  render: (args) => <DeepDive {...args} icon={<Palette className="w-8 h-8 text-white" />} />,
};
