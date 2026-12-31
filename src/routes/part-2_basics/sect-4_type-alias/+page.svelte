<script>
	import SchemaEditor from "#lib/editor/SchemaEditor.svelte";
	import TutorialPage from "#lib/ui/tutorial_page.svelte";

	import alias from "./alias.ids?raw";
</script>


<TutorialPage title="Type Alias">
	<p>This page is coming soon.</p>

	<SchemaEditor slot="workspace" file="alias.ids" source={alias} />
</TutorialPage>
