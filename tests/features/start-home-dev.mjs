import { spawn } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = fileURLToPath(new URL("../../", import.meta.url));
const scratchDir = join(projectDir, ".next");

mkdirSync(scratchDir, { recursive: true });
const appDir = mkdtempSync(join(scratchDir, "home-fixture-"));
process.once("exit", () => rmSync(appDir, { recursive: true, force: true }));

// Next generates next-env.d.ts in the app root, regardless of distDir.
// Copy only app inputs; dependencies resolve from the parent checkout.
for (const entry of [
  "src",
  "public",
  "package.json",
  "next.config.ts",
  "tsconfig.json",
]) {
  cpSync(join(projectDir, entry), join(appDir, entry), { recursive: true });
}

const server = spawn(
  process.execPath,
  [
    join(projectDir, "node_modules/next/dist/bin/next"),
    "dev",
    "--hostname",
    "127.0.0.1",
    "--port",
    "3015",
  ],
  {
    cwd: appDir,
    stdio: "inherit",
  },
);
process.once("SIGINT", () => server.kill("SIGINT"));
process.once("SIGTERM", () => server.kill("SIGTERM"));
server.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
