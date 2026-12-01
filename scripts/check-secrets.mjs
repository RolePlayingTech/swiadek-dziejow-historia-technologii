#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

const SECRET_RULES = [
  { id: "google-vertex-aq-key", re: /\bAQ\.[0-9A-Za-z._-]{25,}/ },
  { id: "google-api-key", re: /\bAIza[0-9A-Za-z_-]{30,}\b/ },
  { id: "google-oauth-token", re: /\bya29\.[0-9A-Za-z._-]{25,}/ },
  { id: "meta-access-token", re: /\bEAA[0-9A-Za-z]{25,}\b/ },
  { id: "openai-or-elevenlabs-key", re: /\bsk[-_][0-9A-Za-z_-]{24,}\b/ },
  { id: "github-pat", re: /\b(?:gh[pousr]_[0-9A-Za-z]{30,}|github_pat_[0-9A-Za-z_]{40,})\b/ },
  { id: "aws-access-key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { id: "private-key-pem", re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/ },
];

const BINARY_EXTS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".avif",
  ".gif",
  ".ico",
  ".woff",
  ".woff2",
  ".ttf",
  ".mp3",
  ".mp4",
  ".pdf",
]);

function getTrackedOrWalkedFiles() {
  try {
    const out = execFileSync("git", ["ls-files", "-z"], { cwd: ROOT, encoding: "utf8" });
    const tracked = out.split("\0").filter(Boolean);
    if (tracked.length > 0) return tracked;
  } catch {
    // Fallback walk before initial git add
  }
  const results = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (["node_modules", ".git", "dist", ".astro", "playwright-report", "test-results"].includes(entry.name)) {
        continue;
      }
      const rel = path.relative(ROOT, path.join(dir, entry.name));
      if (entry.isDirectory()) walk(path.join(dir, entry.name));
      else results.push(rel);
    }
  }
  walk(ROOT);
  return results;
}

const files = getTrackedOrWalkedFiles();
const findings = [];

for (const rel of files) {
  const base = path.basename(rel);
  if ((base === ".env" || base.startsWith(".env.")) && base !== ".env.example") {
    findings.push(`${rel}:1 [tracked-dotenv-file]`);
    continue;
  }
  const ext = path.extname(rel).toLowerCase();
  if (BINARY_EXTS.has(ext)) continue;

  const fullPath = path.join(ROOT, rel);
  if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) continue;

  const content = fs.readFileSync(fullPath, "utf8");
  const lines = content.split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const rule of SECRET_RULES) {
      if (rule.re.test(line)) {
        findings.push(`${rel}:${idx + 1} [${rule.id}]`);
      }
    }
  });
}

if (findings.length > 0) {
  console.error(`[check-secrets] FAILED (${findings.length} findings):`);
  for (const f of findings) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(`[check-secrets] OK (${files.length} files verified, 0 secrets).`);
