<script>
  import Rows from './Rows.svelte';
  import { steps, standards } from './content.js';
  import { enquire } from './ui.svelte.js';
  const shade = (n) => `background-image:linear-gradient(#24231f99,#24231f99),url(/images/${n}.jpg)`;
</script>

  <section id="approach" class="bg-ink text-cream">
    <div class="photo wrap text-center" style={shade('lagos')}>
      <p class="label">Our approach</p>
      <h2 class="h-section mt-7">Our effects are felt, <em>not necessarily seen.</em></h2>
      <p class="mx-auto mt-7 max-w-xl leading-7">The best service rarely announces itself. It is the journey that runs smoothly, the home that is ready and the occasion that unfolds as it should. We work quietly, so that you can be fully present.</p>
    </div>
    <div class="grid items-start gap-16 px-6 py-16 md:grid-cols-2 md:px-[7%]">
      <div>
        <p class="label text-line">How it works</p>
        <h3 class="my-6 text-[42px]">Considered from the <em>first conversation</em></h3>
        <Rows items={steps} />
      </div>
      <div>
        <p class="label text-line">Our standards</p>
        <h3 class="my-6 text-[42px]">What you control</h3>
        <Rows items={standards} />
        <button class="link mt-10" onclick={() => enquire()}>Request a Private Consultation</button>
      </div>
    </div>
  </section>
