<script>
	import SchemaEditor from "$lib/editor/SchemaEditor.svelte";
	import TutorialPage from "$lib/ui/tutorial_page.svelte";
	
	import user_configuration from "./comline.toml?raw";
</script>


<TutorialPage title="User Configuration">
	<p>This page is coming soon.</p>

	<SchemaEditor slot="workspace" file="comline.toml" source={user_configuration} />
</TutorialPage>
