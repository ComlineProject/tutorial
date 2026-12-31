<script>
	import TutorialPage from "$lib/ui/tutorial_page.svelte";
	import SchemaEditor from "$lib/editor/SchemaEditor.svelte";

	import protocols from "./protocols.ids?raw";
</script>


<TutorialPage title="Protocols">
	<SchemaEditor slot="workspace" file="protocols.ids" source={protocols} />
</TutorialPage>
