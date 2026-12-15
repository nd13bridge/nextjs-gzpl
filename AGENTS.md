<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Trabajo pendiente

- Datos estructurados (`lib/schema.ts`): añadir en el `LegalService` del despacho la propiedad `sameAs` con los enlaces al perfil de Google Business Profile y a LinkedIn cuando el despacho los facilite. El nombre, la dirección y el teléfono del schema deben coincidir exactamente con los de Google Business Profile.
