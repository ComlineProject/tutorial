<script>
	import TutorialPage from "#lib/ui/tutorial_page.svelte";
	import SchemaEditor from "#lib/editor/SchemaEditor.svelte";

	import arrays from "./arrays.ids?raw";
</script>


<TutorialPage title="Arrays">
	<SchemaEditor slot="workspace" file="arrays.ids" source={arrays} />
</TutorialPage>
