<script>
	import TutorialPage from "$lib/ui/tutorial_page.svelte";
	import SchemaEditor from "$lib/editor/SchemaEditor.svelte";
	import Code from "$lib/editor/Code.svelte";

	import schema from "./schema.ids?raw";
</script>


<TutorialPage title="What is a Schema?" navTitle="Your first schema">
	<p>In a Schema you can define data types and protocols.</p>
	
	<p>
		A schema describes the data two programs exchange and the calls one makes on the other. The one
		in the editor has a <Code src="struct" />, <Code src="Person" />, and a <Code src="protocol" />,
		<Code src="Greeter" />, with one function that takes a person and returns a string.
	</p>
	<p>
		Press <b>Compile</b> to turn it into code. Switch between Rust and TypeScript to see the same
		schema in each.
	</p>

	<h3>Try it</h3>
	<ul>
		<li>Add a field <Code src="age: u8" /> to <Code src="Person" />, and compile again.</li>
		<li>
			Misspell <Code src="string" />. The editor underlines the mistake straight away, and Compile
			lists it.
		</li>
		<li>Hover over a name to see what it is, or start typing a type to get suggestions.</li>
	</ul>

	<SchemaEditor slot="workspace" file="schema.ids" source={schema} />
</TutorialPage>
