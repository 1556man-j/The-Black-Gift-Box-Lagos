<script>
  import { enquire } from './ui.svelte.js';
  let { items, numbered = false, enquiry = false } = $props();
</script>

<div class="border-b border-line/60">
  {#each items as [title, body], i}
    <details name="rows" class="group border-t border-line/60">
      <summary class="grid cursor-pointer list-none grid-cols-[1fr_24px] items-center gap-4 py-3 font-serif text-xl md:text-2xl">
        <span>{#if numbered}<span class="mr-4 font-sans text-[10px]">0{i + 1}</span>{/if}{title}</span>
        <span aria-hidden="true" class="text-center group-open:rotate-45">+</span>
      </summary>
      <div class="pb-4 text-sm leading-6 opacity-80">
        {#each [body].flat() as line}<p class="mb-1">{line}</p>{/each}
        {#if enquiry}<button class="link mt-3" onclick={() => enquire('One-off request', title)}>Enquire about this</button>{/if}
      </div>
    </details>
  {/each}
</div>
