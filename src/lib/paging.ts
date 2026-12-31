import { dev } from "$app/environment"
import { base } from "$app/paths"


export interface Page {
    /** The page's route, e.g. `/part-2_basics/sect-3_enums`. */
    path: string,
    /** What the navigation calls it. */
    name: string
}

/** A part of the tutorial: its own page, then its sections. */
export interface Part extends Page {
    sections: Page[]
}

// The parts themselves are read from the route folders, by `$lib/server/parts`.
// Every page gets them as `page.data.parts`.

export const baseUrl = dev ? '/' : base + '/'

export const pageUrl = (page: Page): string => baseUrl + page.path.slice(1)

/** Every tutorial page, in reading order. */
export const readingOrder = (parts: Part[]): Page[] =>
    parts.flatMap(part => [part, ...part.sections])
