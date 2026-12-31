import { buildParts } from "#lib/server/parts.ts";

// Read while building, so the pages' sources stay out of what the reader downloads.
const sources = import.meta.glob<string>("/src/routes/part-*/**/+page.svelte", {
	query: "?raw",
	import: "default",
	eager: true
});

export const load = () => ({ parts: buildParts(sources) });
