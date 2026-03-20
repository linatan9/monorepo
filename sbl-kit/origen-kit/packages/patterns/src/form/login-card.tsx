import * as React from "react";
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
} from "@origen-kit/ui";
import { LabeledInput } from "./labeled-input";

export interface LoginCardValues {
  email: string;
  password: string;
  remember: boolean;
}

export interface LoginCardProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onSubmit" | "title"
> {
  title?: React.ReactNode;
  values: LoginCardValues;
  onValuesChange: (values: LoginCardValues) => void;
  onSubmit?: (values: LoginCardValues) => void;
}

export function LoginCard({
  title = "Sign in",
  values,
  onValuesChange,
  onSubmit,
  ...props
}: LoginCardProps) {
  return (
    <Card className="max-w-sm" {...props}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.(values);
        }}
      >
        <CardContent className="space-y-4">
          <LabeledInput
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={values.email}
            onChange={(e) =>
              onValuesChange({ ...values, email: e.currentTarget.value })
            }
          />
          <LabeledInput
            label="Password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={values.password}
            onChange={(e) =>
              onValuesChange({ ...values, password: e.currentTarget.value })
            }
          />
          <div className="flex items-center gap-2">
            <Checkbox
              id="remember"
              checked={values.remember}
              onCheckedChange={(v) =>
                onValuesChange({ ...values, remember: Boolean(v) })
              }
            />
            <label htmlFor="remember" className="text-muted-foreground text-sm">
              Remember me
            </label>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" type="submit">
            Sign in
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
