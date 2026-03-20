# `@origen-kit/ui`

Private UI component library (React + TypeScript) with a Storybook-driven docs/dev environment.

## Install

Configure your private registry as needed, then install:

```bash
npm i @origen-kit/ui
```

## Styling (required)

Components use Tailwind utility classes backed by CSS variable tokens (shadcn-style).

- Ensure Tailwind is set up in the consuming app.
- Ensure your global CSS defines the tokens used by the library (e.g. `--background`, `--foreground`, `--primary`, etc.).

You can reference the token setup used by Storybook here: `apps/docs/src/index.css`.

## Usage

### UI components

```tsx
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
} from "@origen-kit/ui";

export function Example() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Create account</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input placeholder="Email" />
        <Button className="w-full">Continue</Button>
      </CardContent>
    </Card>
  );
}
```

### Patterns

Patterns are compositional building blocks built from base UI components (no duplicated internal logic).

```tsx
import * as React from "react";
import { LoginCard, PageHeader } from "@origen-kit/patterns";

export function Page() {
  const [values, setValues] = React.useState({
    email: "",
    password: "",
    remember: true,
  });

  return (
    <div className="space-y-8">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Settings" }]}
        title="Settings"
        description="Manage workspace preferences."
        primaryActionLabel="Save"
      />
      <LoginCard values={values} onValuesChange={setValues} />
    </div>
  );
}
```
