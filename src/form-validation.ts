/** Field-level validation shared by editor forms. Forms use `noValidate` so errors
 * appear in the interface language next to the actions, never as browser bubbles. */
import { validTimezone } from './time.ts';

export type FieldIssue = { name: string; label: string; message: string };
type Translate = (key: string, values?: Record<string, string | number>) => string;
type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const controls = (form: HTMLFormElement) => Array.from(form.elements).filter((el): el is Control =>
  (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) && !el.matches(':disabled') && el.type !== 'hidden');

export function fieldLabel(el: Control): string {
  const label = el.labels?.[0];
  const own = label ? Array.from(label.childNodes).filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent || '').join(' ').trim() : '';
  return own || el.getAttribute('aria-label') || label?.innerText.split('\n')[0].trim() || el.name;
}

/** Message for one control, or '' when valid. Whitespace-only required text is empty. */
export function controlMessage(el: Control, t: Translate): string {
  const value = el.value;
  if (el.required && (el.validity.valueMissing || (el instanceof HTMLSelectElement ? !value : !value.trim()))) return t('Ce champ est obligatoire.');
  if (el.validity.badInput || el.validity.typeMismatch || el.validity.patternMismatch) return t('Cette valeur n’est pas valide.');
  if (el.validity.rangeUnderflow) return t('Saisis une valeur d’au moins {min}.', { min: (el as HTMLInputElement).min });
  if (el.validity.rangeOverflow) return t('Saisis une valeur d’au plus {max}.', { max: (el as HTMLInputElement).max });
  if (el.validity.stepMismatch) return t('Saisis un nombre entier.');
  if (el.validity.tooLong) return t('Texte trop long : {max} caractères maximum.', { max: (el as HTMLInputElement).maxLength });
  if (el.dataset.validate === 'timezone' && value.trim() && !validTimezone(value.trim())) return t('Fuseau inconnu. Exemple : Europe/Paris ou Asia/Tokyo.');
  return '';
}

/** Validates every enabled control, marks invalid ones and focuses the first. */
export function checkForm(form: HTMLFormElement, t: Translate, extra: { name: string; message: string }[] = []): FieldIssue[] {
  const issues: FieldIssue[] = [];
  const all = controls(form);
  for (const el of all) {
    const message = controlMessage(el, t) || extra.find(item => item.name === el.name)?.message || '';
    if (message) { el.setAttribute('aria-invalid', 'true'); issues.push({ name: el.name, label: fieldLabel(el), message }); }
    else el.removeAttribute('aria-invalid');
  }
  for (const item of extra) if (!all.some(el => el.name === item.name)) issues.push({ ...item, label: '' });
  // Open every collapsed section holding an invalid field, so none stays hidden.
  for (const el of all) if (el.getAttribute('aria-invalid') === 'true') for (let parent = el.parentElement; parent && parent !== form; parent = parent.parentElement) if (parent instanceof HTMLDetailsElement) parent.open = true;
  const first = all.find(el => el.getAttribute('aria-invalid') === 'true');
  if (first) { first.focus({ preventScroll: true }); first.scrollIntoView({ block: 'center' }); }
  return issues;
}

/** Clears the invalid mark of an edited control once its value is acceptable. */
export function clearFieldIssue(target: EventTarget | null, t: Translate) {
  if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) return;
  if (target.getAttribute('aria-invalid') === 'true' && !controlMessage(target, t)) target.removeAttribute('aria-invalid');
}

/** The device's own time zone, a sensible default that the traveller can change. */
export function deviceTimezone(): string {
  try { const zone = Intl.DateTimeFormat().resolvedOptions().timeZone; if (zone && validTimezone(zone)) return zone; } catch { /* Fall back below. */ }
  return 'UTC';
}

/** The time zone of a country that has only one (Japan → Asia/Tokyo), read from the browser's
 * own data. Empty for a country with several zones, or when the browser cannot say. */
export function countryTimezone(code: string): string {
  try {
    const locale = new Intl.Locale(`und-${code}`) as Intl.Locale & { getTimeZones?: () => string[]; timeZones?: string[] };
    const zones = locale.getTimeZones?.() ?? locale.timeZones ?? [];
    return zones.length === 1 && validTimezone(zones[0]) ? zones[0] : '';
  } catch { return ''; }
}

/** Time zones offered as suggestions; any valid IANA name is accepted. */
export const timezoneChoices = (() => { try { const zones = Intl.supportedValuesOf('timeZone'); return zones.includes('UTC') ? zones : ['UTC', ...zones]; } catch { return ['UTC', 'Europe/Paris', 'Asia/Tokyo']; } })();
