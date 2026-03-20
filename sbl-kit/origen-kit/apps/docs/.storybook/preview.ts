import type { Preview } from "@storybook/react";
import React from "react";

import "@origen-kit/tokens/styles.css";
import "../src/index.css";
import { CustomDocsPage } from "../src/live-editor/CustomDocsPage";
import { LiveCodeBlock } from "../src/live-editor/LiveCodeBlock";

function stripCommonIndent(input: string) {
  const lines = input.replace(/\t/g, "  ").split(/\r?\n/);
  const nonEmpty = lines.filter((l) => l.trim().length > 0);
  if (nonEmpty.length === 0) return input.trim();

  const indents = nonEmpty.map((l) => l.match(/^\s*/)?.[0].length ?? 0);
  const minIndent = Math.min(...indents);
  return lines
    .map((l) => l.slice(minIndent))
    .join("\n")
    .trim();
}

type ExtractedRender =
  | { kind: "jsx"; jsx: string }
  | { kind: "body"; body: string; jsx: string };

function findMatchingClose(
  input: string,
  openIdx: number,
  openChar: "(" | "{",
  closeChar: ")" | "}",
): number | null {
  let depth = 0;
  for (let i = openIdx; i < input.length; i++) {
    const ch = input[i];
    if (ch === openChar) depth++;
    else if (ch === closeChar) depth--;
    if (depth === 0) return i;
  }
  return null;
}

function extractReturnedExpressionJSX(body: string): string | null {
  const returnMatch = /\breturn\b/.exec(body);
  if (!returnMatch) return null;

  let start = returnMatch.index + returnMatch[0].length;
  while (start < body.length && /\s/.test(body[start])) start++;

  // return ( <JSX /> )
  if (body[start] === "(") {
    const closeIdx = findMatchingClose(body, start, "(", ")");
    if (closeIdx == null) return null;
    return stripCommonIndent(body.slice(start + 1, closeIdx));
  }

  // return <Button />
  if (body[start] === "<") {
    const rest = body.slice(start);

    // Only treat as self-closing if the *root* tag is self-closing.
    const firstGt = rest.indexOf(">");
    if (firstGt !== -1 && rest[firstGt - 1] === "/") {
      return stripCommonIndent(rest.slice(0, firstGt + 1));
    }

    const tagMatch = rest.match(/^<([A-Z][A-Za-z0-9]*)\b/);
    if (tagMatch) {
      const tag = tagMatch[1];
      const closeIdx = rest.indexOf(`</${tag}>`);
      if (closeIdx !== -1) {
        const end = closeIdx + `</${tag}>`.length;
        return stripCommonIndent(rest.slice(0, end));
      }
    }

    const lineEnd = rest.search(/[\r\n;}/]/);
    return stripCommonIndent(lineEnd === -1 ? rest : rest.slice(0, lineEnd));
  }

  return null;
}

function extractArrowRender(originalSource: string): ExtractedRender | null {
  const idx = originalSource.indexOf("render:");
  if (idx === -1) return null;

  const arrowIdx = originalSource.indexOf("=>", idx);
  if (arrowIdx === -1) return null;

  // Skip whitespace after the arrow.
  let start = arrowIdx + 2;
  while (start < originalSource.length && /\s/.test(originalSource[start]))
    start++;

  // Case 1: render: (...) => ( <JSX /> )
  if (originalSource[start] === "(") {
    const openIdx = start;
    const closeIdx = findMatchingClose(originalSource, openIdx, "(", ")");
    if (closeIdx == null) return null;
    const inside = originalSource.slice(openIdx + 1, closeIdx);
    return { kind: "jsx", jsx: stripCommonIndent(inside) };
  }

  // Case 2: render: args => <Button {...args} />
  if (originalSource[start] === "<") {
    const rest = originalSource.slice(start);

    // Only treat as self-closing if the *root* tag is self-closing.
    const firstGt = rest.indexOf(">");
    if (firstGt !== -1 && rest[firstGt - 1] === "/") {
      return {
        kind: "jsx",
        jsx: stripCommonIndent(rest.slice(0, firstGt + 1)),
      };
    }

    // Heuristic 2b: find a matching closing tag for the first tag name.
    const tagMatch = rest.match(/^<([A-Z][A-Za-z0-9]*)\b/);
    if (tagMatch) {
      const tag = tagMatch[1];
      const closeIdx = rest.indexOf(`</${tag}>`);
      if (closeIdx !== -1) {
        const end = closeIdx + `</${tag}>`.length;
        return { kind: "jsx", jsx: stripCommonIndent(rest.slice(0, end)) };
      }
    }

    // Heuristic 2c: fallback to line until comma/brace/newline
    const lineEnd = rest.search(/[\r\n,}]/);
    return {
      kind: "jsx",
      jsx: stripCommonIndent(lineEnd === -1 ? rest : rest.slice(0, lineEnd)),
    };
  }

  // Case 3: render: () => { ... return (<JSX />) }
  if (originalSource[start] === "{") {
    const closeIdx = findMatchingClose(originalSource, start, "{", "}");
    if (closeIdx == null) return null;
    const inner = stripCommonIndent(originalSource.slice(start + 1, closeIdx));
    const returned = extractReturnedExpressionJSX(inner);
    if (!returned) return null;
    return { kind: "body", body: inner, jsx: returned };
  }

  return null;
}

