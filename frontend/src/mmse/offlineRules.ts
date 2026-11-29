import type { MmseBatchItem, MmseBatchItemResult, MmseBatchResponse } from '../api';

// ---------------------------------------------------------------------------
// Expected sequences (index 0 -> item 1). One point per item.
// ---------------------------------------------------------------------------
const SERIAL_7_EXPECTED = [93, 86, 79, 72, 65] as const;
const SPELL_WORLD_EXPECTED = ['D', 'L', 'R', 'O', 'W'] as const;

const NUMBERS: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5,
  six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
  sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
  twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60,
  seventy: 70, eighty: 80, ninety: 90,
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5,
  sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10,
  eleventh: 11, twelfth: 12, thirteenth: 13, fourteenth: 14,
  fifteenth: 15, sixteenth: 16, seventeenth: 17, eighteenth: 18,
  nineteenth: 19, twentieth: 20, thirtieth: 30, fortieth: 40,
  fiftieth: 50, sixtieth: 60, seventieth: 70, eightieth: 80,
  ninetieth: 90,
};

const SEASONS = new Set([
  'spring', 'summer', 'fall', 'autumn', 'winter', 'monsoon', 'rainy',
  // Hindi / Marathi / Indian seasons (native & transliterated)
  'गर्मी', 'ग्रीष्म', 'सर्दी', 'शीत', 'बरसात', 'मानसून', 'वसंत', 'पावसाळा', 'उन्हाळा', 'हिवाळा',
  'garmi', 'sardi', 'barsat', 'vasant', 'unhala', 'hiwala', 'pavsala',
  // Tamil / Telugu / Bengali
  'கோடை', 'குளிர்', 'மழை', 'வசந்தம்',
  'వేసవి', 'చలికాలం', 'వర్షాకాలం',
  'গ্রীষ্ম', 'বর্ষা', 'শরৎ', 'শীত', 'বসন্ত',
]);

const DAYS: Record<string, number> = {
  // JS Date.getDay(): 0=Sunday..6=Saturday; Python weekday(): 0=Monday..6=Sunday.
  // We normalize to JS Date.getDay() here.
  sunday: 0, sun: 0, रविवार: 0, ravivar: 0, ஞாயிறு: 0, ఆదివారం: 0, রবিবার: 0,
  monday: 1, mon: 1, सोमवार: 1, somvar: 1, திங்கள்: 1, సోమవారం: 1, সোমবার: 1,
  tuesday: 2, tue: 2, tues: 2, मंगलवार: 2, mangalvar: 2, செவ்வாய்: 2, మంగళవారం: 2, মঙ্গলবার: 2,
  wednesday: 3, wed: 3, बुधवार: 3, budhvar: 3, புதன்: 3, బుధవారం: 3, বুধবার: 3,
  thursday: 4, thu: 4, thur: 4, thurs: 4, गुरुवार: 4, guruvar: 4, வியாழன்: 4, గురువారం: 4, বৃহস্পতিবার: 4,
  friday: 5, fri: 5, शुक्रवार: 5, shukravar: 5, வெள்ளி: 5, శుక్రవారం: 5, শুক্রবার: 5,
  saturday: 6, sat: 6, शनिवार: 6, shanivar: 6, சனி: 6, శనివారం: 6, শনিবার: 6,
};

