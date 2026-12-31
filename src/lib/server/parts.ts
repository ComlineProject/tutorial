import type { Page, Part } from "#lib/paging.ts"


const PAGE_FILE = /^\/src\/routes\/part-(\d+)_[^/]+(?:\/sect-(\d+)_[^/]+)?\/\+page\.svelte$/

/** Builds the tutorial's tree from the source of its pages, keyed by file:
 *  `part-N_…/+page.svelte` for a part, `part-N_…/sect-N_…/+page.svelte` for a
 *  section. The numbers give the order, and each page's `<TutorialPage>` its
 *  name. A page that doesn't fit throws, which fails the build. */
export function buildParts(sources: Record<string, string>): Part[] {
    const pages = Object.entries(sources).map(([file, source]) => {
        const match = file.match(PAGE_FILE)
        if (!match) throw new Error(`${file}: expected a part-N_name/ or part-N_name/sect-N_name/ folder`)

        const path = file.slice("/src/routes".length, -"/+page.svelte".length)
        // A part's own page counts as section 0, so it sorts before its sections.
        return { file, path, name: pageName(file, source), part: Number(match[1]), section: Number(match[2] ?? 0) }
    })
    pages.sort((a, b) => a.part - b.part || a.section - b.section)

    const parts: Part[] = []
    pages.forEach(({ file, path, name, part, section }, i) => {
        const before = pages[i - 1]
        if (before?.part === part && before.section === section)
            throw new Error(`${file}: has the same number as ${before.file}`)

        const page: Page = { path, name }
        if (section === 0) {
            parts.push({ ...page, sections: [] })
            return
        }
        const parent = parts.at(-1)
        if (!parent || !path.startsWith(parent.path + "/"))
            throw new Error(`${file}: its part has no +page.svelte`)
        parent.sections.push(page)
    })
    return parts
}

/** The `navTitle` of a page's `<TutorialPage>`, or else its `title`. */
function pageName(file: string, source: string): string {
    const tag = source.match(/<TutorialPage\b(?:"[^"]*"|'[^']*'|[^>"'])*>/)?.[0] ?? ""
    const attribute = (name: string) =>
        tag.match(new RegExp(`\\s${name}=(["'])([^{}]+?)\\1`))?.[2]

    const title = attribute("title")
    if (!title) throw new Error(`${file}: needs a plain <TutorialPage title="…">`)
    return attribute("navTitle") ?? title
}
