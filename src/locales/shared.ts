// Lot ship 09: the tables that hold the four languages side by side. Loaded only with a non-French language.
import { betaDictionary } from './beta.ts';
import { backupDictionary } from './backup.ts';
import { offlineDictionary } from './offline.ts';
import { nowDictionary } from './now.ts';
import { preparationDictionary } from './preparation.ts';
import { planningImportDictionary } from './planning-import.ts';
import { paletteDictionary } from './palettes.ts';
import { placesDictionary } from './places.ts';
import { companionDictionary } from './companion.ts';
import { assistantDictionary } from './assistant.ts';
import { mascotDictionary } from './mascot.ts';
import { souvenirDictionary } from './souvenirs.ts';
import { travelDelightDictionary } from './travel-delight.ts';
import { auditCorrectionsDictionary } from './audit-corrections.ts';
import { tripTimingDictionary } from './trip-timing.ts';
/** 0 = English, 1 = Simplified Chinese, 2 = Spanish, in the order the app always merged them. */
export function sharedDictionary(index: 0 | 1 | 2): Record<string, string> {
  return { ...betaDictionary(index), ...backupDictionary(index), ...offlineDictionary(index), ...nowDictionary(index), ...preparationDictionary(index), ...planningImportDictionary(index), ...paletteDictionary(index), ...placesDictionary(index), ...companionDictionary(index), ...assistantDictionary(index), ...mascotDictionary(index), ...souvenirDictionary(index), ...travelDelightDictionary(index), ...auditCorrectionsDictionary(index), ...tripTimingDictionary(index) };
}
