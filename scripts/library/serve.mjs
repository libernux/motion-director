#!/usr/bin/env bun
/**
 * Video library: a local panel that organizes the projects this skill produces.
 *
 * Scans a videos directory (every child folder that is a HyperFrames project: hyperframes.json, BRIEF.md
 * or out/*.mp4), reads each project's brief, storyboard status, renders and poster, and serves a page where
 * projects can be dragged into folders. Folders and placements live in <videosDir>/library.json (plain JSON,
 * safe to commit); nothing inside a project folder is ever written.
 *
 * usage: bun <skill>/scripts/library/serve.mjs [videosDir] [--port 4747] [--no-open]
 *        bun <skill>/scripts/library/serve.mjs videos            # from a product repo that keeps videos/ in it
 *
 * API (all JSON):
 *   GET    /api/library                 folders + projects (scan merged with library.json)
 *   POST   /api/scan                    rescan the directory
 *   POST   /api/folders        {name}   create
 *   PATCH  /api/folders/:id    {name|order}
 *   DELETE /api/folders/:id             delete; its projects go back to the root
 *   PATCH  /api/projects/:dir  {folderId|notes|status}
 *   GET    /media/<dir>/<path>          a file inside a project (renders, posters, contact sheets)
 */
import { readdir, readFile, stat, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const flag = (name, dflt) => {
  const i = args.indexOf(name);
  if (i < 0) return dflt;
  const v = args[i + 1];
  args.splice(i, v && !v.startsWith("--") ? 2 : 1);
  return v && !v.startsWith("--") ? v : true;
};
const PORT = Number(flag("--port", 4747));
const NO_OPEN = flag("--no-open", false) === true;
const ROOT = path.resolve(args[0] || ".");
const LIB = path.join(ROOT, "library.json");
const HERE = path.dirname(new URL(import.meta.url).pathname);
const PAGE = path.join(HERE, "index.html");

if (!existsSync(ROOT)) {
  console.error(`videos directory not found: ${ROOT}`);
  process.exit(1);
}

// ── library.json ──────────────────────────────────────────────────────────────
const EMPTY = { version: 1, folders: [], projects: {} };
async function loadLib() {
  try {
    const raw = JSON.parse(await readFile(LIB, "utf8"));
    return { version: 1, folders: Array.isArray(raw.folders) ? raw.folders : [], projects: raw.projects && typeof raw.projects === "object" ? raw.projects : {} };
  } catch {
    return structuredClone(EMPTY);
  }
}
let lib = await loadLib();
let writing = Promise.resolve();
function saveLib() {
  writing = writing.then(() => writeFile(LIB, JSON.stringify(lib, null, 2) + "\n"));
  return writing;
}
const id = (prefix) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// ── scan ──────────────────────────────────────────────────────────────────────
const frontmatter = (md) => {
  const m = md.match(/^---\n([\s\S]*?)\n---/);
  const out = {};
  if (!m) return out;
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^"(.*)"$/, "$1").trim();
  }
  return out;
};
async function readText(p) {
  try {
    return await readFile(p, "utf8");
  } catch {
    return null;
  }
}
async function listFiles(dir, exts) {
  try {
    const names = await readdir(dir);
    const out = [];
    for (const n of names) {
      if (!exts.some((e) => n.toLowerCase().endsWith(e))) continue;
      const s = await stat(path.join(dir, n));
      if (s.isFile()) out.push({ name: n, size: s.size, mtime: s.mtimeMs });
    }
    return out.sort((a, b) => b.mtime - a.mtime);
  } catch {
    return [];
  }
}
let scanned = [];
async function scan() {
  const names = (await readdir(ROOT, { withFileTypes: true })).filter((d) => d.isDirectory() && !d.name.startsWith(".") && d.name !== "node_modules").map((d) => d.name);
  const out = [];
  for (const dir of names) {
    const p = path.join(ROOT, dir);
    const isProject = existsSync(path.join(p, "hyperframes.json")) || existsSync(path.join(p, "BRIEF.md")) || existsSync(path.join(p, "out"));
    if (!isProject) continue;
    const brief = frontmatter((await readText(path.join(p, "BRIEF.md"))) || "");
    const story = frontmatter((await readText(path.join(p, "STORYBOARD.md"))) || "");
    const storyMd = (await readText(path.join(p, "STORYBOARD.md"))) || "";
    const statuses = [...storyMd.matchAll(/status:\s*(\w+)/g)].map((m) => m[1]);
    const renders = await listFiles(path.join(p, "out"), [".mp4", ".mov", ".webm"]);
    const posters = await listFiles(path.join(p, "out"), [".png", ".jpg", ".jpeg"]);
    const sheet = existsSync(path.join(p, "snapshots", "contact-sheet.jpg")) ? `snapshots/contact-sheet.jpg` : null;
    let meta = {};
    try {
      meta = JSON.parse((await readText(path.join(p, "meta.json"))) || "{}");
    } catch {
      meta = {};
    }
    const st = await stat(p);
    const derived = renders.length ? (statuses.length && statuses.every((s) => s === "rendered") ? "rendered" : "rendered") : statuses.length ? "in-progress" : "draft";
    out.push({
      dir,
      name: meta.name && meta.name !== dir ? meta.name : dir,
      message: brief.message || story.message || "",
      length: brief.length || story.duration || "",
      aspect: brief.aspect || "",
      language: brief.language || "",
      flow: brief.flow || story.format || "",
      renders: renders.map((r) => ({ path: `out/${r.name}`, size: r.size, mtime: r.mtime })),
      poster: posters.length ? `out/${posters[0].name}` : sheet,
      sheet,
      derivedStatus: derived,
      updatedAt: Math.max(st.mtimeMs, ...renders.map((r) => r.mtime)),
    });
  }
  scanned = out.sort((a, b) => b.updatedAt - a.updatedAt);
  // forget placements of folders that no longer exist
  for (const [dir, p] of Object.entries(lib.projects)) if (p.folderId && !lib.folders.some((f) => f.id === p.folderId)) p.folderId = null;
  return scanned;
}
await scan();

