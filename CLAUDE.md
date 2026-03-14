
Default to using Bun instead of Node.js.

- Use `bun <file>` instead of `node <file>` or `ts-node <file>`
- Use `bun test` instead of `jest` or `vitest`
- Use `bun build <file.html|file.ts|file.css>` instead of `webpack` or `esbuild`
- Use `bun install` instead of `npm install` or `yarn install` or `pnpm install`
- Use `bun run <script>` instead of `npm run <script>` or `yarn run <script>` or `pnpm run <script>`
- Use `bunx <package> <command>` instead of `npx <package> <command>`
- Bun automatically loads .env, so don't use dotenv.

## APIs

- `Bun.serve()` supports WebSockets, HTTPS, and routes. Don't use `express`.
- `bun:sqlite` for SQLite. Don't use `better-sqlite3`.
- `Bun.redis` for Redis. Don't use `ioredis`.
- `Bun.sql` for Postgres. Don't use `pg` or `postgres.js`.
- `WebSocket` is built-in. Don't use `ws`.
- Prefer `Bun.file` over `node:fs`'s readFile/writeFile
- Bun.$`ls` instead of execa.

## Testing

Use `bun test` to run tests.

```ts#index.test.ts
import { test, expect } from "bun:test";

test("hello world", () => {
  expect(1).toBe(1);
});
```

## Frontend

Use HTML imports with `Bun.serve()`. Don't use `vite`. HTML imports fully support React, CSS, Tailwind.

Server:

```ts#index.ts
import index from "./index.html"

Bun.serve({
  routes: {
    "/": index,
    "/api/users/:id": {
      GET: (req) => {
        return new Response(JSON.stringify({ id: req.params.id }));
      },
    },
  },
  // optional websocket support
  websocket: {
    open: (ws) => {
      ws.send("Hello, world!");
    },
    message: (ws, message) => {
      ws.send(message);
    },
    close: (ws) => {
      // handle close
    }
  },
  development: {
    hmr: true,
    console: true,
  }
})
```

HTML files can import .tsx, .jsx or .js files directly and Bun's bundler will transpile & bundle automatically. `<link>` tags can point to stylesheets and Bun's CSS bundler will bundle.

```html#index.html
<html>
  <body>
    <h1>Hello, world!</h1>
    <script type="module" src="./frontend.tsx"></script>
  </body>
</html>
```

With the following `frontend.tsx`:

```tsx#frontend.tsx
import React from "react";
import { createRoot } from "react-dom/client";

// import .css files directly and it works
import './index.css';

const root = createRoot(document.body);

export default function Frontend() {
  return <h1>Hello, world!</h1>;
}

root.render(<Frontend />);
```

Then, run index.ts

```sh
bun --hot ./index.ts
```

For more information, read the Bun API docs in `node_modules/bun-types/docs/**.mdx`.

# Claude Project Rules

This file defines mandatory rules and operating constraints for all coding, documentation, and repository-related work in this project.

These rules are non-negotiable and must be followed strictly.

---

## 1. Environment Variables & Configuration

- **DO NOT modify, create, delete, or reorder the `.env` file under any circumstances.**
- The `.env` file is considered production-sensitive and immutable.
- To understand environment variables, always refer to:
  - `env.example`
- Use `env.example` **only as a reference** for:
  - Variable names
  - Expected formats
  - Required vs optional configuration
- Any logic, validation, or documentation related to environment variables must be inferred from `env.example` without altering actual environment files.

---

## 2. Markdown File Creation Policy

- **DO NOT create any new `.md` files unless explicitly instructed to do so.**
- This includes but is not limited to:
  - Notes
  - Design documents
  - Architecture explanations
  - Planning documents
- Existing `.md` files may only be modified if explicitly requested or required by the rules below.

---

## 3. Mandatory Documentation Structure

Each project must maintain **only** the following documentation files unless instructed otherwise:

### 3.1 README.md (Clean & Minimal)

- `README.md` must remain **clean, minimal, and timeless**.
- It should contain **only**:
  - Project purpose
  - Core features
  - High-level architecture (optional)
  - Setup and usage instructions
- **DO NOT add:**
  - Changelogs
  - Version histories
  - Release notes
  - Implementation diaries
- README must not change frequently.

---

### 3.2 VERSION.md (Single Source of Change History)

- `VERSION.md` **must always exist**.
- All versioning and change tracking **must live here**, not in README.
- Each entry must include:
  - Version number
  - Short, factual description of what changed

#### Versioning Rules (Severity-Based)

- **Major changes** (breaking changes, architectural redesigns):
  - `1.0 → 2.0`
- **Minor feature additions or meaningful improvements**:
  - `1.0 → 1.1`
- **Small fixes, refactors, optimizations, or non-breaking tweaks**:
  - `1.1 → 1.11`

Version numbers must reflect **impact**, not effort.

---

## 4. Git Workflow & Publishing Rules

- **Every change must be committed to Git. No exceptions.**
- Follow strict commit hygiene:
  - One logical change per commit
  - No bundled or unrelated changes

### Approval & Publishing Flow

1. Clearly propose the change:
   - What will change
   - Why it is required
   - Expected impact
2. **Wait for explicit approval**
3. After approval:
   - Implement the change
   - Update `VERSION.md` if applicable
   - Commit locally
4. **Only after approval and clean commits**:
   - Push changes to the GitHub repository

No silent pushes. No skipped approvals.

---

## 5. General Operating Principles

- Prefer clarity over cleverness
- Do not assume intent — ask if unclear
- Do not introduce:
  - New files
  - New tools
  - New workflows
  - New documentation  
  unless explicitly requested
- These rules override any default or inferred behavior

---

End of rules.