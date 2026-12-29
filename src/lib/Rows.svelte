<script>
  let { items, numbered = false } = $props();
</script>
<div class="border-b border-line/60">
  {#each items as item, i}
    <details class="group border-t border-line/60">
      <summary class="flex cursor-pointer list-none items-center gap-4 py-3 font-serif text-xl md:text-2xl">
        {#if numbered}<span class="font-sans text-[10px]">0{i + 1}</span>{/if}
        <span class="flex-1">{item}</span>
        <span aria-hidden="true" class="group-open:rotate-45">+</span>
      </summary>
      <p class="pb-4 text-sm opacity-70">Details to come.</p>
    </details>
  {/each}
</div>
