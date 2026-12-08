import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parsePreferences, translate, formatCivilDate } from '../src/locale-utils.ts';
import { appEnglish } from '../src/locales/app-en.ts';
import { toolsEnglish } from '../src/locales/tools-en.ts';
import { commonEnglish } from '../src/locales/common-en.ts';
import { journeysEnglish } from '../src/locales/journeys-en.ts';
import { chinese } from '../src/locales/zh.ts';
import { spanish } from '../src/locales/es.ts';
import { interfaceLanguages, localeFor } from '../src/locale-utils.ts';

test('les préférences tolèrent un stockage absent, corrompu ou des options inconnues', () => {
  for (const raw of [null, '{broken', '[]', 'null', '42', '{"language":"zh","theme":"purple"}'])
    assert.deepEqual(parsePreferences(raw), { language: 'fr', theme: 'system' });
  assert.deepEqual(parsePreferences('{"language":"en","theme":"dark","unexpected":true}'), { language: 'en', theme: 'dark' });
});
test('les traductions préservent chaque variable dynamique', () => {
  for (const dictionary of [commonEnglish, appEnglish, toolsEnglish, journeysEnglish, chinese, spanish]) {
    for (const [source, english] of Object.entries(dictionary)) {
      const fields = text => [...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort();
      assert.deepEqual(fields(english), fields(source), `Variables de : ${source}`);
      assert.ok(english.trim(), `Traduction vide : ${source}`);
    }
  }
});

test('dates civiles localisées sans déplacement de jour, dates invalides gardées telles quelles', () => {
  const previousTimezone = process.env.TZ;
  try { for (const timezone of ['America/Los_Angeles', 'Asia/Shanghai', 'Pacific/Kiritimati']) {
  process.env.TZ = timezone;
  assert.equal(new Intl.DateTimeFormat().resolvedOptions().timeZone, timezone);
  for (const { id, dateLocale } of interfaceLanguages) {
    const date = '2027-05-01';
    const expected = new Intl.DateTimeFormat(dateLocale, { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(date + 'T00:00:00Z'));
    assert.equal(formatCivilDate(date, id), expected);
    for (const invalid of ['', '2027-02-29', '2027-05-01T00:00', 'not-a-date']) assert.equal(formatCivilDate(invalid, id), invalid);
    assert.ok(formatCivilDate('2028-02-29', id));
  }
  } } finally { if (previousTimezone === undefined) delete process.env.TZ; else process.env.TZ = previousTimezone; }
});

test('les quatre langues sont mémorisées et choisissent le bon format de date', () => {
  for (const { id, dateLocale } of interfaceLanguages) {
    assert.deepEqual(parsePreferences(JSON.stringify({ language: id, theme: 'light' })), { language: id, theme: 'light' });
    assert.equal(localeFor(id), dateLocale);
  }
  assert.equal(translate('Jour {count}', 'zh-CN', { count: 2 }), '第2天');
  assert.equal(translate('Jour {count}', 'es', { count: 2 }), 'Día 2');
});

test('chinois et espagnol couvrent le catalogue anglais sans modifier les valeurs personnelles', () => {
  const english = { ...commonEnglish, ...appEnglish, ...toolsEnglish, ...journeysEnglish };
  for (const [language, dictionary] of [['zh-CN', chinese], ['es', spanish]]) {
    for (const key of Object.keys(english)) assert.ok(Object.hasOwn(dictionary, key), `${language}: ${key}`);
    assert.equal(translate('Mon carnet personnel 中文 en Japón', language), 'Mon carnet personnel 中文 en Japón');
    assert.equal(translate('constructor', language), 'constructor');
    assert.equal(translate('__proto__', language), '__proto__');
    assert.ok(translate('Carte de {city} ↗', language, { city: '<Kyoto>' }).includes('<Kyoto>'));
  }
});
test('la langue conserve les textes personnels et interpole les valeurs sans les retraduire', () => {
  assert.equal(translate('Mon texte personnel 中文', 'en'), 'Mon texte personnel 中文');
  assert.equal(translate('constructor', 'en'), 'constructor');
  assert.equal(translate('__proto__', 'en'), '__proto__');
  assert.equal(translate('Carte de {city} ↗', 'en', { city: '<Shanghai>' }), 'Map of <Shanghai> ↗');
  assert.equal(translate('Carte de {city} ↗', 'fr', { city: 'Shanghai' }), 'Carte de Shanghai ↗');
});

// Lot ship 05: counts follow each language's plural rules, and the source keeps « activité » for what fills a day.
import { translatePlural, upperFirst } from '../src/locale-utils.ts';
import { citySubtitle, LEGACY_CITY_SUBTITLE } from '../src/lib.ts';
test('pluriels : « 1 étape », « 1 journée », « 1 résultat » dans les quatre langues', () => {
  const forms = [['{count} étape', '{count} étapes'], ['{count} journée', '{count} journées'], ['{count} résultat affiché', '{count} résultats affichés'], ['{count} activité', '{count} activités']];
  const expected = {
    fr: [['0 étape', '1 étape', '2 étapes'], ['0 journée', '1 journée', '2 journées'], ['0 résultat affiché', '1 résultat affiché', '2 résultats affichés'], ['0 activité', '1 activité', '2 activités']],
    en: [['0 stops', '1 stop', '2 stops'], ['0 days', '1 day', '2 days'], ['0 results shown', '1 result shown', '2 results shown'], ['0 activities', '1 activity', '2 activities']],
    es: [['0 etapas', '1 etapa', '2 etapas'], ['0 días', '1 día', '2 días'], ['0 resultados mostrados', '1 resultado mostrado', '2 resultados mostrados'], ['0 actividades', '1 actividad', '2 actividades']],
    'zh-CN': [['0 站', '1 站', '2 站'], ['0 天', '1 天', '2 天'], ['显示 0 条结果', '显示 1 条结果', '显示 2 条结果'], ['0 项活动', '1 项活动', '2 项活动']],
  };
  for (const [language, rows] of Object.entries(expected))
    rows.forEach((row, i) => row.forEach((text, count) => assert.equal(translatePlural(count, ...forms[i], language), text, `${language} ${count}`)));
  // Other placeholders are kept, and an explicit count value wins over the plural selector.
  assert.equal(translatePlural(3, '{done} / {count} activité vécue', '{done} / {count} activités vécues', 'en', { done: 1 }), '1 / 3 activities completed');
  assert.equal(translatePlural(1, '{count} / {total} activité repérée · autres adresses dans le planning', '{count} / {total} activités repérées · autres adresses dans le planning', 'fr', { count: 0, total: 1 }), '0 / 1 activité repérée · autres adresses dans le planning');
});
test('chaque forme plurielle a ses trois traductions', () => {
  const pairs = [['{count} étape', '{count} étapes'], ['{count} résultat affiché', '{count} résultats affichés'], ['{count} journée préparée', '{count} journées préparées'], ['{done} / {count} activité vécue', '{done} / {count} activités vécues'], ['{count} activité', '{count} activités'], ['carnet', 'carnets'], ['{count} carnet ajouté.', '{count} carnets ajoutés.'], ['{count} ville', '{count} villes'], ['{count} datée', '{count} datées'], ['{done} / {count} activité faite', '{done} / {count} activités faites'], ['{count} visite', '{count} visites'], ['{count} photo', '{count} photos']];
  for (const language of ['en', 'zh-CN', 'es']) for (const pair of pairs) for (const source of pair) if (!(language === 'en' && source.includes('photo'))) assert.notEqual(translate(source, language), source, `${language}: ${source}`);
});
test('dates : seule la première lettre prend une majuscule', () => {
  assert.equal(upperFirst('vendredi 2 avril 2027', 'fr-FR'), 'Vendredi 2 avril 2027');
  assert.equal(upperFirst('viernes, 2 de abril de 2027', 'es-ES'), 'Viernes, 2 de abril de 2027');
  assert.equal(upperFirst('2027年4月2日星期五', 'zh-CN'), '2027年4月2日星期五');
  assert.equal(upperFirst('', 'fr-FR'), '');
});
test('l’ancien sous-titre par défaut, enregistré en français, se lit comme vide', () => {
  assert.equal(citySubtitle({ subtitle: LEGACY_CITY_SUBTITLE }), '');
  assert.equal(citySubtitle({ subtitle: 'Jardins et ruelles' }), 'Jardins et ruelles');
  assert.equal(citySubtitle({ subtitle: '' }), '');
});
