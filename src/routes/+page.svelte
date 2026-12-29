<script>
  import Rows from '$lib/Rows.svelte';
  import EnquiryForm from '$lib/EnquiryForm.svelte';
  let dialog, menu = $state(false), type = $state('One-off request');
  function enquire(t = 'One-off request') { type = t; dialog.showModal(); }
  const services = ['Travel & Global Mobility', 'Lifestyle & Personal Management', 'Residence & Estate Management', 'Health & Wellbeing', 'Mobility & Transportation', 'Experiences & Entertainment', 'Executive & Family Office Support', 'Bespoke & Special Requests'];
  const plans = [
    ['One-off request', 'I need help with a particular arrangement.', 'Make a One-off Request'],
    ['Ongoing support', 'I want someone to coordinate recurring needs.', 'Begin a Private Conversation'],
    ['Corporate support', 'I’m arranging this for an organisation.', 'Corporate enquiries']
  ];
  const nav = [['services', 'Services'], ['approach', 'Our approach'], ['membership', 'Membership'], ['corporate', 'Corporate'], ['about', 'About us']];
  const shade = (name) => `background-image:linear-gradient(#24231f99,#24231f99),url(/images/${name}.jpg)`;
  const img = (name) => `background-image:url(/images/${name}.jpg)`;
  const wrap = 'px-6 py-20 md:px-[7%] md:py-28';
</script>

<svelte:head><title>The Black Gift Box | Private concierge, Lagos</title></svelte:head>

