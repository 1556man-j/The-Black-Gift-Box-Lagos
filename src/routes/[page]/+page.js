import { error } from '@sveltejs/kit';
const titles = { privacy: 'Privacy Notice', terms: 'Terms', cookies: 'Cookies' };
export function load({ params }) {
  if (!titles[params.page]) error(404);
  return { title: titles[params.page] };
}
