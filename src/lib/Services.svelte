<script>
  import Rows from './Rows.svelte';
  import { services } from './content.js';
  const img = (n) => `background-image:url(/images/${n}.jpg)`;
</script>

  <section id="services" class="grid gap-12 pb-20 md:grid-cols-2 md:px-[7%] md:pb-28">
    <div class="photo min-h-64 max-md:mx-6" style={img('coast')}></div>
    <div class="max-md:px-6">
      <p class="label text-muted">Our services</p>
      <h2 class="mt-5 text-[38px] md:text-[52px]">Eight areas of support, <em>one point of contact.</em></h2>
      <p class="my-8 leading-7 text-muted">Some arrangements are managed by our team. Others are coordinated through vetted third-party providers. We will always tell you which.</p>
      <Rows items={services} numbered enquiry />
    </div>
  </section>
