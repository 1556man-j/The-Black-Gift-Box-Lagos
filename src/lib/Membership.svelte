<script>
  import Rows from './Rows.svelte';
  import { members } from './content.js';
  import { enquire } from './ui.svelte.js';
  const plans = [
    ['One-off request', 'I need help with a particular arrangement.', 'Make a One-off Request'],
    ['Ongoing support', 'I want someone to coordinate recurring needs.', 'Begin a Private Conversation'],
    ['Corporate support', 'I’m arranging this for an organisation.', 'Corporate enquiries']
  ];
</script>

  <section id="membership" class="wrap">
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
    <Rows items={members} />
  </section>
