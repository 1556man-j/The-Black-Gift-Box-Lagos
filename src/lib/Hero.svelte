<script>
  import Logo from './Logo.svelte';
  import { ui, enquire } from './ui.svelte.js';
  let video;
  let scrollY = $state(0);
  let scrolled = $derived(scrollY > 60);
  $effect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) video.pause(); });
</script>

<svelte:window bind:scrollY />

<!-- Navbar: kept outside the header so it can stay on top of every section -->
<div class="fixed inset-x-0 top-0 z-40 mx-auto max-w-[1440px] text-cream transition-all duration-500 ease-out motion-reduce:transition-none {scrolled ? 'px-3 pt-3 md:px-6' : 'px-6 md:px-[min(5%,72px)]'}">
  <nav class="flex items-center justify-between border transition-all duration-500 ease-out motion-reduce:transition-none {scrolled
    ? 'h-14 rounded-full border-cream/15 bg-ink/70 px-5 shadow-lg shadow-black/20 backdrop-blur-xl md:px-8'
    : 'h-[74px] border-transparent border-b-cream/30 bg-transparent px-0'}">
    <button class="order-2 flex h-11 cursor-pointer items-center gap-3 text-sm md:order-1" aria-label="Open menu" onclick={() => (ui.menu = true)}>
      <span class="flex w-7.25 flex-col gap-1.75" aria-hidden="true"><span class="h-px bg-cream"></span><span class="h-px bg-cream"></span></span>
      <span class="max-md:hidden">Menu</span>
    </button>
    <a href="#top" class="order-1 flex items-center gap-3 font-serif text-sm tracking-[0.2em] uppercase md:order-2">
      <Logo class="transition-all duration-500 {scrolled ? 'h-6' : 'h-7'}" />The Black Gift Box
    </a>
    <button class="order-3 cursor-pointer text-[13px] max-md:hidden" onclick={() => (ui.login = 'Client')}>Client Login</button>
  </nav>
</div>

<header id="top" class="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center text-cream">
  <video bind:this={video} class="absolute inset-0 -z-20 size-full object-cover" src="/images/dusk.mp4" poster="/images/dusk-poster.jpg" autoplay muted loop playsinline aria-hidden="true"></video>
  <div class="absolute inset-0 -z-10 bg-ink/60"></div>
  <p class="label">Private concierge & lifestyle management</p>
  <h1 class="mt-8 text-[52px] md:text-[101px]">Life, without the <em>complications.</em></h1>
  <p class="mt-8">The details are ours. The freedom is yours.</p>
  <div class="mt-8 flex flex-col items-center gap-5 md:flex-row">
    <button class="button-light" onclick={() => enquire()}>Make a Private Enquiry</button>
    <button class="link" onclick={() => enquire('Corporate support')}>Corporate Enquiries</button>
  </div>
</header>