const MONTHS: Record<string, number> = {
  january: 1, jan: 1, जनवरी: 1, जानेवारी: 1, ஜனவரி: 1, జనవరి: 1, জানুয়ারি: 1,
  february: 2, feb: 2, फरवरी: 2, फेब्रुवारी: 2, பிப்ரவரி: 2, ఫిబ్రవరి: 2, ফেব্রুয়ারি: 2,
  march: 3, mar: 3, मार्च: 3, மார்ச்: 3, మార్చి: 3, মার্চ: 3,
  april: 4, apr: 4, अप्रैल: 4, एप्रिल: 4, ஏப்ரல்: 4, ఏప్రిల్: 4, এপ্রিল: 4,
  may: 5, मई: 5, मे: 5, மே: 5, మే: 5, মে: 5,
  june: 6, jun: 6, जून: 6, ஜூன்: 6, జూన్: 6, জুন: 6,
  july: 7, jul: 7, जुलाई: 7, जुलै: 7, ஜூலை: 7, జూలై: 7, জুলাই: 7,
  august: 8, aug: 8, अगस्त: 8, ऑगस्ट: 8, ஆகஸ்ட்: 8, ఆగస్టు: 8, আগস্ট: 8,
  september: 9, sep: 9, sept: 9, सितंबर: 9, सप्टेंबर: 9, செப்டம்பர்: 9, సెప్టెంబర్: 9, সেপ্টেম্বর: 9,
  october: 10, oct: 10, अक्टूबर: 10, ऑक्टोबर: 10, அக்டோபர்: 10, అక్టోబర్: 10, অক্টোবর: 10,
  november: 11, nov: 11, नवंबर: 11, नोव्हेंबर: 11, நவம்பர்: 11, నవంబర్: 11, নভেম্বর: 11,
  december: 12, dec: 12, दिसंबर: 12, डिसेंबर: 12, டிசம்பர்: 12, డిసెంబర్: 12, ডিসেম্বর: 12,
};

const ARTICLES = ['a ', 'an ', 'the '];

const GENERIC_WORDS = new Set([
  'fruit', 'vegetable', 'food', 'plant', 'animal', 'thing', 'object',
  'item', 'stuff', 'something', 'anything', 'one', 'it', 'this', 'that',
  'these', 'those', 'kind', 'sort', 'type', 'piece', 'part', 'shape',
  'colour', 'color',
]);

const UNCERTAIN_PHRASES = [
  "don't know", 'dont know', 'do not know', 'not sure', 'no idea',
  "i don't know", 'i do not know', "i don't remember", 'i do not remember',
  "can't remember", 'cant remember', 'cannot remember', 'dunno', 'unknown',
  'forgot', 'never mind',
  'नहीं पता', 'याद नहीं', 'माहीत नाही', 'ஆதாரம் இல்லை', 'தெரியாது', 'తెలియదు', 'জানি না', 'মনে নেই',
];

/**
 * Multilingual equivalents for 3-word recall (Apple, Table, Penny) and
 * common MMSE objects so Indian-language answers (native script or Romanized)
 * score identically to English offline.
 */
const EQUIVALENTS: Record<string, Set<string>> = {
  wristwatch: new Set(['watch', 'wrist watch', 'घड़ी', 'ghadi', 'हातातील घड्याळ', 'கைக்கடிகாரம்', 'చేతి గడియారం', 'হাতঘড়ি']),
  pencil: new Set(['पेन्सिल', 'पेंसिल', 'पेन', 'பென்சில்', 'పెన్సిల్', 'পেন্সিল']),
  apple: new Set(['सेब', 'seb', 'सफरचंद', 'safarchand', 'ஆப்பிள்', 'ఆపిల్', 'আপেল', 'appel']),
  table: new Set(['मेज़', 'मेज', 'mez', 'mej', 'टेबल', 'மேசை', 'బల్ల', 'টেবিল']),
  penny: new Set(['सिक्का', 'sikka', 'coin', 'नाणे', 'nane', 'நாணயம்', 'నాణెం', 'পয়সা', 'poisa']),
  'सेब': new Set(['apple', 'seb']),
  'मेज़': new Set(['table', 'mez', 'mej', 'मेज']),
  'सिक्का': new Set(['penny', 'coin', 'sikka']),
  'सफरचंद': new Set(['apple', 'safarchand']),
  'टेबल': new Set(['table']),
  'नाणे': new Set(['penny', 'coin', 'nane']),
  'ஆப்பிள்': new Set(['apple']),
  'மேசை': new Set(['table']),
  'நாணயம்': new Set(['penny', 'coin']),
  'ఆపిల్': new Set(['apple']),
  'బల్ల': new Set(['table']),
  'నాణెం': new Set(['penny', 'coin']),
  'আপেল': new Set(['apple']),
  'টেবিল': new Set(['table']),
  'পয়সা': new Set(['penny', 'coin', 'poisa']),
};

