# Repository Guidelines

## Project Structure & Module Organization

- `workbench/src/`: React/TypeScript motion editor, including timeline, preview, state, and localization. `workbench/scripts/` contains generation and verification utilities.
- `demos/`: Remotion shots organized by category and kebab-case recipe directory; shared fixtures live in `demos/_fixtures/`. Treat `demos/_legacy/` as archived examples.
- `assets/lib/`: reusable animation components and helpers; `assets/scripts/` contains capture, rendering, and media tools.
- `references/`: production guidance and shot recipe cards. `gallery/` contains the static preview site and catalog.
- `publish/` and `shot-polish/`: Python publishing and frame-review utilities. `videos/` contains individual video projects.

## Build, Test, and Development Commands

Run commands from `video-shotcraft/` unless specified otherwise.

- `npm install`, then `npm test`: install root dependencies and run Vitest tests. `npm run test:watch` enables watch mode.
- In `workbench/`, run `npm install`, then `npm run dev` to launch Vite locally.
- In `workbench/`, `npm run build` checks TypeScript and builds production assets; `npm run preview` serves that build.
- In `workbench/`, `npm run studio` launches Remotion Studio; `npm run gen` regenerates the demo index. Development and build commands also generate it automatically.
- In `workbench/`, run relevant checks: `npm run test:platform`, `npm run test:themes`, `npm run test:cut-transitions`, or `npm run test:legacy`.

## Coding Style & Naming Conventions

Match surrounding code: two-space indentation in TypeScript/JavaScript and four spaces in Python. Use PascalCase component filenames, camelCase functions, and kebab-case recipe directories. Preserve local quote conventions. Workbench TypeScript uses strict checking; no repository-wide ESLint or Prettier configuration is present.

## Testing Guidelines

Use Vitest for `*.test.ts` and `*.test.mjs` tests, including helpers under `assets/lib/helpers/__tests__/`. Python utilities use `unittest` and `test_*.py` filenames:

```sh
python -m unittest publish/test_upload_post.py -v
python -m unittest discover -s shot-polish -p test_sheet.py -v
python -m unittest discover -s assets/scripts -p test_sfx_source.py -v
```

Contact-sheet tests require `ffmpeg` and `ffprobe` on PATH. No coverage threshold is configured. Add regression tests for behavior changes and inspect affected animation frames.

## Commit & Pull Request Guidelines

History mixes imperative subjects with scoped messages such as `fix(workbench): ...` and `fix(pipeline): ...`; follow either established pattern. Keep changes focused. In PRs, explain the resulting behavior, list validation performed, link relevant issues, and attach screenshots or short clips for visual changes.

## Assets & Configuration

Keep credentials out of source control. Respect `.gitignore` for render outputs and local media; gallery MP4 previews are distributed through releases rather than committed directly.
