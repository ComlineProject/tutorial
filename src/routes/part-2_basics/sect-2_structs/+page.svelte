<script>
	import TutorialPage from "#lib/ui/tutorial_page.svelte";
	import SchemaEditor from "#lib/editor/SchemaEditor.svelte";
	import Code from "#lib/editor/Code.svelte";

	import structs from "./structs.ids?raw";
</script>


<TutorialPage title="Structs">
	<p>In a schema it is possible to define structures using the <Code src="struct" /> keyword</p>

	<SchemaEditor slot="workspace" file="structs.ids" source={structs} />
</TutorialPage>
