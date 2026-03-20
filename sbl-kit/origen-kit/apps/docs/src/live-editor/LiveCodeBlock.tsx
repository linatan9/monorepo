import { useMemo } from "react";
import { LiveProvider, LiveEditor, LivePreview, LiveError } from "react-live";
import { themes } from "prism-react-renderer";
import { scope as defaultScope } from "./scope";

interface LiveCodeBlockProps {
  code: string;
  scope?: Record<string, unknown>;
}

interface SplitResult {
  importLines: string;
  editableCode: string;
  noInline: boolean;
}

/**
 * Splits the transformed source into read-only imports and editable code.
 *
 * The transform in preview.ts produces two shapes:
 *
 * Simple (JSX only):
 *   import { Button } from "@origen-kit/ui"
 *   export function Pattern() {
 *     return (
 *       <Button>Click</Button>
 *     )
 *   }
 *
 * Body (hooks / local state):
 *   import { Dialog, ... } from "@origen-kit/ui"
 *   import * as React from "react"
 *   export function Pattern() {
 *     const [open, setOpen] = React.useState(false);
 *     return (
 *       <Dialog open={open}>...</Dialog>
 *     )
 *   }
 *
 * For simple: extract JSX, use noInline=false.
 * For body: extract full function body, append render(...), use noInline=true.
 */
function splitCode(fullCode: string): SplitResult {
  const lines = fullCode.split("\n");
  const importLines: string[] = [];
  const bodyLines: string[] = [];
  let insideFunction = false;
  let braceDepth = 0;

  for (const line of lines) {
    const trimmed = line.trim();

    // Collect import lines (including multi-line imports)
    if (
      trimmed.startsWith("import ") ||
      trimmed.startsWith("} from ") ||
      (importLines.length > 0 && !insideFunction && /^\s+\w+,?$/.test(line))
    ) {
      importLines.push(line);
      continue;
    }

    // Skip blank lines between imports and function
    if (!insideFunction && trimmed === "") continue;

    // Detect "export function Pattern() {"
    if (trimmed.startsWith("export function")) {
      insideFunction = true;
      continue;
    }

    if (insideFunction) {
      for (const ch of trimmed) {
        if (ch === "{" || ch === "(") braceDepth++;
        if (ch === "}" || ch === ")") braceDepth--;
      }

      if (braceDepth < 0) break; // closing brace of the function wrapper

      bodyLines.push(line);
    }
  }

  const rawBody = bodyLines.join("\n").trim();
  if (!rawBody) {
    return {
      importLines: importLines.join("\n"),
      editableCode: fullCode,
      noInline: false,
    };
  }

  // Detect if the body has more than just "return (...)" — i.e., contains hooks/variables
  const hasBodyStatements = !/^\s*return\s*[\s(]/.test(rawBody);

  if (hasBodyStatements) {
    // Body mode: wrap in a function component so hooks work in react-live.
    // react-live's noInline eval runs code at top level — hooks need a component boundary.
    const codeForEditor = [
      "function Demo() {",
      ...rawBody.split("\n").map((l) => `  ${l}`),
      "}",
      "",
      "render(<Demo />)",
    ].join("\n");
    return {
      importLines: importLines.join("\n"),
      editableCode: codeForEditor,
      noInline: true,
    };
  }

  // Simple JSX mode: extract just the JSX from inside return(...)
  const returnMatch = rawBody.match(/^\s*return\s*\(\s*([\s\S]*?)\s*\)\s*$/);
  const jsx = returnMatch ? returnMatch[1].trim() : rawBody;
  return {
    importLines: importLines.join("\n"),
    editableCode: jsx || fullCode,
    noInline: false,
  };
}

export function LiveCodeBlock({ code, scope: extraScope }: LiveCodeBlockProps) {
  const { importLines, editableCode, noInline } = useMemo(
    () => splitCode(code),
    [code],
  );

  const mergedScope = useMemo(
    () => (extraScope ? { ...defaultScope, ...extraScope } : defaultScope),
    [extraScope],
  );

  return (
    <div className="border-border my-6 overflow-hidden rounded-lg border">
      {/* Read-only import context */}
      {importLines && (
        <div className="bg-muted/30 border-border text-muted-foreground select-all whitespace-pre border-b px-4 py-2 font-mono text-xs">
          {importLines}
        </div>
      )}

      <LiveProvider code={editableCode} scope={mergedScope} noInline={noInline}>
        {/* Live preview */}
        <div className="bg-background border-border border-b p-6">
          <LivePreview />
        </div>

        {/* Error display */}
        <LiveError
          style={{
            padding: "0.5rem 1rem",
            margin: 0,
            fontSize: "0.8rem",
            fontFamily: "ui-monospace, monospace",
            color: "hsl(0, 84%, 60%)",
            backgroundColor: "hsl(0, 84%, 60%, 0.1)",
          }}
        />

        {/* Editable code */}
        <LiveEditor
          theme={themes.oneLight}
          style={{
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: "0.875rem",
            lineHeight: "1.6",
          }}
        />
      </LiveProvider>
    </div>
  );
}
