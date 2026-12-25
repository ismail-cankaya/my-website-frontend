/**
 * Fails when a code file has no guide under docs/.
 * Rule: src/components/ui/Button.tsx  ->  docs/src/components/ui/Button.tsx.md
 *
 * Run: npm run docs:check
 */
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const CODE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".mjs", ".cjs", ".mts", ".css"]);
const SCANNED_FOLDERS = ["src", "e2e", "scripts"];
const ROOT_FILES = [
  "next.config.ts",
  "eslint.config.mjs",
  "prettier.config.mjs",
  "vitest.config.mts",
  "vitest.setup.ts",
  "playwright.config.ts",
];
// Not code by extension, but worth a guide: they build and test the site.
const EXTRA_FILES = ["Dockerfile", path.join(".github", "workflows", "ci.yml")];
const IGNORED_FILES = new Set(["next-env.d.ts"]);

function listFilesRecursively(folder) {
  if (!existsSync(folder)) return [];

  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(folder, entry.name);
    return entry.isDirectory() ? listFilesRecursively(entryPath) : [entryPath];
  });
}

function isCodeFile(filePath) {
  const fileName = path.basename(filePath);
  return CODE_EXTENSIONS.has(path.extname(fileName)) && !IGNORED_FILES.has(fileName);
}

function getGuidePath(codePath) {
  return path.join("docs", `${codePath}.md`);
}

const codeFiles = [
  ...SCANNED_FOLDERS.flatMap(listFilesRecursively),
  ...ROOT_FILES.filter((file) => existsSync(file)),
]
  .filter(isCodeFile)
  .concat(EXTRA_FILES.filter((file) => existsSync(file)));

const missingGuides = codeFiles.filter((file) => !existsSync(getGuidePath(file)));

if (missingGuides.length > 0) {
  console.error("Missing code guides (see docs/README.md):");
  for (const file of missingGuides) {
    console.error(`  ${file}  ->  ${getGuidePath(file)}`);
  }
  process.exit(1);
}

console.warn(`Code guides OK: ${codeFiles.length} files documented.`);
