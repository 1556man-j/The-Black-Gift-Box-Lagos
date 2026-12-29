<script>
  import { ui, enquire } from "./ui.svelte.js";
  let video;
  $effect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) video.pause();
  });
</script>

<header
  id="top"
  class="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center text-cream"
>
  <video
    bind:this={video}
    class="absolute inset-0 -z-20 size-full object-cover"
    src="/images/dusk.mp4"
    poster="/images/dusk-poster.jpg"
    autoplay
    muted
    loop
    playsinline
    aria-hidden="true"
  ></video>
  <div class="absolute inset-0 -z-10 bg-ink/60"></div>
  <div
    class="absolute inset-x-6 top-0 flex h-[74px] items-center justify-between border-b border-cream/30 md:inset-x-[5%]"
  >
    <button
      class="order-2 flex h-11 cursor-pointer items-center justify-end gap-3 text-sm md:order-1"
      aria-label="Open menu"
      onclick={() => (ui.menu = true)}
    >
      <span class="flex w-[29px] flex-col gap-[7px]" aria-hidden="true">
        <span class="h-px bg-cream"></span>
        <span class="h-px bg-cream"></span>
      </span>
      <span class="max-md:hidden">Menu</span>
    </button>
    <p class="order-1 font-serif text-sm tracking-[0.3em] uppercase md:order-2">
      The Black Gift Box
    </p>
    <button
      class="order-3 cursor-pointer text-[13px] max-md:hidden"
      onclick={() => (ui.login = "Client")}
    >
      Client Login
    </button>
  </div>
  <p class="label">Private concierge & lifestyle management</p>
  <h1 class="mt-8 text-[52px] md:text-[101px]">
    Life, without the <em>complications.</em>
  </h1>
  <p class="mt-8">The details are ours. The freedom is yours.</p>
  <div class="mt-8 flex flex-col items-center gap-5 md:flex-row">
    <button class="button-light" onclick={() => enquire()}>
      Make a Private Enquiry
    </button>
    <button class="link" onclick={() => enquire("Corporate support")}>
      Corporate Enquiries
    </button>
  </div>
</header>
