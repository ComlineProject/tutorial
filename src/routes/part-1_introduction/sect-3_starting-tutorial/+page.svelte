<script>
	import DefaultLanguagePicker from "$lib/ui/DefaultLanguagePicker.svelte";
	import TutorialPage from "$lib/ui/tutorial_page.svelte";
</script>


<TutorialPage title="Starting tutorial">
	<p>To have a better tutorial experience, pick one or more languages to show by default</p>

	<DefaultLanguagePicker />

</TutorialPage>

<style>
	.points {
		text-align: left;
	}
	.points > li {
		padding-bottom: 4px;
	}
</style>
