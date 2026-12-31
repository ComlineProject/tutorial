<script>
	import SchemaEditor from "#lib/editor/SchemaEditor.svelte";
	import TutorialPage from "#lib/ui/tutorial_page.svelte";

	import consts from "./consts.ids?raw";
</script>


<TutorialPage title="Constants">
	<p>This page is coming soon.</p>

	<SchemaEditor slot="workspace" file="consts.ids" source={consts} />
</TutorialPage>
