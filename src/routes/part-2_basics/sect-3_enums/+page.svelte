<script>
	import SchemaEditor from "$lib/editor/SchemaEditor.svelte";
	import TutorialPage from "$lib/ui/tutorial_page.svelte";
		
	import enums from "./enums.ids?raw";
</script>


<TutorialPage title="Enums">
	<p>This page is coming soon.</p>

	<SchemaEditor slot="workspace" file="enums.ids" source={enums} />
</TutorialPage>
