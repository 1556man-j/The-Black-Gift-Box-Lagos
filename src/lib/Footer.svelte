<script>
  import Logo from './Logo.svelte';
  import { enquire } from './ui.svelte.js';
  const shade = (n) => `background-image:linear-gradient(#24231f99,#24231f99),url(/images/${n}.jpg)`;
</script>

<footer class="bg-ink text-cream">
  <div class="photo wrap text-center" style={shade('coast2')}>
    <h2 class="mb-10 text-[35px] md:text-[70px]">Some things are better left <em>in capable hands.</em></h2>
    <button class="button-light" onclick={() => enquire()}>Private Enquiries</button>
  </div>
  <div class="flex flex-col gap-5 border-t border-cream/30 px-6 py-10 text-sm md:flex-row md:justify-between md:px-[7%]">
  <div class="flex flex-row gap-2 items-center">
     <Logo class="h-12 self-start" />
    <p class="font-serif tracking-[0.3em] uppercase">The Black Gift Box<br /><span class="font-sans text-sm tracking-normal normal-case">Headquartered in Lagos, Nigeria.</span></p>
  </div>
   
    <p class="flex gap-5"><a href="/privacy">Privacy Notice</a><a href="/terms">Terms</a><a href="/cookies">Cookies</a></p>
    <p class="font-serif text-2xl italic">Discretion in every detail.</p>
  </div>
</footer>
