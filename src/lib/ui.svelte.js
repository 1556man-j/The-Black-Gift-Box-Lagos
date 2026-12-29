export const ui = $state({ menu: false, form: false, login: '', type: 'One-off request', service: 'Not sure' });
export function enquire(type = 'One-off request', service = 'Not sure') {
  Object.assign(ui, { type, service, menu: false, login: '', form: true });
}
