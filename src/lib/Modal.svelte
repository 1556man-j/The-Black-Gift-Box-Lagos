<script>
  let { open, onclose, label, side = 'right', children } = $props();
  let dialog;
  $effect(() => { if (open && !dialog.open) dialog.showModal(); else if (!open && dialog.open) dialog.close(); });
</script>

<dialog bind:this={dialog} {onclose} aria-label={label} class="m-0 h-dvh max-h-none w-full overflow-y-auto p-6 backdrop:bg-black/60 md:p-14 {side === 'left' ? 'max-w-120 bg-ink text-cream' : 'ml-auto max-w-[675px] bg-cream text-ink'}">
  <button class="absolute top-4 right-5 cursor-pointer text-4xl p-2 fixed" aria-label="Close" onclick={() => dialog.close()}>×</button>
  {@render children()}
</dialog>
