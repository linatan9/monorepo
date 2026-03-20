# origen-kit

Private UI component library monorepo for Lendistry's product ecosystem.

## Philosophy

origen-kit is a **layered design system** built for consistency across Lendistry's applications.

### 1. Tokens — the single source of truth

All visual decisions live as CSS custom properties in `@origen-kit/tokens`. Colors, spacing, typography, elevation, motion — nothing is hardcoded in components.

```
:root {
  --primary: 243.4 75.4% 58.6%;
  --background: 210 40% 98%;
  --accent-earned-from: 161.4 93.5% 30.4%;
}
```

Colors use raw HSL channels so they compose with Tailwind's opacity utilities (`bg-primary/50`). Light and dark themes are handled by overriding the same variables under `.dark`.

**Semantic tokens** describe purpose, not appearance:

- `--background`, `--foreground`, `--card`, `--muted`, `--border` — layout-level
- `--primary`, `--secondary`, `--destructive` — intent-level
- `--accent-earned-from`, `--accent-applications-border` — feature-level

This means a theme change updates one file, not hundreds of components.

### 2. UI — accessible, unstyled primitives

`@origen-kit/ui` provides ~50 components built on Radix UI primitives. They handle accessibility, keyboard navigation, and focus management. Styling comes from Tailwind classes backed by token variables — no hardcoded hex values, no inline color styles.

Components are intentionally low-level. A `Card` is just a container. A `Button` is just a button. They don't know about loans, partners, or applications.

### 3. Patterns — compositional building blocks

`@origen-kit/patterns` combines UI components into reusable patterns that still don't own business logic. A `LoginCard` composes `Card` + `Input` + `Button` + `Checkbox`. A `PageHeader` composes `Breadcrumb` + headings + action buttons.

Patterns accept data through props and emit events through callbacks. They never fetch data or manage routes.

### 4. Examples — the reference cookbook

Storybook examples show how to compose UI components and patterns into real page layouts. Each example is a self-contained story with playground code that developers can copy and adapt.

Examples follow strict theming rules:

- **Layout colors** use semantic tokens: `bg-background`, `text-foreground`, `border-border`, `bg-card`
- **Feature accents** use CSS variables: `hsl(var(--accent-earned-from))`, `hsl(var(--accent-applications-border))`
- **Status colors** stay as Tailwind utilities: `bg-emerald-100 text-emerald-700` (green = approved, amber = pending, etc.)
- **No hardcoded hex values** in component code — ever

### 5. Icons — Lucide + custom

`@origen-kit/icons` re-exports from Lucide React and provides a placeholder icon for prototyping. No custom icon library to maintain — Lucide covers 1400+ icons.

## Architecture

```
origen-kit/
├── packages/
│   ├── tokens/       # CSS custom properties (color, spacing, type, motion)
│   ├── ui/           # 50+ Radix-based components (Button, Card, Dialog, Table...)
│   ├── patterns/     # Compositional blocks (LoginCard, PageHeader...)
│   └── icons/        # Lucide re-export + placeholder
└── apps/
    └── docs/         # Storybook — component docs + page examples
```

## Component inventory

### UI Components (`@origen-kit/ui`)

| Category       | Components                                                                                                                                                                                                                    |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Layout**     | Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription, Separator, AspectRatio, ResizablePanelGroup, ResizablePanel, ResizableHandle, ScrollArea, ScrollBar                                                    |
| **Forms**      | Button, Input, Textarea, Label, Checkbox, RadioGroup, RadioGroupItem, Switch, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, Slider, InputOTP, Form, FormField, FormItem, FormLabel, FormControl, FormMessage |
| **Feedback**   | Alert, AlertTitle, AlertDescription, Badge, Progress, Skeleton, Toast, Toaster                                                                                                                                                |
| **Overlay**    | Dialog, AlertDialog, Sheet, Popover, HoverCard, Tooltip, Drawer, DropdownMenu, ContextMenu, Command                                                                                                                           |
| **Navigation** | Tabs, TabsList, TabsTrigger, TabsContent, NavigationMenu, Menubar, Pagination, Breadcrumb                                                                                                                                     |
| **Data**       | Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Accordion, AccordionItem, AccordionTrigger, AccordionContent, Collapsible                                                                                      |
| **Display**    | Avatar, AvatarImage, AvatarFallback, Calendar, Carousel, Toggle, ToggleGroup                                                                                                                                                  |

### Patterns (`@origen-kit/patterns`)

| Pattern      | Description                                        |
| ------------ | -------------------------------------------------- |
| LoginCard    | Email + password + remember-me form in a Card      |
| PageHeader   | Breadcrumbs + title + description + action buttons |
| LabeledInput | Input with associated label                        |

### Example stories (Storybook)

| Example                | Description                                                               |
| ---------------------- | ------------------------------------------------------------------------- |
| Cards                  | 20+ card patterns (stat, offer, profile, activity, document upload, etc.) |
| Application Management | App list with search, filters, status badges, stats dashboard             |
| Client Management      | Client portfolio with contact cards and status                            |
| Partner Tools          | Tool grid with gradient icon badges                                       |
| Learning Center        | Tabbed courses, tips, docs, products                                      |
| Commissions            | Commission stats, earnings table, conversion metrics                      |
| Community              | Rankings, benchmarks, processing times, events                            |

## Token naming convention

```
--{scope}-{property}

Layout tokens:      --background, --foreground, --card, --border, --muted
Intent tokens:      --primary, --secondary, --destructive
Brand tokens:       --brand-from, --brand-to
Feature accents:    --accent-{feature}-{from|to|border|foreground}
```

Examples:

```css
--accent-earned-from        /* green gradient start for earnings */
--accent-applications-border /* blue border for application cards */
--accent-community-rankings-foreground /* orange text for rankings */
```

Dark theme overrides the same variable names with adjusted values — components never need conditional logic for themes.

## Writing examples — rules for contributors

1. **Use semantic tokens** for all layout: `bg-background`, `text-foreground`, `bg-card`, `border-border`, `text-muted-foreground`
2. **Use accent CSS variables** for feature-specific color: `hsl(var(--accent-earned-from))`, `from-[hsl(var(--accent-apps-total-from))]`
3. **Keep status colors as Tailwind classes**: `bg-emerald-100 text-emerald-700` for approved, `bg-amber-100 text-amber-700` for pending — these are semantic by nature
4. **Never hardcode hex values** (`#4f46e5`) or generic Tailwind colors (`text-slate-900`, `bg-indigo-600`) in examples
5. **Include `playgroundCode`** in every story so developers can copy-paste from Storybook
6. **Add new accent tokens** to `packages/tokens/styles.css` in both `:root` and `.dark` when a new feature area needs its own color palette

## Prerequisites

- **Node.js 18+** (includes corepack)

## Getting Started

```bash
# 1. Enable corepack (one-time setup, uses the correct Yarn version automatically)
corepack enable

# 2. Install dependencies
yarn install

# 3. Start Storybook dev server
yarn dev

# 4. Run tests
yarn test
```

You don't need to install Yarn separately — corepack reads the `packageManager` field in `package.json` and downloads the exact version (Yarn 4.9.1) automatically.

## Scripts

| Command              | Description                       |
| -------------------- | --------------------------------- |
| `yarn dev`           | Start Storybook on localhost:6006 |
| `yarn build`         | Build all packages                |
| `yarn test`          | Run tests (watch mode)            |
| `yarn test:run`      | Run tests once (CI)               |
| `yarn test:coverage` | Run tests with coverage           |
