<script>
	import SchemaEditor from "#lib/editor/SchemaEditor.svelte";
	import TutorialPage from "#lib/ui/tutorial_page.svelte";
	
	import schema from "./config.idp?raw";
</script>


<TutorialPage title="Manifest">
	<p>This page is coming soon.</p>

	<SchemaEditor slot="workspace" file="config.idp" source={schema} />
</TutorialPage>
