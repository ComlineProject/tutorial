import { describe, expect, it } from "vitest"
import { buildParts } from "./parts"

const file = (folder: string) => `/src/routes/${folder}/+page.svelte`
const page = (attributes: string) => `<script></script>\n\n<TutorialPage ${attributes}>\n\t<p>Text</p>\n</TutorialPage>\n`

describe("buildParts", () => {
    it("orders parts and sections by number, not alphabetically", () => {
        const parts = buildParts({
            [file("part-10_last")]: page('title="Last"'),
            [file("part-2_basics/sect-10_protocols")]: page('title="Protocols"'),
            [file("part-2_basics/sect-9_arrays")]: page('title="Arrays"'),
            [file("part-2_basics")]: page('title="Basics"')
        })
        expect(parts).toEqual([
            {
                path: "/part-2_basics", name: "Basics", sections: [
                    { path: "/part-2_basics/sect-9_arrays", name: "Arrays" },
                    { path: "/part-2_basics/sect-10_protocols", name: "Protocols" }
                ]
            },
            { path: "/part-10_last", name: "Last", sections: [] }
        ])
    })

    it("names a page by its navTitle when it has one", () => {
        const name = (attributes: string) => buildParts({ [file("part-1_a")]: page(attributes) })[0].name
        expect(name('title="What is it?"')).toBe("What is it?")
        expect(name('title="What is it?" navTitle="It"')).toBe("It")
        expect(name('\n\tnavTitle="It"\n\ttitle="What is it?"\n')).toBe("It")
        expect(name(`title='Say "a > b"'`)).toBe('Say "a > b"')
    })

    it("rejects a page it can't place or name", () => {
        const a = page('title="A"')
        expect(() => buildParts({ [file("part-1_a")]: page("") })).toThrow("needs a plain")
        expect(() => buildParts({ [file("part-1_a")]: page('title="{name}"') })).toThrow("needs a plain")
        expect(() => buildParts({ [file("part-one")]: a })).toThrow("expected a part-N_name/")
        expect(() => buildParts({ [file("part-1_a")]: a, [file("part-1_b")]: a })).toThrow("same number")
        expect(() => buildParts({
            [file("part-1_a")]: a, [file("part-1_a/sect-1_b")]: a, [file("part-1_a/sect-1_c")]: a
        })).toThrow("same number")
        expect(() => buildParts({ [file("part-1_a")]: a, [file("part-2_b/sect-1_c")]: a })).toThrow("no +page.svelte")
    })
})
