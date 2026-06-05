#!/usr/bin/env node
/**
 * Snapshot-style oxfmt checks for Angular templates and inline metadata.
 *
 * - Default: format temp copies of the fixtures and compare to committed snapshots.
 * - Regenerate snapshots after intentional fixture or oxfmt upgrades:
 *     UPDATE_OXFMT_SNAPSHOTS=1 pnpm run test:oxfmt
 */
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, "..");
const oxfmtBin = join(projectRoot, "node_modules", ".bin", "oxfmt");
const updateSnapshots = process.env.UPDATE_OXFMT_SNAPSHOTS === "1";

const targets = [
  {
    id: "only-html-suffix-template",
    description:
      "Template file named *.html (not *.component.html): @if / @for / @empty, bindings, interpolation",
    relativePath: "src/app/demos/only-html-suffix/only-html-suffix.html",
    snapshotRelativePath: "tools/snapshots/only-html-suffix.html.snap",
  },
  {
    id: "component-html-suffix-template",
    description:
      "Angular CLI-style *.component.html: same control-flow shapes as the plain *.html probe",
    relativePath: "src/app/demos/component-html/component-html.component.html",
    snapshotRelativePath: "tools/snapshots/component-html.component.html.snap",
  },
  {
    id: "inline-template-and-styles-in-ts",
    description:
      "Inline template with @if / @else, event + property + interpolation; inline styles with rules + @media",
    relativePath: "src/app/demos/inline-shell/inline-shell.ts",
    snapshotRelativePath: "tools/snapshots/inline-shell.ts.snap",
  },
];

function normalizeNewlines(text) {
  return text.replace(/\r\n/g, "\n");
}

function runOxfmt(args) {
  return spawnSync(oxfmtBin, args, {
    encoding: "utf8",
    cwd: projectRoot,
  });
}

function firstDiffLine(expected, actual) {
  const a = expected.split("\n");
  const b = actual.split("\n");
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < max; i++) {
    if (a[i] !== b[i]) {
      return { line: i + 1, expected: a[i] ?? "<eof>", actual: b[i] ?? "<eof>" };
    }
  }
  return null;
}

const rows = [];

for (const target of targets) {
  const absoluteSource = join(projectRoot, target.relativePath);
  const absoluteSnapshot = join(projectRoot, target.snapshotRelativePath);

  const tmpDir = mkdtempSync(join(tmpdir(), "oxfmt-angular-"));
  const fileName = target.relativePath.split("/").pop();
  const absoluteCopy = join(tmpDir, fileName);

  copyFileSync(absoluteSource, absoluteCopy);
  const before = normalizeNewlines(readFileSync(absoluteCopy, "utf8"));

  const fmt = runOxfmt(["--write", absoluteCopy]);
  const formatted = normalizeNewlines(readFileSync(absoluteCopy, "utf8"));
  rmSync(tmpDir, { recursive: true, force: true });

  if (fmt.status !== 0) {
    console.error(target.id, "oxfmt --write failed:", fmt.stderr || fmt.stdout);
    process.exit(1);
  }

  if (updateSnapshots) {
    let previous = null;
    try {
      previous = normalizeNewlines(readFileSync(absoluteSnapshot, "utf8"));
    } catch {
      // first run or removed snapshot
    }
    writeFileSync(absoluteSnapshot, formatted, "utf8");
    rows.push({
      id: target.id,
      action: "wrote-snapshot",
      snapshot: target.snapshotRelativePath,
      changedFromPrevious: previous === null ? true : previous !== formatted,
    });
    continue;
  }

  let expected;
  try {
    expected = normalizeNewlines(readFileSync(absoluteSnapshot, "utf8"));
  } catch {
    console.error(
      `Missing snapshot ${target.snapshotRelativePath}. Run: UPDATE_OXFMT_SNAPSHOTS=1 pnpm run test:oxfmt`,
    );
    process.exit(1);
  }

  if (formatted !== expected) {
    const diff = firstDiffLine(expected, formatted);
    console.error(`\nSnapshot mismatch: ${target.id}`);
    console.error("fixture:", target.relativePath);
    console.error("snapshot:", target.snapshotRelativePath);
    if (diff) {
      console.error(`first diff at line ${diff.line}`);
      console.error("expected:", diff.expected);
      console.error("actual:  ", diff.actual);
    }
    console.error("\nRegenerate snapshots if this drift is intentional:");
    console.error("  UPDATE_OXFMT_SNAPSHOTS=1 pnpm run test:oxfmt\n");
    process.exit(1);
  }

  rows.push({
    id: target.id,
    description: target.description,
    fixture: target.relativePath,
    snapshot: target.snapshotRelativePath,
    oxfmtChangedCopy: before !== formatted,
    snapshotMatch: true,
  });
}

console.log(
  JSON.stringify(
    {
      ok: true,
      updateSnapshots,
      results: rows,
    },
    null,
    2,
  ),
);
