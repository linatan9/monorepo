import { describe, it, expect, beforeAll } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
} from "./command";

// cmdk calls scrollIntoView which doesn't exist in jsdom
beforeAll(() => {
  Element.prototype.scrollIntoView = () => {};
});

describe("Command", () => {
  it("renders the command container", () => {
    render(<Command data-testid="cmd" />);
    expect(screen.getByTestId("cmd")).toBeInTheDocument();
  });

  it("merges custom className on Command", () => {
    render(<Command data-testid="cmd" className="my-class" />);
    expect(screen.getByTestId("cmd")).toHaveClass("my-class");
  });

  it("renders CommandInput with a search icon", () => {
    render(
      <Command>
        <CommandInput placeholder="Search..." />
      </Command>,
    );
    expect(screen.getByPlaceholderText("Search...")).toBeInTheDocument();
  });

  it("renders CommandList with children", () => {
    render(
      <Command>
        <CommandList data-testid="list">
          <div>child</div>
        </CommandList>
      </Command>,
    );
    expect(screen.getByTestId("list")).toBeInTheDocument();
    expect(screen.getByText("child")).toBeInTheDocument();
  });

  it("renders CommandEmpty when no results match", () => {
    render(
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
        </CommandList>
      </Command>,
    );
    expect(screen.getByText("No results found.")).toBeInTheDocument();
  });

  it("renders CommandGroup with CommandItems", async () => {
    render(
      <Command>
        <CommandList>
          <CommandGroup heading="Fruits">
            <CommandItem>Apple</CommandItem>
            <CommandItem>Banana</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>,
    );
    expect(await screen.findByText("Fruits")).toBeInTheDocument();
    expect(await screen.findByText("Apple")).toBeInTheDocument();
    expect(await screen.findByText("Banana")).toBeInTheDocument();
  });

  it("renders CommandShortcut with text", () => {
    render(<CommandShortcut data-testid="shortcut">Ctrl+K</CommandShortcut>);
    expect(screen.getByTestId("shortcut")).toHaveTextContent("Ctrl+K");
  });

  it("merges className on CommandItem", async () => {
    render(
      <Command>
        <CommandList>
          <CommandGroup>
            <CommandItem className="custom-item" data-testid="item">
              Item
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>,
    );
    expect(await screen.findByTestId("item")).toHaveClass("custom-item");
  });
});
