<script>
	import TutorialPage from "$lib/ui/tutorial_page.svelte";
	import SchemaEditor from "$lib/editor/SchemaEditor.svelte";

	import unions from "./unions.ids?raw";
</script>


<TutorialPage title="Unions">
	<SchemaEditor slot="workspace" file="unions.ids" source={unions} />
</TutorialPage>
