<script>
  import { tick } from 'svelte';
  import Modal from './Modal.svelte';
  import { ui } from './ui.svelte.js';
  import { services } from './content.js';
  let method = $state('Email'), status = $state('idle'), id = '';
  const field = 'mt-1 w-full border-b border-line bg-transparent py-2 text-base text-ink user-invalid:border-red-700';
  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      status = 'invalid';
      await tick();
      form.querySelector(':invalid')?.focus();
      return;
    }
    const body = Object.fromEntries(new FormData(form));
    id ||= crypto.randomUUID();
    status = 'sending';
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...body, id }), signal: AbortSignal.timeout(15000) });
      status = res.ok ? 'sent' : 'failed';
    } catch { status = 'failed'; }
  }
  function close() {
    ui.form = false;
    if (status === 'sent') { status = 'idle'; id = ''; }
  }
</script>

<Modal open={ui.form} onclose={close} label="Private enquiry">
  <p class="label text-muted">Private enquiries</p>
  <h2 class="mt-5 text-[46px]">Tell us how we <em>may assist</em></h2>
  {#if status === 'sent'}
    <p class="my-8 text-muted" role="status">Thank you. We’ve received your enquiry. A member of our team will contact you through your chosen channel to discuss the details. No booking has been made.</p>
    <button class="link" onclick={() => (ui.form = false)}>Close</button>
  {:else}
    <p class="mt-4 text-[15px] text-muted">Share a few details and a member of our team will be in touch.</p>
    <form class="mt-8 grid gap-5 text-[13px] text-muted md:grid-cols-2" novalidate onsubmit={send}>
      <label>Enquiry type<select class={field} name="type" bind:value={ui.type}><option>One-off request</option><option>Ongoing support</option><option>Corporate support</option></select></label>
      <label>Name<input class={field} name="name" autocomplete="name" required /></label>
      {#if ui.type === 'Corporate support'}<label>Organisation<input class={field} name="organisation" autocomplete="organization" /></label>{/if}
      <label>Preferred contact method<select class={field} name="method" bind:value={method}><option>Email</option><option>Phone</option></select></label>
      <label>{method === 'Email' ? 'Email address' : 'Phone number'}<input class={field} name="contact" type={method === 'Email' ? 'email' : 'tel'} placeholder={method === 'Email' ? '' : '+234…'} required /></label>
      <label>Where is help needed? (optional)<input class={field} name="location" /></label>
      <label>Service (optional)<select class={field} name="service" bind:value={ui.service}><option>Not sure</option>{#each services as [s]}<option>{s}</option>{/each}</select></label>
      <label>Preferred date (optional)<input class={field} name="date" type="date" /></label>
      <label class="md:col-span-2">Brief request<textarea class={field} name="message" rows="3" required></textarea></label>
      <p class="text-xs md:col-span-2">Please leave out passport numbers, medical records and other sensitive information.</p>
      <label class="flex gap-3 md:col-span-2"><input type="checkbox" name="consent" required /><span>I have read the <a class="underline" href="/privacy" target="_blank">Privacy Notice</a> and agree to be contacted about my enquiry.</span></label>
      <button class="cursor-pointer bg-ink px-6 py-4 text-cream disabled:opacity-60" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : status === 'failed' ? 'Try again' : 'Submit Enquiry'}</button>
      <p class="md:col-span-2" role="status">{status === 'invalid' ? 'Please check the highlighted fields and try again.' : status === 'failed' ? 'We could not confirm receipt. Please try again.' : status === 'sending' ? 'Sending your enquiry.' : ''}</p>
    </form>
  {/if}
</Modal>
