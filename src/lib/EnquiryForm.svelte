<script>
  let { dialog = $bindable(), type } = $props();
  let method = $state('Email');
  let status = $state('');
  const field = 'mt-1 w-full border-b border-line bg-transparent py-2 text-base text-ink';
  function send(e) {
    e.preventDefault();
    status = 'Your request was not sent. Online enquiries are not connected yet.';
  }
</script>
<dialog bind:this={dialog} aria-labelledby="enquiry-title" class="m-0 ml-auto h-dvh max-h-none w-full max-w-[675px] overflow-y-auto bg-cream p-6 text-ink backdrop:bg-black/60 md:p-14">
  <button class="absolute top-4 right-5 cursor-pointer text-3xl" aria-label="Close" onclick={() => dialog.close()}>×</button>
  <p class="label text-muted">Private enquiries</p>
  <h2 id="enquiry-title" class="mt-5 text-[46px]">Tell us how we <em>may assist</em></h2>
  <p class="mt-4 text-[15px] text-muted">Share a few details and a member of our team will be in touch.</p>
  <form class="mt-8 space-y-5 text-[13px] text-muted" onsubmit={send}>
    <label class="block">Enquiry type
      <select class={field} name="type" bind:value={type}>
        {#each ['One-off request', 'Ongoing support', 'Corporate support'] as o}<option>{o}</option>{/each}
      </select></label>
    <label class="block">Name<input class={field} name="name" autocomplete="name" required /></label>
    <label class="block">Preferred contact method
      <select class={field} name="method" bind:value={method}><option>Email</option><option>Phone</option></select></label>
    <label class="block">{method === 'Email' ? 'Email address' : 'Phone number'}
      <input class={field} name="contact" type={method === 'Email' ? 'email' : 'tel'} required /></label>
    <label class="block">Where is help needed? (optional)<input class={field} name="location" /></label>
    <label class="block">Service (optional)<input class={field} name="service" placeholder="Not sure" /></label>
    <label class="block">Preferred date (optional)<input class={field} name="date" type="date" /></label>
    <label class="block">Brief request<textarea class={field} name="message" rows="3" required></textarea></label>
    <p class="text-xs">Please leave out passport numbers, medical records and other sensitive information.</p>
    <button class="cursor-pointer bg-ink px-6 py-4 text-cream">Send enquiry</button>
    <p role="status">{status}</p>
  </form>
</dialog>
