import { archive, blankTrip } from '../../src/journeys';
import type { City, Step } from '../../src/types';

/** Lot ship 04: the audit's "worst case" kept as a fixture. Every value is something a
 * real person can paste or type: a URL as a title, emojis, Arabic and Chinese, markup. */
export const unbroken = 'https://www.exemple-de-reservation.invalid/voyages/itineraire-complet-avec-parametres?jour=1&ville=Kyoto&activite=temple-kiyomizu-dera&reference=ABCDEFGHIJKLMNOPQRSTUV';
export const markup = '<img src=x onerror="window.__xss=1">Musée';
export const longWords = 'Promenade 🌸🏯🍵🎌🗺️ dans les jardins du pavillon d’or Kinkaku-ji puis traversée complète du quartier historique de Higashiyama jusqu’au sanctuaire Yasaka';
export const arabic = 'جولة في المدينة القديمة وزيارة المتحف الوطني';
export const chinese = '从清水寺出发沿着二年坂和三年坂一路走到八坂神社和祇园花见小路';

const step = (id: string, i: number): Step => ({
  id, title: [unbroken, longWords, markup, arabic, chinese][i % 5], description: i % 2 ? unbroken.repeat(2) : longWords,
  address: i % 3 ? unbroken : `${arabic} ${chinese}`, chineseName: chinese, category: (['visit', 'food', 'walk', 'shopping', 'transport', 'hotel'] as const)[i % 6], period: i % 4 ? 'Matin' : unbroken.slice(0, 60),
});

export function worstTrip() {
  const trip = blankTrip({ title: unbroken.slice(0, 140), currency: 'JPY', timezone: 'Asia/Tokyo' });
  trip.departureDate = '2027-04-01';
  trip.journey!.destinations = unbroken; trip.journey!.description = longWords;
  trip.cities = Array.from({ length: 31 }, (_, c): City => ({
    id: `c${c}`, name: c === 0 ? unbroken.slice(0, 100) : c === 1 ? markup : c === 2 ? arabic : `Ville ${c + 1} 🏙️ ${chinese.slice(0, c % 10)}`,
    chineseName: chinese, subtitle: unbroken, color: '#547764', image: '', mapProvider: 'google', notes: [unbroken, longWords], nights: 2, timezone: 'Asia/Tokyo',
    days: Array.from({ length: c === 0 ? 3 : 1 }, (_, d) => ({
      id: `c${c}d${d}`, title: unbroken, date: `2027-04-${String(Math.min(28, c + d + 1)).padStart(2, '0')}`,
      steps: Array.from({ length: c === 0 && d === 0 ? 300 : 3 }, (_, s) => step(`c${c}d${d}s${s}`, s)),
    })),
  }));
  trip.transfers = Array.from({ length: 30 }, (_, i) => ({ id: `t${i}`, fromCityId: `c${i}`, toCityId: `c${i + 1}`, label: unbroken.slice(0, 160), mode: (['train', 'plane', 'bus', 'car', 'other'] as const)[i % 5], departure: '2027-04-02T08:00', arrival: '2027-04-02T11:30', fromStation: unbroken, toStation: `${arabic} ${chinese}`, reference: unbroken.slice(0, 200), notes: unbroken, booked: i % 2 === 0 }));
  trip.stays = trip.cities.slice(0, 5).map(city => ({ cityId: city.id, name: unbroken.slice(0, 200), chineseName: chinese, address: unbroken, checkIn: '2027-04-01', checkOut: '2027-04-03', notes: unbroken }));
  trip.customBonus = Array.from({ length: 20 }, (_, i) => ({ id: `b${i}`, cityId: 'c0', title: [unbroken, markup, arabic, longWords][i % 4], chineseName: chinese, category: (['food', 'photo', 'visit', 'shopping'] as const)[i % 4], description: unbroken, address: unbroken, budget: unbroken.slice(0, 40), tip: unbroken }));
  trip.documents = [{ id: 'doc', title: unbroken, content: `${unbroken}\n${longWords}` }];
  trip.packing = [{ id: 'p', label: unbroken.slice(0, 200), packed: false }];
  trip.notes = { general: unbroken, c0: unbroken };
  return trip;
}

/** 150 notebooks for the home list, titles from short to unbroken. */
export function manyTrips() {
  return Array.from({ length: 150 }, (_, i) => { const t = blankTrip({ title: i % 3 === 0 ? `${unbroken.slice(0, 120)}-${i}` : i % 3 === 1 ? `${markup} ${i}` : `${arabic} ${i}` }); t.journey!.destinations = unbroken; return t; });
}

export const seedScript = (trips: ReturnType<typeof blankTrip>[]) => trips.map(t => ({ key: 'a-l-est-trip-v2:' + t.journey!.id, raw: JSON.stringify(archive(t)) }));
