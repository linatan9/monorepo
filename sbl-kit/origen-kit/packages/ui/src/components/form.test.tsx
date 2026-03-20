import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "./form";
import { Input } from "./input";

function TestForm({
  defaultError,
  description,
}: {
  defaultError?: string;
  description?: string;
}) {
  const form = useForm({
    defaultValues: { username: "" },
  });

  // Manually set an error if provided
  if (defaultError && !form.formState.errors.username) {
    form.setError("username", { message: defaultError });
  }

  return (
    <Form {...form}>
      <form>
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Enter username" {...field} />
              </FormControl>
              {description && <FormDescription>{description}</FormDescription>}
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}

describe("Form", () => {
  it("renders within FormProvider", () => {
    render(<TestForm />);
    expect(screen.getByText("Username")).toBeInTheDocument();
  });

  it("renders FormLabel linked to FormControl input", () => {
    render(<TestForm />);
    const label = screen.getByText("Username");
    const input = screen.getByPlaceholderText("Enter username");
    // FormLabel has htmlFor that matches FormControl's id
    expect(label).toHaveAttribute("for");
    expect(input).toHaveAttribute("id", label.getAttribute("for"));
  });

  it("renders FormDescription text", () => {
    render(<TestForm description="Your display name" />);
    expect(screen.getByText("Your display name")).toBeInTheDocument();
  });

  it("renders FormMessage with error text", () => {
    render(<TestForm defaultError="Username is required" />);
    expect(screen.getByText("Username is required")).toBeInTheDocument();
  });

  it("sets aria-invalid on input when error exists", () => {
    render(<TestForm defaultError="Required" />);
    const input = screen.getByPlaceholderText("Enter username");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("does not render FormMessage when there is no error", () => {
    render(<TestForm />);
    // FormMessage returns null when there is no error and no children
    expect(screen.queryByText("Username is required")).not.toBeInTheDocument();
  });
});
