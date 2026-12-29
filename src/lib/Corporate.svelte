<script>
  import Rows from './Rows.svelte';
  import { corporate } from './content.js';
  import { enquire } from './ui.svelte.js';
  const img = (n) => `background-image:url(/images/${n}.jpg)`;
</script>

  <section id="corporate" class="grid bg-sand md:grid-cols-2">
    <div class="photo min-h-72" style={img('garden')}></div>
    <div class="wrap">
      <p class="label text-muted">Corporate, board visit illustration</p>
      <h2 class="h-section mt-5">Hospitality that <em>reflects well on you.</em></h2>
      <p class="my-7 leading-7 text-muted">An executive assistant sends one brief for arrivals, meeting transfers and a private dinner. The nominated director approves the itinerary. The assistant receives updates as each arrangement is confirmed.</p>
      <Rows items={corporate} />
      <button class="link mt-7" onclick={() => enquire('Corporate support')}>Request a Corporate Consultation</button>
    </div>
  </section>
