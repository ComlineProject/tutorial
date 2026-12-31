<script>
	import TutorialPage from "$lib/ui/tutorial_page.svelte";
	import SchemaEditor from "$lib/editor/SchemaEditor.svelte";

	import types from "./types.ids?raw";
</script>


<TutorialPage title="Types">
	<SchemaEditor slot="workspace" file="types.ids" source={types} />
</TutorialPage>
