<script>
  import Logo from './Logo.svelte';
  let { sent, onclose } = $props();
  let dialog;
  $effect(() => { if (sent && !dialog.open) dialog.showModal(); else if (!sent && dialog.open) dialog.close(); });
</script>

<dialog bind:this={dialog} {onclose} aria-labelledby="success-title" class="m-auto w-[min(440px,calc(100%-32px))] rounded-xl bg-white p-9 text-center text-ink shadow-2xl backdrop:bg-ink/50">
  <Logo class="mx-auto mb-5 h-10" />
  <svg class="mx-auto size-16 rounded-full bg-[#f0ebe2] p-3" viewBox="0 0 24 24" fill="none" stroke="#75634d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8 12 2.7 2.7L16 9" /></svg>
  <h2 id="success-title" class="my-5 text-[32px]">Thank you for your request.</h2>
  <p class="leading-7 text-muted">Your requirements have been successfully submitted. Our concierge team will review your request and be in touch shortly.</p>
  {#if sent?.confirmation}<p class="my-5 text-sm text-muted">A confirmation email has been sent to your email address.</p>{/if}
  <a class="mt-5 block rounded bg-ink p-4 text-white" href="/#top" onclick={() => dialog.close()}>Return to Homepage</a>
</dialog>
