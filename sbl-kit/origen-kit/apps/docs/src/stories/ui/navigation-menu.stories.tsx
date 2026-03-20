import type { Meta, StoryObj } from "@storybook/react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@origen-kit/ui";

const meta: Meta<typeof NavigationMenu> = {
  title: "UI Components/NavigationMenu",
  component: NavigationMenu,
  parameters: {
    docs: {
      description: {
        component:
          "A horizontal top-level navigation built on Radix UI NavigationMenu. Supports flyout submenus with keyboard navigation.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof NavigationMenu>;

export const Basic: Story = {
  decorators: [
    (Story) => (
      <div style={{ minHeight: 280 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    playgroundCode: `import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Payments</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid gap-1 p-4 w-64">
              <NavigationMenuLink asChild>
                <a className="rounded-md p-2 hover:bg-accent block text-sm" href="#">
                  Send money
                </a>
              </NavigationMenuLink>
              <NavigationMenuLink asChild>
                <a className="rounded-md p-2 hover:bg-accent block text-sm" href="#">
                  Request money
                </a>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <a className="px-4 py-2 text-sm font-medium hover:bg-accent rounded-md block" href="#">
              Reports
            </a>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`,
  },
  render: () => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Payments</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-64 gap-1 p-4">
              {[
                {
                  href: "#",
                  label: "Send money",
                  desc: "Transfer to any account",
                },
                {
                  href: "#",
                  label: "Request money",
                  desc: "Get paid by others",
                },
                {
                  href: "#",
                  label: "Scheduled transfers",
                  desc: "Set up recurring payments",
                },
              ].map((item) => (
                <NavigationMenuLink key={item.label} asChild>
                  <a
                    className="hover:bg-accent block rounded-md p-2"
                    href={item.href}
                  >
                    <div className="text-sm font-medium">{item.label}</div>
                    <div className="text-muted-foreground text-xs">
                      {item.desc}
                    </div>
                  </a>
                </NavigationMenuLink>
              ))}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Accounts</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-52 gap-1 p-4">
              {["Checking", "Savings", "External accounts"].map((label) => (
                <NavigationMenuLink key={label} asChild>
                  <a
                    className="hover:bg-accent block rounded-md p-2 text-sm"
                    href="#"
                  >
                    {label}
                  </a>
                </NavigationMenuLink>
              ))}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <a
              className="hover:bg-accent block rounded-md px-4 py-2 text-sm font-medium"
              href="#"
            >
              Reports
            </a>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};
