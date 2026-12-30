<script>
  import Logo from './Logo.svelte';
  import Modal from './Modal.svelte';
  import { ui, enquire } from './ui.svelte.js';
</script>

<Modal open={!!ui.login} onclose={() => (ui.login = '')} label="{ui.login} login">
  <Logo class="mt-4 h-10" />
  <p class="label mt-6">{ui.login} login</p>
  <h2 class="mt-10 text-5xl">Private {ui.login.toLowerCase()} access <em>is coming</em></h2>
  <p class="my-8 text-muted">A secure space for our clients is planned for a later phase. For assistance today, please make a private enquiry.</p>
  <button class="link" onclick={() => enquire(ui.login === 'Corporate' ? 'Corporate support' : 'One-off request')}>Make a Private Enquiry</button>
</Modal>
