import { commonEnglish } from './common-en.ts';
import { appEnglish } from './app-en.ts';
import { toolsEnglish } from './tools-en.ts';
import { journeysEnglish } from './journeys-en.ts';
import { sharedDictionary } from './shared.ts';
const english: Record<string, string> = { ...commonEnglish, ...appEnglish, ...toolsEnglish, ...journeysEnglish, ...sharedDictionary(0) };
export default english;
