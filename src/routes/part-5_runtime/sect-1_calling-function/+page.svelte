<script lang="ts">
	import TutorialPage from '$lib/ui/tutorial_page.svelte';
	import Simulation from '$lib/sim/Simulation.svelte';
	import SchemaEditor from '$lib/editor/SchemaEditor.svelte';

	import protocol from "./protocol.ids?raw";
	import chat from "$lib/sim/lessons/chat.ids?raw"
</script>

<TutorialPage title="Calling functions">
	<p>
		Below is a Chat client and server, both generated from the same schema and wired together. Send
		a call from the client and watch it serialise, cross the connection, get dispatched, and come
		back.
	</p>
	<p>
		Click the server to change what it does with <code>send</code>: reply, echo the request straight
		back, or drop it and let the client time out.
	</p>

	<SchemaEditor slot="workspace" file="chat.ids" source={chat} />

	<Simulation />

	<p>
		This is the real runtime: the same framing, envelope and dispatch the generated code uses, run
		in your browser as WebAssembly.
	</p>
</TutorialPage>