<header class="photo relative flex min-h-svh flex-col items-center justify-center px-6 text-center text-cream" style={shade('dusk')}>
  <div class="absolute inset-x-6 top-0 flex items-center justify-between border-b border-cream/30 py-7 md:inset-x-[5%]">
    <button class="cursor-pointer text-sm" aria-expanded={menu} onclick={() => (menu = !menu)}>☰ <span class="max-md:sr-only">Menu</span></button>
    <p class="font-serif text-sm tracking-[0.3em] uppercase">The Black Gift Box</p>
    <a href="#top" class="text-[13px] max-md:hidden">Client Login</a><span class="md:hidden"></span>
  </div>
  {#if menu}
    <nav class="absolute inset-x-0 top-20 z-10 bg-ink py-6">
      {#each nav as [id, name]}<a class="block py-2 font-serif text-2xl" href="#{id}" onclick={() => (menu = false)}>{name}</a>{/each}
    </nav>
  {/if}
  <p class="label">Private concierge & lifestyle management</p>
  <h1 class="mt-8 text-[52px] md:text-[101px]">Life, without the <em>complications.</em></h1>
  <p class="mt-8">The details are ours. The freedom is yours.</p>
  <div class="mt-8 flex flex-col items-center gap-5 md:flex-row">
    <button class="button-light" onclick={() => enquire()}>Make a Private Enquiry</button>
    <button class="link" onclick={() => enquire('Corporate support')}>Corporate Enquiries</button>
  </div>
</header>

<main class="max-w-[1280px] mx-auto">
  <section class="{wrap} text-center">
    <p class="label text-muted">The Black Gift Box, Lagos</p>
    <h2 class="mt-7 text-[52px] md:text-[74px]">A private partner <em>for a full life.</em></h2>
    <p class="mx-auto my-8 max-w-xl leading-7 text-muted">The Black Gift Box is a private concierge and lifestyle management company for individuals, families, executives and organisations. We attend to the details, coordinate complex arrangements and connect you with carefully selected services, people and experiences.</p>
    <a class="link" href="#services">Discover our services</a>
  </section>

  <section id="services" class="grid gap-12 pb-20 md:grid-cols-2 md:px-[7%] md:pb-28">
    <div class="photo min-h-64 max-md:mx-6" style={img('coast')}></div>
    <div class="max-md:px-6">
      <p class="label text-muted">Our services</p>
      <h2 class="mt-5 text-[38px] md:text-[52px]">Eight areas of support, <em>one point of contact.</em></h2>
      <p class="my-8 leading-7 text-muted">Some arrangements are managed by our team. Others are coordinated through vetted third-party providers. We will always tell you which.</p>
      <Rows items={services} numbered />
    </div>
  </section>

  <section class="grid bg-sand md:grid-cols-2">
    <div class={wrap}>
      <p class="label text-muted">An illustration, private</p>
      <h2 class="h-section mt-5">Returning to Lagos.</h2>
      <p class="my-7 leading-7 text-muted">Before your family lands, one concierge checks the house, arranges an airport collection and reserves a table for dinner. If the flight changes, your concierge checks with the driver and confirms the new arrangements with you.</p>
      <button class="link" onclick={() => enquire()}>Make a private enquiry</button>
    </div>
    <div class="photo min-h-72 max-md:order-first" style={img('villa')}></div>
  </section>

  <section id="approach" class="bg-ink text-cream">
    <div class="photo {wrap} text-center" style={shade('lagos')}>
      <p class="label">Our approach</p>
      <h2 class="h-section mt-7">Our effects are felt, <em>not necessarily seen.</em></h2>
      <p class="mx-auto mt-7 max-w-xl leading-7">The best service rarely announces itself. It is the journey that runs smoothly, the home that is ready and the occasion that unfolds as it should. We work quietly, so that you can be fully present.</p>
    </div>
    <div class="grid items-start gap-16 px-6 py-16 md:grid-cols-2 md:px-[7%]">
      <div>
        <p class="label text-line">How it works</p>
        <h3 class="my-6 text-[42px]">Considered from the <em>first conversation</em></h3>
        <Rows items={['Listen and understand', 'Anticipate', 'Source and coordinate', 'Execute and oversee', 'Follow through and improve']} />
      </div>
      <div>
        <p class="label text-line">Our standards</p>
        <h3 class="my-6 text-[42px]">What you control</h3>
        <Rows items={['Your approval', 'Clear communication', 'Confidentiality']} />
        <button class="link mt-10" onclick={() => enquire()}>Request a Private Consultation</button>
      </div>
    </div>
  </section>

  <section id="membership" class={wrap}>
    <div class="text-center">
      <p class="label text-muted">Membership</p>
      <h2 class="h-section mt-7">Support that grows <em>to know you.</em></h2>
      <p class="mx-auto my-8 max-w-xl leading-7 text-muted">For those who value continuity, membership offers ongoing support shaped around the way you live. Membership is not required. We also welcome one-off requests.</p>
    </div>
    <div class="my-14 grid gap-10 md:grid-cols-3">
      {#each plans as [title, text, action], i}
        <div class="border-t border-line pt-6">
          <p class="text-[10px]">0{i + 1}</p>
          <h3 class="my-4 text-4xl">{title}</h3>
          <p class="mb-10 text-[15px] text-muted">{text}</p>
          <button class="link" onclick={() => enquire(title)}>{action}</button>
        </div>
      {/each}
    </div>
    <Rows items={['Individual', 'Family', 'Private Office']} />
  </section>

  <section id="corporate" class="grid bg-sand md:grid-cols-2">
    <div class="photo min-h-72" style={img('garden')}></div>
    <div class={wrap}>
      <p class="label text-muted">Corporate, board visit illustration</p>
      <h2 class="h-section mt-5">Hospitality that <em>reflects well on you.</em></h2>
      <p class="my-7 leading-7 text-muted">An executive assistant sends one brief for arrivals, meeting transfers and a private dinner. The nominated director approves the itinerary. The assistant receives updates as each arrangement is confirmed.</p>
      <Rows items={['Corporate services']} />
      <button class="link mt-7" onclick={() => enquire('Corporate support')}>Request a Corporate Consultation</button>
    </div>
  </section>

  <section id="about" class="grid bg-sand md:grid-cols-2">
    <div class={wrap}>
      <p class="label text-muted">About us</p>
      <h2 class="h-section mt-5">Nigerian foundations, <em>international outlook.</em></h2>
      <p class="my-7 leading-7 text-muted">The Black Gift Box is a Nigerian-founded private concierge and lifestyle management company headquartered in Lagos. We serve Nigerian and international clients who value time, privacy and excellent execution.</p>
      <Rows items={['Our mission, vision and values']} />
    </div>
    <div class="photo min-h-72 max-md:order-first" style={img('arrival')}></div>
  </section>
</main>

<footer class="bg-ink text-cream">
  <div class="photo {wrap} text-center" style={shade('coast2')}>
    <h2 class="mb-10 text-[35px] md:text-[70px]">Some things are better left <em>in capable hands.</em></h2>
    <button class="button-light" onclick={() => enquire()}>Private Enquiries</button>
  </div>
  <div class="flex flex-col gap-5 border-t border-cream/30 px-6 py-10 text-sm md:flex-row md:justify-between md:px-[7%]">
    <p class="font-serif tracking-[0.3em] uppercase">The Black Gift Box<br /><span class="font-sans text-sm tracking-normal normal-case">Headquartered in Lagos, Nigeria.</span></p>
    <p class="flex gap-5"><span>Privacy Notice</span><span>Terms</span><span>Cookies</span></p>
    <p class="font-serif text-2xl italic">Discretion in every detail.</p>
  </div>
</footer>

<EnquiryForm bind:dialog {type} />