function guessImportNamesFromJsx(jsx: string): string[] {
  const names = new Set<string>();
  const re = /<([A-Z][A-Za-z0-9]*)\b/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(jsx))) {
    const name = match[1];
    if (name === "Fragment") continue;
    names.add(name);
  }
  return Array.from(names).sort((a, b) => a.localeCompare(b));
}

function formatImports(modulePath: string, names: string[]) {
  if (!names.length) return "";
  if (names.length <= 3) {
    return `import { ${names.join(", ")} } from "${modulePath}"`;
  }
  return [
    "import {",
    ...names.map((n) => `  ${n},`),
    `} from "${modulePath}"`,
  ].join("\n");
}

const preview: Preview = {
  decorators: [
    (Story, context) => {
      const playgroundCode = (context.parameters as Record<string, unknown>)
        ?.playgroundCode as string | undefined;
      if (playgroundCode && context.viewMode === "story") {
        return React.createElement(LiveCodeBlock, { code: playgroundCode });
      }
      return Story();
    },
    (Story) => {
      // Ensure both CSS variables and native form controls match the selected theme.
      type DocumentElementLike = {
        classList: { remove: (...classes: string[]) => void };
        style: { colorScheme: string };
      };
      const docEl = (
        globalThis as unknown as {
          document?: { documentElement?: DocumentElementLike };
        }
      ).document?.documentElement;
      if (docEl) {
        docEl.classList.remove("dark");
        docEl.style.colorScheme = "light";
      }

      // Wrap stories so the preview background/text always reflects tokens,
      // including within the Docs tab.
      return React.createElement(
        "div",
        {
          className: [
            "min-h-[calc(100vh-2rem)] w-full bg-background text-foreground p-6",
          ]
            .filter(Boolean)
            .join(" "),
        },
        Story(),
      );
    },
  ],
  parameters: {
    layout: "padded",
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      page: CustomDocsPage,
      source: {
        type: "code",
        language: "tsx",
        transform: (code: string, storyContext: unknown) => {
          const ctx = storyContext as {
            originalSource?: string;
            title?: string;
          };
          const original =
            typeof ctx?.originalSource === "string" &&
            ctx.originalSource.trim().length
              ? ctx.originalSource
              : code;

          const extracted = extractArrowRender(original);
          if (!extracted) return original;

          const title: string = typeof ctx?.title === "string" ? ctx.title : "";
          const isPattern = title.startsWith("Patterns/");
          const modulePath = isPattern
            ? "@origen-kit/patterns"
            : "@origen-kit/ui";

          const jsx = extracted.jsx;
          const importNames = guessImportNamesFromJsx(jsx);
          const imports = formatImports(modulePath, importNames);
          const needsReactImport =
            extracted.kind === "body" && /\bReact\./.test(extracted.body);

          const headerLines = [
            imports,
            needsReactImport ? 'import * as React from "react"' : "",
          ].filter((l) => l.trim().length > 0);

          const bodyLines =
            extracted.kind === "body"
              ? stripCommonIndent(extracted.body)
                  .split("\n")
                  .map((l) => `  ${l}`)
              : [
                  "  return (",
                  ...stripCommonIndent(jsx)
                    .split("\n")
                    .map((l) => `    ${l}`),
                  "  )",
                ];

          return [
            ...headerLines,
            headerLines.length ? "" : "",
            "export function Pattern() {",
            ...bodyLines,
            "}",
          ]
            .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
            .join("\n");
        },
      },
    },
    options: {
      storySort: {
        order: ["UI Components", "Patterns"],
      },
    },
  },
};

export default preview;
