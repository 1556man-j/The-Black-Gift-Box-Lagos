<script>
  import '../app.css';
  let { children } = $props();
</script>
{@render children()}

<style>
  :global(body:has(dialog[open])) { overflow: hidden; }
  :global(:focus-visible) { outline: 2px solid #a99e8c; outline-offset: 3px; }
</style>
