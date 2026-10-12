## motion-director.workflow.library

### Goal

Open the video library: a local panel that lists every project this skill produced in a directory, with
its render, poster, contact sheet, brief and status, and lets the user organize the projects into folders
by drag and drop. Folders and placements are plain data in `<videosDir>/library.json`.

### Scope

- Applies to: any directory whose children are HyperFrames projects (`videos/`, a client folder, a studio
  archive). A project is a child folder with `hyperframes.json`, `BRIEF.md` or `out/`.
- Does not cover: editing a video (route to `build`, `score` or `verify`), moving or deleting project
  folders on disk (the library never writes inside a project).

### Triggers

- "Open the video library", "organize the videos", "put the showreels in a folder", "show me what we made".
- `/motion-director library [dir]`.

### Inputs

- The videos directory (default: the current directory). Optional `--port` (default 4747), `--no-open`.

### Invariants

- `bun` only; no dependencies; nothing is installed into the videos directory.
- The scan is read-only. The only file the library writes is `<videosDir>/library.json` (folders,
  placements, per-project notes and a user-set status); it is small, deterministic and safe to commit.
- Deleting a folder returns its projects to the root; it never touches the disk.
- Files are served only from inside the videos directory (the media route refuses paths that escape it).

### Procedure

1. `bun <skill>/scripts/library/serve.mjs <videosDir>`; it prints the URL (`http://localhost:4747`) and opens
   the browser (`--no-open` to skip). From a product repo that keeps its videos in `videos/`, run it from
   the repo root: `bun <skill>/scripts/library/serve.mjs videos`.
2. In the panel: **New folder** creates one; the pencil and trash icons beside a folder rename or delete it
   (deleting asks for confirmation and lists how many projects return to "No folder"). Drag a card onto a
   folder in the rail or onto a folder card at the top of "All projects"; on touch screens use the "Move
   to" select on the card. The status select (Draft, In progress, Rendered, Approved, Archived) and the
   notes icon record decisions in `library.json`. **Rescan** picks up projects produced while the panel is open.
3. Each card plays the latest render inline, downloads it, and opens the poster and the contact sheet. The
   card's text comes from the project's own `BRIEF.md` (message, length, aspect, flow) and `STORYBOARD.md`
   (frame statuses, which derive the default status).
4. Stop the server with Ctrl-C. Commit `library.json` with the videos if the organization should be shared.

### API (for agents and scripts)

`GET /api/library` · `POST /api/scan` · `POST /api/folders {name}` · `PATCH /api/folders/:id {name|order}` ·
`DELETE /api/folders/:id` · `PATCH /api/projects/:dir {folderId|notes|status}` · `GET /media/<dir>/<path>`.

### Outputs

- `<videosDir>/library.json`.

### Review gate

- [ ] Every project folder in the directory appears, with its latest render and poster when they exist.
- [ ] Creating, renaming and deleting a folder, and moving a project, each round-trip through
      `library.json` (reload the page: the state is still there).
- [ ] Nothing inside a project folder changed (`git status` shows only `library.json`).

### References

- [../../scripts/library/serve.mjs](../../scripts/library/serve.mjs) ·
  [../../scripts/library/index.html](../../scripts/library/index.html) · [../../SKILL.md](../../SKILL.md)
