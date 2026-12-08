// Every dictionary, loaded at once: for scripts and tests that translate synchronously.
// The app imports locale-core.ts instead and loads only the language it shows (lot ship 09).
import { registerDictionary } from './locale-core.ts';
import english from './locales/lang-en.ts';
import simplifiedChinese from './locales/lang-zh.ts';
import spanishDictionary from './locales/lang-es.ts';
export * from './locale-core.ts';
registerDictionary('en', english);
registerDictionary('zh-CN', simplifiedChinese);
registerDictionary('es', spanishDictionary);
