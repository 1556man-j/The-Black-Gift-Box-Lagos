<script>
  import Logo from './Logo.svelte';
  import Modal from './Modal.svelte';
  import { ui, enquire } from './ui.svelte.js';
  const nav = [['top', 'Home'], ['services', 'Our Services'], ['approach', 'Our Approach'], ['membership', 'Membership'], ['corporate', 'Corporate'], ['about', 'About Us']];
  const login = (who) => Object.assign(ui, { menu: false, login: who });
</script>

<Modal open={ui.menu} onclose={() => (ui.menu = false)} label="Menu" side="left">
<div class="flex flex-row gap-2 items-center justify-left text-center">
  <Logo class="h-5" />
  <p class="label">The Black Gift Box</p>
</div>
  
  <nav class="my-8">
    {#each nav as [id, name]}<a class="block py-2 font-serif text-3xl" href="#{id}" onclick={() => (ui.menu = false)}>{name}</a>{/each}
  </nav>
  <button class="link" onclick={() => enquire()}>Private Enquiries</button>
  <div class="mt-10 flex justify-between border-t border-cream/30 pt-6 text-sm">
    <button class="cursor-pointer" onclick={() => login('Corporate')}>Corporate Login</button>
    <button class="cursor-pointer" onclick={() => login('Client')}>Client Login</button>
  </div>
</Modal>
