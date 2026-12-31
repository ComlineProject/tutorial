<script>
	import TutorialPage from "$lib/ui/tutorial_page.svelte";
</script>


<TutorialPage title="What is Comline?">
	<p>Comline is or can be a couple things:</p>
	
	<ul class="points">
		<li>a compiler</li>
		<li>a schema language</li>
		<li>a code generator</li>
		<li>a package manager</li>
		<li>and some more</li>
	</ul>
	
	<p>Let's go over them one by one, in a simple way.</p>
</TutorialPage>

<style>
	.points {
		text-align: left;
	}
	.points > li {
		padding-bottom: 4px;
	}
</style>
