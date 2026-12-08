import { chinese } from './zh.ts';
import { sharedDictionary } from './shared.ts';
const simplifiedChinese: Record<string, string> = { ...chinese, ...sharedDictionary(1) };
export default simplifiedChinese;
