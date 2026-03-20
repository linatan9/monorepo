/**
 * Собирает @platform-demo/ui и копирует артефакты в packages/ui-releases/<version>.
 * Имитация локальной публикации: borrower/underwriter подключают версии через file:.
 *
 * Запуск: pnpm run ui:release-local
 * Или для одной версии: node scripts/publish-ui-local.js 0.0.1
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const UI_PKG = path.join(ROOT, "packages", "ui");
const RELEASES_DIR = path.join(ROOT, "packages", "ui-releases");

const VERSIONS = process.argv.slice(2).length ? process.argv.slice(2) : ["0.0.1", "0.0.2"];

function buildUi() {
  console.log("Building @platform-demo/ui...");
  execSync("pnpm run build", { cwd: UI_PKG, stdio: "inherit" });
}

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const name of fs.readdirSync(src)) {
    const s = path.join(src, name);
    const d = path.join(dest, name);
    if (fs.statSync(s).isDirectory()) {
      copyRecursive(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

function createReleasePackageJson(version) {
  return {
    name: "@platform-demo/ui",
    version,
    private: true,
    main: "dist/index.js",
    module: "dist/index.mjs",
    types: "dist/index.d.ts",
    exports: {
      ".": {
        import: "./dist/index.mjs",
        require: "./dist/index.js",
        types: "./dist/index.d.ts",
      },
    },
    peerDependencies: {
      react: "^18 || ^19",
      "react-dom": "^18 || ^19",
    },
  };
}

function publishVersion(version) {
  const outDir = path.join(RELEASES_DIR, version);
  const uiDist = path.join(UI_PKG, "dist");
  if (!fs.existsSync(uiDist)) {
    console.error("Run build first: pnpm --filter @platform-demo/ui run build");
    process.exit(1);
  }
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, "package.json"),
    JSON.stringify(createReleasePackageJson(version), null, 2)
  );
  copyRecursive(uiDist, path.join(outDir, "dist"));
  console.log("Published @platform-demo/ui@" + version + " -> " + outDir);
}

function main() {
  buildUi();
  for (const v of VERSIONS) {
    publishVersion(v);
  }
  console.log("Done. Borrower uses file:../../packages/ui-releases/0.0.1, underwriter 0.0.2.");
}

main();
