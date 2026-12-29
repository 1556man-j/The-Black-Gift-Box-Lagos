<script>
  import Rows from './Rows.svelte';
  import { mission } from './content.js';
  const img = (n) => `background-image:url(/images/${n}.jpg)`;
</script>

  <section id="about" class="grid bg-sand md:grid-cols-2">
    <div class="wrap">
      <p class="label text-muted">About us</p>
      <h2 class="h-section mt-5">Nigerian foundations, <em>international outlook.</em></h2>
      <p class="my-7 leading-7 text-muted">The Black Gift Box is a Nigerian-founded private concierge and lifestyle management company headquartered in Lagos. We serve Nigerian and international clients who value time, privacy and excellent execution.</p>
      <Rows items={mission} />
    </div>
    <div class="photo min-h-72 max-md:order-first" style={img('arrival')}></div>
  </section>
