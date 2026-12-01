#!/usr/bin/env node
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, "dist");

const destArgIdx = process.argv.indexOf("--dest");
const DEST_DIR =
  destArgIdx !== -1 && process.argv[destArgIdx + 1]
    ? path.resolve(process.argv[destArgIdx + 1])
    : "/var/tmp/historia-technologii-export-ready";

if (DEST_DIR.startsWith("/var/www/") && process.env.ALLOW_LIVE_WEBROOT_WRITE !== "1") {
  console.error(
    `[build-portal-export] Refusing to write directly to live /var/www (${DEST_DIR}) without ALLOW_LIVE_WEBROOT_WRITE=1.`
  );
  process.exit(1);
}

execSync("npm test", { cwd: ROOT, stdio: "inherit" });
execSync("npm run build", { cwd: ROOT, stdio: "inherit" });

fs.rmSync(DEST_DIR, { recursive: true, force: true });
fs.mkdirSync(path.dirname(DEST_DIR), { recursive: true });
fs.cpSync(DIST_DIR, DEST_DIR, { recursive: true });

console.log(`[build-portal-export] Export ready at: ${DEST_DIR}`);
