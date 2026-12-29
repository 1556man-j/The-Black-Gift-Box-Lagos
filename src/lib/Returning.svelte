<script>
  import { enquire } from './ui.svelte.js';
  const img = (n) => `background-image:url(/images/${n}.jpg)`;
</script>

  <section class="grid bg-sand md:grid-cols-2">
    <div class="wrap">
      <p class="label text-muted">An illustration, private</p>
      <h2 class="h-section mt-5">Returning to Lagos.</h2>
      <p class="my-7 leading-7 text-muted">Before your family lands, one concierge checks the house, arranges an airport collection and reserves a table for dinner. If the flight changes, your concierge checks with the driver and confirms the new arrangements with you.</p>
      <button class="link" onclick={() => enquire()}>Make a private enquiry</button>
    </div>
    <div class="photo min-h-72 max-md:order-first" style={img('villa')}></div>
  </section>
