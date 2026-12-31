<script lang="ts">
    import { page } from "$app/state";
    import { baseUrl, pageUrl, readingOrder } from "#lib/paging.ts";
    import NavigationButton from "./navigation_button.svelte";

    const pages = $derived(readingOrder(page.data.parts))
    const index = $derived(pages.findIndex(({ path }) => path === page.route.id))
    const next = $derived(pages.at(index + 1))
</script>


<!-- Back from the first page goes to the site's home. -->
<div class="buttons">
    <NavigationButton href_url={index > 0 ? pageUrl(pages[index - 1]) : baseUrl} text="Back" />
    <NavigationButton href_url={next ? pageUrl(next) : null} text="Next" disabled={!next} />
</div>


<style>
    .buttons {
        display: flex;
        flex: none;
        gap: 4pt;
        padding: 10px 8px;

        align-items: center;
        justify-content: center;

        border-top: 3px ridge var(--border);
    }
</style>
