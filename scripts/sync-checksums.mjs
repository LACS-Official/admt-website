/**
 * Pull installer MD5 checksums from the latest ADMT GitHub Release.
 *
 * Primary path: the public release download URL (no token required, works on Vercel).
 * Fallback: GitHub API asset endpoint when GITHUB_TOKEN is available.
 *
 * This script MUST never abort a build: every failure keeps the last committed
 * snapshot in src/data/checksums.json and exits 0.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const repo = process.env.ADMT_REPO || "LACS-Official/admt";
const output = resolve("src/data/checksums.json");
const token = process.env.GITHUB_TOKEN || "";
const api = "https://api.github.com";
const directUrl = `https://github.com/${repo}/releases/latest/download/checksums.json`;

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "admt-website-checksum-sync",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

function readPrevious() {
  try {
    if (!existsSync(output)) return null;
    const parsed = JSON.parse(readFileSync(output, "utf8"));
    return parsed && parsed.files ? parsed : null;
  } catch {
    return null;
  }
}

function writeManifest(manifest) {
  if (!manifest || !manifest.files || typeof manifest.files !== "object") {
    throw new Error("invalid checksums manifest");
  }
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`[checksums] wrote ${manifest.version} / ${Object.keys(manifest.files).length} installer(s)`);
}

async function fromDirectUrl() {
  const res = await fetch(directUrl, {
    headers: { "User-Agent": "admt-website-checksum-sync" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`direct download ${res.status}`);
  const manifest = await res.json();
  writeManifest(manifest);
  return true;
}

async function fromApi() {
  if (!token) return false;
  const relRes = await fetch(`${api}/repos/${repo}/releases/latest`, { headers });
  if (!relRes.ok) return false;
  const release = await relRes.json();
  const asset = (release.assets || []).find((a) => a.name === "checksums.json");
  if (!asset) return false;
  const res = await fetch(`${api}/repos/${repo}/releases/assets/${asset.id}`, {
    headers: { ...headers, Accept: "application/octet-stream" },
  });
  if (!res.ok) return false;
  writeManifest(await res.json());
  return true;
}

async function main() {
  try {
    if (await fromDirectUrl()) return;
  } catch (error) {
    console.warn(`[checksums] direct download failed: ${error.message}`);
  }
  try {
    if (await fromApi()) return;
  } catch (error) {
    console.warn(`[checksums] API fallback failed: ${error.message}`);
  }
  const previous = readPrevious();
  console.warn(previous ? `[checksums] keeping ${previous.version || "previous"} snapshot` : "[checksums] no snapshot available");
}

// 兜底：无论同步结果如何，绝不阻断构建（Vercel prebuild 必须退出 0）
main()
  .catch((error) => {
    console.warn(`[checksums] unexpected error: ${error?.message || error}`);
    const previous = readPrevious();
    console.warn(previous ? `[checksums] keeping ${previous.version || "previous"} snapshot` : "[checksums] no snapshot available");
  })
  .finally(() => {
    process.exitCode = 0;
  });