function library() {
  const projects = scanned.map((p) => ({ ...p, ...(lib.projects[p.dir] || {}), folderId: (lib.projects[p.dir] || {}).folderId || null }));
  const missing = Object.keys(lib.projects).filter((dir) => !scanned.some((p) => p.dir === dir));
  return { root: ROOT, folders: [...lib.folders].sort((a, b) => (a.order || 0) - (b.order || 0)), projects, missing };
}

// ── http ──────────────────────────────────────────────────────────────────────
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const bad = (msg, status = 400) => json({ error: msg }, status);
const TYPES = { ".mp4": "video/mp4", ".mov": "video/quicktime", ".webm": "video/webm", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".md": "text/markdown; charset=utf-8", ".json": "application/json" };

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const parts = url.pathname.split("/").filter(Boolean);
    const body = async () => {
      try {
        return await req.json();
      } catch {
        return {};
      }
    };

    if (req.method === "GET" && parts.length === 0) return new Response(Bun.file(PAGE), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });

    if (parts[0] === "media") {
      // /media/<dir>/<path inside the project>; never escapes ROOT
      const dir = parts[1];
      const rel = parts.slice(2).join("/");
      const full = path.resolve(ROOT, dir || "", rel);
      if (!dir || !rel || !full.startsWith(ROOT + path.sep)) return bad("not found", 404);
      const f = Bun.file(full);
      if (!(await f.exists())) return bad("not found", 404);
      const type = TYPES[path.extname(full).toLowerCase()] || "application/octet-stream";
      const headers = { "content-type": type, "accept-ranges": "bytes" };
      if (url.searchParams.has("download")) headers["content-disposition"] = `attachment; filename="${path.basename(full)}"`;
      const range = req.headers.get("range");
      if (range) {
        const m = range.match(/bytes=(\d*)-(\d*)/);
        const size = f.size;
        const start = m && m[1] ? Number(m[1]) : 0;
        const end = m && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
        return new Response(f.slice(start, end + 1), { status: 206, headers: { ...headers, "content-range": `bytes ${start}-${end}/${size}`, "content-length": String(end - start + 1) } });
      }
      return new Response(f, { headers });
    }

    if (parts[0] !== "api") return bad("not found", 404);
    const res = parts[1];
    const key = parts[2] ? decodeURIComponent(parts[2]) : null;

    if (res === "library" && req.method === "GET") return json(library());
    if (res === "scan" && req.method === "POST") {
      await scan();
      return json(library());
    }
    if (res === "folders") {
      if (req.method === "POST") {
        const { name } = await body();
        const n = String(name || "").trim();
        if (!n) return bad("name is required");
        if (lib.folders.some((f) => f.name.toLowerCase() === n.toLowerCase())) return bad("a folder with this name already exists", 409);
        const folder = { id: id("f"), name: n, order: lib.folders.length ? Math.max(...lib.folders.map((f) => f.order || 0)) + 1 : 1, createdAt: new Date().toISOString() };
        lib.folders.push(folder);
        await saveLib();
        return json(folder, 201);
      }
      const folder = lib.folders.find((f) => f.id === key);
      if (!folder) return bad("folder not found", 404);
      if (req.method === "PATCH") {
        const b = await body();
        if (b.name !== undefined) {
          const n = String(b.name).trim();
          if (!n) return bad("name is required");
          if (lib.folders.some((f) => f.id !== key && f.name.toLowerCase() === n.toLowerCase())) return bad("a folder with this name already exists", 409);
          folder.name = n;
        }
        if (b.order !== undefined && Number.isFinite(Number(b.order))) folder.order = Number(b.order);
        await saveLib();
        return json(folder);
      }
      if (req.method === "DELETE") {
        let moved = 0;
        for (const p of Object.values(lib.projects)) if (p.folderId === key) (p.folderId = null), moved++;
        lib.folders = lib.folders.filter((f) => f.id !== key);
        await saveLib();
        return json({ deleted: key, movedToRoot: moved });
      }
    }
    if (res === "projects" && req.method === "PATCH" && key) {
      if (!scanned.some((p) => p.dir === key)) return bad("project not found", 404);
      const b = await body();
      const entry = (lib.projects[key] ||= {});
      if (b.folderId !== undefined) {
        if (b.folderId && !lib.folders.some((f) => f.id === b.folderId)) return bad("folder not found", 404);
        entry.folderId = b.folderId || null;
      }
      if (b.notes !== undefined) entry.notes = String(b.notes).slice(0, 2000);
      if (b.status !== undefined) {
        if (!["draft", "in-progress", "rendered", "approved", "archived"].includes(b.status)) return bad("unknown status");
        entry.status = b.status;
      }
      await saveLib();
      return json({ dir: key, ...entry });
    }
    return bad("not found", 404);
  },
});

const addr = `http://localhost:${server.port}`;
console.log(`motion-director library · ${scanned.length} project(s) in ${ROOT}\n${addr}`);
if (!NO_OPEN) {
  const cmd = process.platform === "darwin" ? ["open", addr] : process.platform === "win32" ? ["cmd", "/c", "start", "", addr] : ["xdg-open", addr];
  try {
    Bun.spawn(cmd, { stdout: "ignore", stderr: "ignore" });
  } catch {
    /* no browser on this machine: the URL is printed above */
  }
}
