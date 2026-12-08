import { spanish } from './es.ts';
import { sharedDictionary } from './shared.ts';
const spanishDictionary: Record<string, string> = { ...spanish, ...sharedDictionary(2) };
export default spanishDictionary;