const COMMON_VERBS = new Set([
  'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did',
  'can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might', 'must',
  'go', 'goes', 'went', 'gone', 'going',
  'see', 'sees', 'saw', 'seen', 'look', 'looks', 'looked',
  'like', 'likes', 'liked', 'love', 'loves', 'loved',
  'want', 'wants', 'wanted', 'need', 'needs', 'needed',
  'make', 'makes', 'made', 'take', 'takes', 'took', 'taken',
  'give', 'gives', 'gave', 'given', 'get', 'gets', 'got',
  'come', 'comes', 'came', 'walk', 'walks', 'walked',
  'run', 'runs', 'ran', 'eat', 'eats', 'ate', 'eaten',
  'drink', 'drinks', 'drank', 'sleep', 'sleeps', 'slept',
  'feel', 'feels', 'felt', 'think', 'thinks', 'thought',
  'know', 'knows', 'knew', 'known', 'live', 'lives', 'lived',
  'work', 'works', 'worked', 'play', 'plays', 'played',
  'read', 'reads', 'write', 'writes', 'wrote', 'written',
  'sit', 'sits', 'sat', 'stand', 'stands', 'stood',
  'shine', 'shines', 'shone', 'rain', 'rains', 'rained',
  'smile', 'smiles', 'smiled', 'bark', 'barks', 'barked',
]);

// ---------------------------------------------------------------------------
// Text & Number Helpers
// ---------------------------------------------------------------------------
function normalize(text: string): string {
  return (text || '').trim().toLowerCase().replace(/\s+/g, ' ').trim();
}

function tokenize(text: string): string[] {
  const norm = normalize(text.replace(/[-,]/g, ' '));
  return norm ? norm.split(' ') : [];
}

function wordsToInt(words: string[]): number | null {
  let total = 0;
  let current = 0;
  for (const word of words) {
    if (word in NUMBERS) {
      current += NUMBERS[word];
    } else if (word === 'hundred') {
      current = (current || 1) * 100;
    } else if (word === 'thousand') {
      total += (current || 1) * 1000;
      current = 0;
    } else if (word === 'and') {
      continue;
    } else {
      return null;
    }
  }
  return total + current;
}

function parseNumber(text: string): number | null {
  if (!text) return null;
  const t = normalize(text);
  const digits = t.replace(/(\d+)(st|nd|rd|th)\b/g, '$1');
  if (/^\d+$/.test(digits)) {
    return Number.parseInt(digits, 10);
  }
  const tokens = tokenize(t);
  return tokens.length > 0 ? wordsToInt(tokens) : null;
}

function parseYear(text: string): number | null {
  if (!text) return null;
  const t = normalize(text);
  if (/^\d+$/.test(t)) return Number.parseInt(t, 10);
  const words = tokenize(text);
  if (words.length === 0) return null;
  if (words.includes('thousand')) return wordsToInt(words);
  for (let split = 1; split < words.length; split++) {
    const left = wordsToInt(words.slice(0, split));
    const right = wordsToInt(words.slice(split));
    if (left !== null && right !== null && left < 100 && right < 100) {
      return left * 100 + right;
    }
  }
  return wordsToInt(words);
}

function parseDate(text: string): number | null {
  if (!text) return null;
  let t = normalize(text).replace(/^the\s+/, '');
  const value = parseNumber(t);
  return value !== null && value >= 1 && value <= 31 ? value : null;
}

function seasonFor(month1to12: number): string {
  if (month1to12 === 12 || month1to12 === 1 || month1to12 === 2) return 'winter';
  if (month1to12 >= 3 && month1to12 <= 5) return 'spring';
  if (month1to12 >= 6 && month1to12 <= 8) return 'summer';
  return 'fall';
}

function parseSeason(text: string): string | null {
  let season = normalize(text);
  if (season === 'autumn') season = 'fall';
  return SEASONS.has(season) ? season : null;
}

function parseDay(text: string): number | null {
  const norm = normalize(text);
  return norm in DAYS ? DAYS[norm] : null;
}

function parseMonth(text: string): number | null {
  const t = normalize(text).replace(/^(the\s+)?(month\s+of\s+)?/, '');
  return t in MONTHS ? MONTHS[t] : null;
}

