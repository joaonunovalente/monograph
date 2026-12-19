# Simple Icons

Applies to the icons in this folder — currently `npm.svg`, `pnpm.svg`,
`yarn.svg`, `bun.svg`, `deno.svg`, `javascript.svg`, `typescript.svg`,
`python.svg`, `bash.svg` (upstream `gnubash.svg`), `json.svg`, `markdown.svg`, `git.svg`,
`docker.svg`, `go.svg`, `html.svg` (upstream `html5.svg`), and `rust.svg`.

Source: <https://simpleicons.org/> (CC0 1.0 Universal: <https://creativecommons.org/publicdomain/zero/1.0/>)

Paths copied from the Simple Icons project, then recolored with each
brand's official color (npm red/white, pnpm orange, yarn blue, bun orange,
JavaScript yellow, TypeScript blue, Python blue, Bash green, Git red-orange,
Docker blue, Go cyan, HTML orange). Icons whose brand color is plain black (JSON, Markdown, Deno,
Rust) use `var(--foreground)` instead, so they stay visible in both light
and dark mode.
The wrapping `<svg>` tag was normalized to match this project's icons
(`xmlns`, `viewBox`) and the inner `<title>` was dropped because icons render
via `LocalIcon.astro` with `aria-hidden="true"` (decorative).

## Brand icons

All brand icons are trademarks of their respective owners. Use them only to
represent the company, product, or service to which they refer.
`npm.svg`, `pnpm.svg`, `yarn.svg`, and `bun.svg` are such brand icons.
