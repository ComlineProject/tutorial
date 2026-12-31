// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
import type { Part } from '#lib/paging.ts';

declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			parts: Part[];
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
