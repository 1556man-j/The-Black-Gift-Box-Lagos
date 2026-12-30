<script>
  import { tick } from 'svelte';
  import Logo from './Logo.svelte';
  import Modal from './Modal.svelte';
  import SuccessPopup from './SuccessPopup.svelte';
  let sent = $state(null);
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
      if (!res.ok) throw new Error('not accepted');
      sent = await res.json();
      form.reset();
      ui.form = false;
      status = 'idle';
      id = '';
    } catch { status = 'failed'; }
  }
  function close() {
    ui.form = false;
  }
</script>

<Modal open={ui.form} onclose={close} label="Private enquiry">
  <Logo class="mb-6 h-10" />
  <p class="label text-muted">Private enquiries</p>
  <h2 class="mt-5 text-[46px]">Tell us how we <em>may assist</em></h2>
    <p class="mt-4 text-[15px] text-muted">Share a few details and a member of our team will be in touch.</p>
    <form class="mt-8 grid gap-5 text-[13px] text-muted md:grid-cols-2" novalidate onsubmit={send}>
      <input class="hidden" name="tbgb_hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
      <label>Enquiry type<select class={field} name="type" bind:value={ui.type}><option>One-off request</option><option>Ongoing support</option><option>Corporate support</option></select></label>
      <label>Name<input class={field} name="name" autocomplete="name" required /></label>
      {#if ui.type === 'Corporate support'}<label>Organisation<input class={field} name="organisation" autocomplete="organization" /></label>{/if}
      <label>Preferred contact method<select class={field} name="method" bind:value={method}><option>Email</option><option>Phone call</option><option>WhatsApp</option><option>Video call</option></select></label>
      {#if method === 'Email' || method === 'Video call'}
        <label class="md:col-span-2">{method === 'Email' ? 'Email address' : 'Email for video invitation'}<input class={field} name="email" type="email" autocomplete="email" required /></label>
        {#if method === 'Video call'}<p class="text-xs leading-6 tracking-[0.18em] uppercase md:col-span-2">We’ll email you to agree on a time and video platform before sending a meeting link.</p>{/if}
      {:else}
        <label class="md:col-span-2">{method === 'WhatsApp' ? 'WhatsApp number with country code' : 'Phone number with country code'}<input class={field} name="phone" type="tel" autocomplete="tel" placeholder="+234…" pattern={'\\+[0-9 ()\\-]{7,20}'} required /></label>
      {/if}
      <label>Where is help needed? (optional)<input class={field} name="location" /></label>
      <label>Service (optional)<select class={field} name="service" bind:value={ui.service}><option>Not sure</option>{#each services as [s]}<option>{s}</option>{/each}</select></label>
      <label>Preferred date (optional)<input class={field} name="date" type="date" min={new Date().toLocaleDateString('en-CA')} /></label>
      <label class="md:col-span-2">Brief request<textarea class={field} name="message" rows="3" required></textarea></label>
      <p class="text-xs md:col-span-2">Please leave out passport numbers, medical records and other sensitive information.</p>
      <label class="flex gap-3 md:col-span-2"><input type="checkbox" name="consent" required /><span>I have read the <a class="underline" href="/privacy" target="_blank">Privacy Notice</a> and agree to be contacted about my enquiry.</span></label>
      <button class="cursor-pointer bg-ink px-6 py-4 text-cream disabled:opacity-60" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : status === 'failed' ? 'Try again' : 'Submit Enquiry'}</button>
      <p class="md:col-span-2" role="status">{status === 'invalid' ? 'Please check the highlighted fields and try again.' : status === 'failed' ? 'We could not confirm receipt. Please try again.' : status === 'sending' ? 'Sending your enquiry.' : ''}</p>
    </form>
</Modal>

<SuccessPopup {sent} onclose={() => (sent = null)} />