function normalizeText(text: string): string {
  return (text || '')
    .replace(/['"]/g, '')
    .replace(/[.,;:!?()[\]{}]+/g, ' ')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function stripArticles(text: string): string {
  let s = (text || '').trim();
  while (true) {
    let stripped = false;
    for (const article of ARTICLES) {
      if (s.startsWith(article)) {
        s = s.slice(article.length).trim();
        stripped = true;
      }
    }
    if (!stripped) break;
  }
  return s;
}

function isUncertain(text: string): boolean {
  const t = normalizeText(text);
  return UNCERTAIN_PHRASES.some((phrase) => t.includes(phrase));
}

function isGenericOrReferential(text: string): boolean {
  const words = stripArticles(normalizeText(text)).split(' ').filter(Boolean);
  if (words.length === 0) return true;
  return words.some((w) => GENERIC_WORDS.has(w));
}

/** Standard case-insensitive Levenshtein edit distance. */
export function levenshtein(a: string, b: string): number {
  const s = a.toLowerCase();
  const t = b.toLowerCase();
  const m = s.length;
  const n = t.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const prev = new Array<number>(n + 1);
  const curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = s[i - 1] === t[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

function maxFuzzyDistance(expectedLen: number): number {
  if (expectedLen <= 3) return 0;
  if (expectedLen <= 6) return 1;
  return 2;
}

function makeResult(correct: boolean, confidence: number, reason: string): MmseBatchItemResult {
  return {
    correct,
    score: correct ? 1 : 0,
    confidence,
    reason,
  };
}

// ---------------------------------------------------------------------------
// Section Evaluators
// ---------------------------------------------------------------------------
export function evaluateOrientationTime(
  itemKey: string,
  response: string,
  now: Date = new Date()
): MmseBatchItemResult | null {
  const key = (itemKey || '').trim().toLowerCase();
  const resp = (response || '').trim();

  if (key === 'year') {
    const expected = now.getFullYear();
    const val = parseYear(resp);
    const correct = val === expected;
    return makeResult(correct, 1.0, correct ? `Matches the current year (${expected}).` : `Expected ${expected}.`);
  }
  if (key === 'season') {
    const month = now.getMonth() + 1;
    const expected = seasonFor(month);
    const val = parseSeason(resp);
    const isIndianMonsoon = month >= 6 && month <= 9 && (val === 'monsoon' || val === 'rainy');
    const correct = val === expected || isIndianMonsoon;
    return makeResult(correct, 1.0, correct ? `Matches the current season (${val}).` : `Expected ${expected}.`);
  }
  if (key === 'date') {
    const expected = now.getDate();
    const val = parseDate(resp);
    const correct = val === expected;
    return makeResult(correct, 1.0, correct ? `Matches the current date (${expected}).` : `Expected ${expected}.`);
  }
  if (key === 'day') {
    const expected = now.getDay();
    const val = parseDay(resp);
    const label = now.toLocaleDateString('en-US', { weekday: 'long' });
    const correct = val === expected;
    return makeResult(correct, 1.0, correct ? `Matches the current day (${label}).` : `Expected ${label}.`);
  }
  if (key === 'month') {
    const expected = now.getMonth() + 1;
    const val = parseMonth(resp);
    const label = now.toLocaleDateString('en-US', { month: 'long' });
    const correct = val === expected;
    return makeResult(correct, 1.0, correct ? `Matches the current month (${label}).` : `Expected ${label}.`);
  }
  return null;
}

export function evaluateAttentionSerial7(
  itemKey: string,
  response: string
): MmseBatchItemResult | null {
  const idx = Number.parseInt((itemKey || '').trim(), 10);
  if (!Number.isInteger(idx)) return null;
  const pos = idx === 0 ? 0 : idx >= 1 && idx <= SERIAL_7_EXPECTED.length ? idx - 1 : -1;
  if (pos === -1) return null;

  const expected = SERIAL_7_EXPECTED[pos];
  const val = parseNumber((response || '').trim());
  const correct = val !== null && val === expected;
  return makeResult(
    correct,
    1.0,
    correct ? `Matches expected serial-7 result (${expected}).` : `Expected ${expected}.`
  );
}

export function evaluateAttentionSpellWorld(
  itemKey: string,
  response: string,
  expected = ''
): MmseBatchItemResult | null {
  const idx = Number.parseInt((itemKey || '').trim(), 10);
  if (!Number.isInteger(idx)) return null;
  const pos = idx === 0 ? 0 : idx >= 1 && idx <= SPELL_WORLD_EXPECTED.length ? idx - 1 : -1;
  if (pos === -1) return null;

  const expLetter = (expected || '').trim().toUpperCase() || SPELL_WORLD_EXPECTED[pos];
  const respLetters = (response || '').replace(/[^A-Za-z]/g, '').toUpperCase();
  const respLetter = respLetters.length > 1 ? (respLetters[pos] ?? '') : respLetters;
  const correct = Boolean(respLetter) && respLetter === expLetter;
  return makeResult(
    correct,
    1.0,
    correct ? `Matches expected letter (${expLetter}).` : `Expected ${expLetter}.`
  );
}

function evaluateObjectLike(
  response: string,
  expected: string,
  matchLabel: string
): MmseBatchItemResult {
  const resp = normalizeText(response);
  const exp = normalizeText(expected);

  if (!exp) {
    return makeResult(false, 0.4, 'Reference answer not configured; manual review required.');
  }
  if (!resp) {
    return makeResult(false, 1.0, `No response provided. Expected ${exp}.`);
  }

  const respN = stripArticles(resp);
  const expN = stripArticles(exp);

  if (resp === exp || respN === expN) {
    return makeResult(true, 1.0, `Matches ${matchLabel} (${exp}).`);
  }

  if (expN in EQUIVALENTS && EQUIVALENTS[expN].has(respN)) {
    return makeResult(true, 1.0, `Matches ${matchLabel} (${exp}).`);
  }

  const expWords = expN.split(' ').filter(Boolean);
  const respWords = respN.split(' ').filter(Boolean);
  if (expWords.length > 0 && expWords.every((w) => respWords.includes(w))) {
    return makeResult(true, 1.0, `Matches ${matchLabel} (${exp}).`);
  }

  if (isUncertain(resp)) {
    return makeResult(false, 0.9, 'Patient expressed uncertainty.');
  }
  if (isGenericOrReferential(respN)) {
    return makeResult(false, 0.65, 'Generic/referential response; review recommended.');
  }

  // Offline Levenshtein fuzzy match for spelling/transcription tolerance
  const dist = levenshtein(respN, expN);
  const threshold = maxFuzzyDistance(expN.length);
  if (dist <= threshold) {
    return makeResult(true, 0.85, `Fuzzy match for ${matchLabel} (${exp}).`);
  }

  // Word-level fuzzy check if multi-word response
  if (expWords.length === 1 && respWords.some((w) => levenshtein(w, expN) <= threshold)) {
    return makeResult(true, 0.8, `Fuzzy match for ${matchLabel} (${exp}).`);
  }

  if (expWords.some((w) => respWords.includes(w))) {
    return makeResult(false, 0.6, `Partial overlap with ${exp}; review recommended.`);
  }

  return makeResult(false, 0.95, `Expected ${exp}.`);
}

export function evaluateOrientationPlace(
  _itemKey: string,
  response: string,
  expected = ''
): MmseBatchItemResult {
  return evaluateObjectLike(response, expected, 'configured assessment location');
}

export function evaluateRegistration(
  itemKey: string,
  response: string,
  expected = ''
): MmseBatchItemResult | null {
  const idx = Number.parseInt((itemKey || '').trim(), 10);
  if (!Number.isInteger(idx) || idx < 0 || idx > 3) return null;
  return evaluateObjectLike(response, expected, 'expected object');
}

export function evaluateDelayedRecall(
  itemKey: string,
  response: string,
  expected = ''
): MmseBatchItemResult | null {
  const idx = Number.parseInt((itemKey || '').trim(), 10);
  if (!Number.isInteger(idx) || idx < 0 || idx > 3) return null;
  return evaluateObjectLike(response, expected, 'expected object');
}

export function evaluateNaming(
  itemKey: string,
  response: string,
  expected = ''
): MmseBatchItemResult | null {
  const key = (itemKey || '').trim().toLowerCase();
  if (key !== 'wristwatch' && key !== 'pencil') return null;
  return evaluateObjectLike(response, expected, 'expected object');
}

export function evaluateRepetition(
  _itemKey: string,
  response: string,
  expected = 'No ifs, ands, or buts.'
): MmseBatchItemResult {
  const resp = normalizeText(response);
  const exp = normalizeText(expected);
  if (!resp) {
    return makeResult(false, 1.0, 'No response provided.');
  }
  if (resp === exp) {
    return makeResult(true, 1.0, 'Matches the required phrase.');
  }
  if (isUncertain(resp)) {
    return makeResult(false, 0.9, 'Patient expressed uncertainty.');
  }

  const dist = levenshtein(resp, exp);
  if (dist <= 3) {
    return makeResult(true, 0.8, 'Close match to the required phrase.');
  }

  const expWords = exp.split(' ').filter(Boolean);
  const respWords = resp.split(' ').filter(Boolean);
  const overlap = expWords.filter((w) => respWords.includes(w)).length;
  if (overlap >= Math.max(2, expWords.length - 1)) {
    return makeResult(false, 0.6, 'Partial repetition; examiner review recommended.');
  }

  return makeResult(false, 0.95, 'Expected the required phrase.');
}

export function evaluateWriting(_itemKey: string, response: string): MmseBatchItemResult {
  const raw = (response || '').trim();
  if (!raw) {
    return makeResult(false, 1.0, 'No sentence provided.');
  }

  const words = raw
    .replace(/[^a-zA-Z\s']/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);

  if (words.length < 2) {
    return makeResult(false, 0.95, 'Sentence must contain at least a noun and a verb.');
  }

  const lowerWords = words.map((w) => w.toLowerCase());
  const hasKnownVerb = lowerWords.some(
    (w) =>
      COMMON_VERBS.has(w) ||
      (w.length >= 4 && (w.endsWith('ing') || w.endsWith('ed')))
  );
  const distinctWords = new Set(lowerWords.filter((w) => w.length >= 2));

  if (hasKnownVerb && distinctWords.size >= 2) {
    return makeResult(true, 0.9, 'Sentence contains a subject/noun and a verb.');
  }
  if (words.length >= 3 && distinctWords.size >= 3) {
    return makeResult(true, 0.75, 'Valid multi-word sentence structure.');
  }
  if (words.length === 2) {
    return makeResult(true, 0.6, 'Short two-word response; examiner review recommended.');
  }

  return makeResult(false, 0.65, 'Could not confirm both a noun and a verb; review recommended.');
}

/**
 * Evaluates an entire MMSE batch 100% offline using deterministic rules,
 * case-insensitive Levenshtein fuzzy matching, and sentence heuristics.
 */
export function evaluateMmseBatchOffline(
  items: Record<string, MmseBatchItem>
): MmseBatchResponse {
  const results: Record<string, MmseBatchItemResult> = {};
  const errors: Record<string, string> = {};
  const now = new Date();

  for (const [key, entry] of Object.entries(items)) {
    const dotIdx = key.indexOf('.');
    const section = dotIdx === -1 ? key : key.slice(0, dotIdx);
    const itemKey = dotIdx === -1 ? '' : key.slice(dotIdx + 1);

    let res: MmseBatchItemResult | null = null;
    switch (section) {
      case 'orientation_time':
        res = evaluateOrientationTime(itemKey, entry.response, now);
        break;
      case 'orientation_place':
        res = evaluateOrientationPlace(itemKey, entry.response, entry.expected);
        break;
      case 'registration':
        res = evaluateRegistration(itemKey, entry.response, entry.expected);
        break;
      case 'attention_serial7':
        res = evaluateAttentionSerial7(itemKey, entry.response);
        break;
      case 'attention_spell_world':
        res = evaluateAttentionSpellWorld(itemKey, entry.response, entry.expected);
        break;
      case 'delayed_recall':
        res = evaluateDelayedRecall(itemKey, entry.response, entry.expected);
        break;
      case 'naming':
        res = evaluateNaming(itemKey, entry.response, entry.expected);
        break;
      case 'repetition':
        res = evaluateRepetition(itemKey, entry.response, entry.expected);
        break;
      case 'writing':
        res = evaluateWriting(itemKey, entry.response);
        break;
      default:
        res = null;
    }

    if (res) {
      results[key] = res;
    } else {
      errors[key] = `Unsupported MMSE item key: ${key}`;
    }
  }

  return Object.keys(errors).length > 0 ? { items: results, errors } : { items: results };
}
