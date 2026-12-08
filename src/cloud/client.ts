import type { SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
function validConfig() {
  if (!url || !key) return false;
  try {
    const parsed = new URL(url);
    if (!(parsed.protocol === 'https:' || (parsed.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(parsed.hostname)))) return false;
    if (key.startsWith('sb_secret_')) return false;
    if (key.split('.').length === 3) { const claims = JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); if (claims.role !== 'anon') return false; }
    return true;
  } catch { return false; }
}
export const cloudConfigured = validConfig();
export const cloudConfigError = (url || key) && !cloudConfigured ? 'La configuration de synchronisation est invalide.' : '';

// Lot ship 09: the Supabase library (about 217 KB) is loaded only when an account is used:
// a session or account hint on this device, a return from Google, or a tap on « Connexion ».
let client: SupabaseClient | null = null;
let pending: Promise<SupabaseClient> | null = null;
/** The client if it is already loaded; it always is while a session exists. */
export function loadedClient(): SupabaseClient | null { return client; }
export function loadClient(): Promise<SupabaseClient> {
  if (!cloudConfigured) return Promise.reject(new Error('La synchronisation n’est pas configurée.'));
  if (client) return Promise.resolve(client);
  pending ??= import('@supabase/supabase-js')
    .then(({ createClient }) => (client = createClient(url!, key!, { auth: { flowType: 'pkce', autoRefreshToken: true, persistSession: true, detectSessionInUrl: true } })))
    .catch(failure => { pending = null; throw failure; });
  return pending;
}
/** True when this device already used an account or Google is returning to the app. */
export function cloudWanted(storage: Pick<Storage, 'length' | 'key'>, href: string, hasHint: boolean): boolean {
  if (!cloudConfigured) return false;
  if (hasHint) return true;
  try {
    const address = new URL(href);
    if (address.searchParams.has('code') || address.searchParams.has('error_description') || /(^|[#&])(access_token|error_description)=/.test(address.hash)) return true;
  } catch { /* An unreadable address cannot be an OAuth return. */ }
  try { for (let i = 0; i < storage.length; i++) if (/^sb-.+-auth-token$/.test(storage.key(i) || '')) return true; } catch { return true; }
  return false;
}
