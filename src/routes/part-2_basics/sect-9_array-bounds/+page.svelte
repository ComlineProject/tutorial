<script>
	import TutorialPage from "$lib/ui/tutorial_page.svelte";
	import SchemaEditor from "$lib/editor/SchemaEditor.svelte";

	import array_bounds from "./array_bounds.ids?raw";
</script>


<TutorialPage title="Array Bounds">
	<SchemaEditor slot="workspace" file="array_bounds.ids" source={array_bounds} />
</TutorialPage>
