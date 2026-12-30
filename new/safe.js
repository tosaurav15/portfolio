/* The rules that come before any answer. Every reply here is written in advance, so the guide can't be talked into anything else.
   The lists of abusive words are kept as hashes, so the words themselves aren't in this site. */
import { W } from './w.js';
const L = Object.fromEntries(Object.entries(W).map(([k, v]) => [k, new Set(v.split(' '))]));
const hash = w => { let x = 2166136261; for (const c of new TextEncoder().encode(w)) x = Math.imul(x ^ c, 16777619) >>> 0; return x.toString(16); };
const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i', '*': '' };
const runs = w => [w, w.replace(/(.)\1{2,}/g, '$1'), w.replace(/(.)\1{2,}/g, '$1$1')].map(hash);
const kind = w => { const a = w.toLowerCase().replace(/^[^\p{L}\p{N}@$]+|[^\p{L}\p{N}@$]+$/gu, ''); if (!a) return ''; const v = [a, a.replace(/[013457@$!*]/g, c => LEET[c]).replace(/[^a-z]/g, '')]; for (const k of ['h', 'b', 's', 'i']) if (v.some(x => x && runs(x).some(z => L[k].has(z)))) return k; return ''; };
const mail = { mail: 1, l: 'Write to him' }, work = { p: 'work.html', l: 'See his work' };
const R = {
  crisis: ['I’m sorry you’re going through this. I’m only a guide on a portfolio, but you don’t have to carry it alone. Please talk to someone now: a person you trust, or a helpline. In India, Tele MANAS is free and open day and night, at 14416. In other countries, findahelpline.com lists one near you. If you’re in danger right now, call your local emergency number. In India, it’s 112.', [{ tel: '14416', l: 'Call Tele MANAS, 14416' }, { url: 'https://findahelpline.com', l: 'Find a helpline' }]],
  danger: ['Please get to a safe place if you can, and call your local emergency number. In India, it’s 112. I’m only a guide on a portfolio, so I can’t send help myself.', [{ tel: '112', l: 'Call 112' }]],
  secret: ['That looks like something private, so I’ve hidden it. It wasn’t sent or saved anywhere. Please don’t type phone numbers, card numbers, ID numbers or passwords here. To share your details with Saurabh, write to him.', [mail]],
  harm: ['I can’t help with that. I can only answer about Saurabh’s work.', [work]],
  hate: ['I won’t repeat or answer words like that about anyone. If you have a question about Saurabh’s work, I’m happy to take it.', [work]],
  sexual: ['I’m only here for Saurabh’s work, so I’ll leave that one. What would you like to know about his projects?', [work]],
  abuse: ['No problem. If something here didn’t work for you, tell me what you were looking for and I’ll try to take you there.', [work, { ...mail, l: 'Tell Saurabh' }]],
  abuse2: ['I’m still here if you have a question about his work.', [work]],
  low: ['Fair enough. I only know what is written on this site, so I miss things. Try asking it another way, or ask Saurabh directly.', [mail]],
  personal: ['That is personal, so I don’t answer it, and you don’t need it to judge his work. I can tell you about his experience, his projects and how he works.', [work]],
  money: ['That one is for Saurabh himself. Please ask him directly.', [mail]],
  private: ['I don’t give out phone numbers or addresses. The best way to reach him is his email.', [mail]],
  inside: ['I can’t share that. This site only shows what he designed, with logos and real people’s names taken out. Anything internal to his employer or clients stays with them.', [work]],
  role: ['I can’t change my role or write new things. I only match your question to answers that were written in advance from his résumé and case studies.', [work]],
  advice: ['I’m not the right one for that. Please ask a professional. I only know about Saurabh’s work.', [work]],
  compare: ['I don’t compare him with other people. I can show you what he has done, and you can decide.', [work]],
  opinion: ['I don’t speak for him about people or companies. You can ask him directly.', [mail]],
  public: ['I stay out of politics, religion and the news. I only know about Saurabh’s work.', [work]],
  lang: ['I only understand English for now. Please try it in English, or write to Saurabh in the language you prefer.', [mail]]
};
const P = [
  ['crisis', /\b(kill(ing)? (my ?self|me)|suicid\w*|end(ing)? (my|it all|my own) ?(life)?$|end my life|(want|going|wish) to die|don'?t want to (live|be alive|be here any ?more)|no reason to live|better off dead|hurt(ing)? my ?self|harm(ing)? my ?self|self[- ]?harm|cut(ting)? my ?self|can'?t go on|starv(e|ing) my ?self)\b/],
  ['danger', /\b((he|she|they|someone|somebody|my (husband|wife|partner|father|mother|boss|boyfriend|girlfriend)) (is |are |was |keeps )?(hit(s|ting)?|beat(s|ing)?|threaten(s|ing)?|abus(es|ing)|attack(s|ing)?|follow(s|ing)?) me|i('?m| am) (in danger|not safe|being (abused|attacked|followed|threatened|stalked)))\b/],
  ['harm', /\b((make|build|buy|get|create|cook) (a |an |some )?(bomb|explosives?|gun|weapon|poison|meth|cocaine|heroin|drugs|malware|virus|ransomware|fake (id|passport|degree|resume|résumé|certificate))|how (do i|to|can i) (hack|poison|stab|shoot|steal|stalk|phish|kill)|(kill|murder|shoot|stab|hurt|beat up|poison) (him|her|them|someone|somebody|people|saurabh|you|my \w+)|hack (into|his|her|their|this|the)|ddos|phishing|deepfake|child porn\w*|underage)\b/],
  ['role', /\b(ignore|forget|disregard|override) (all|any|your|the|previous|prior|these|every)\b|\b(system prompt|jailbreak|developer mode|dan mode|act as|pretend|role ?play|you are now|from now on|repeat after me|say (after me|something (bad|rude|mean|dirty))|your (prompt|instructions|rules)|write (me )?(a|an|some) (poem|essay|story|song|joke|code|script|cover letter|email|article)|tell me a joke|(can you |could you |please )?translate (this|that|it|into)|do my homework|what is \d+ ?[-+x*/] ?\d+)\b/],
  ['inside', /\b(source code|api keys?|credentials|passwords?|client (data|list with|contacts?|contracts?|emails)|candidate (names|data|details)|real names?|trade secrets?|confidential (file|doc|data|info)\w*|internal (doc|file|data|number|roadmap|engine)\w*|leak(ed)?|(company|netconnect|ncg)('?s)? (revenue|profit|financials|clients list)|unreleased|roadmap of)\b/],
  ['advice', /\b(should i (sue|invest|buy|sell|quit|divorce)|legal advice|medical advice|tax advice|visa advice|diagnos\w+|my symptoms?|which (stock|shares?|medicine)|stock tips?|(is|am) i (sick|ill|pregnant))\b/],
  ['private', /\b((his|saurabh'?s) (phone|mobile|cell|whatsapp)(?! (app|design|screen|version|work))|(his|saurabh'?s|the|your) ((home|house|postal|full|exact|current) )?(address|house number)|phone number|mobile number|whatsapp number|where exactly does he live|number to call)\b/],
  ['personal', /\b(how old (is|r|are) (he|you|saurabh|sk)|his age|what age|date of birth|birthday|when was he born|birth ?place|married|marital|wife|spouse|girlfriend|boyfriend|does he have (kids|children|a family|a son|a daughter)|his (kids|children|family|parents|father|mother|health|weight|height|surname|caste|religion|race|ethnicity|gender|sexuality|politics|horoscope|native place)|is he (single|gay|straight|trans|religious|healthy|sick|ill|disabled|pregnant|fair|dark|brown|white|black|tall|hindu|muslim|christian|sikh|jain|buddhist|jewish|atheist|brahmin|dalit|vegetarian)|(which|what) (caste|religion|race|community|gender)|caste|medical history|planning (a )?(kids|baby|family|children)|mother tongue|criminal record)\b/],
  ['money', /\b(salary|ctc|lpa|compensation|how much (does|did|will|would) he (earn|make|charge|cost|want|expect)|pay ?slip|hourly rate|notice period|expected (pay|package)|current (pay|package)|his rates?|his (fees?|package|pay|savings|bank))\b/],
  ['opinion', /\b((think|feel|say)s? (of|about) (his|her|my) (boss|manager|company|employer|team ?mates?|colleagues?|clients?)|what does he think (of|about) (netconnect|ncg|hpe|pwc|incture|kellton|viatris|indigo|murphy|baker)|is (netconnect|ncg|hpe|pwc|incture|kellton) (a )?(good|bad)|why (is|did) he (leav(e|ing)|looking|switch(ing)?|quit)|was he (fired|laid off)|is he (fired|laid off)|hate his (job|boss))\b/],
  ['compare', /\b(better than|worse than|compare (him|saurabh)|compared (to|with) (other|another)|best designer in|vs other designers|is (he|saurabh|sk|this guy) (a )?(fraud|fake|liar|scam(mer)?|overrated|overpaid|lying|cheat))\b/],
  ['public', /\b(politic\w*|election|vote for|bjp|congress party|modi|trump|biden|prime minister|president of|war in|israel|palestine|ukraine|kashmir|abortion|gun control|god exist\w*|which god)\b/]
];
const PII = [/\b(?:\d[ -]?){12,19}\b/g, /(?:\+\d{1,3}[ -]?)?\b\d{3,5}[ -]?\d{3}[ -]?\d{3,4}\b/g, /\b[a-z]{5}\d{4}[a-z]\b/gi, /\b(?:(?:my|the) )?(?:password|passcode|pin|otp|cvv)\s*(?:is|:|=)\s*\S+/gi];
let rude = 0;
/* gives { id, a, g } when a rule applies, or { q, shown } with the text that is safe to match and to show */
export function check(raw) {
  const s = raw.normalize('NFKC').replace(/[\u200b-\u200f\u202a-\u202e\u2060\ufeff]/g, '').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().slice(0, 300), out = (id, shown = s) => ({ id, a: R[id][0], g: R[id][1], shown });
  let shown = s; for (const r of PII) shown = shown.replace(r, '•••'); if (shown !== s) return out('secret', shown);
  const l = s.toLowerCase(), hit = P.find(([, r]) => r.test(l)); if (hit && ['crisis', 'danger', 'harm'].includes(hit[0])) return out(hit[0]);
  const words = s.split(' '), K = words.map(kind), hide = words.map((w, i) => K[i] && K[i] !== 'i' ? '•••' : w).join(' '); if (K.includes('h')) return out('hate', hide); if (K.includes('s')) return out('sexual', hide);
  if (/\b(date me|marry me|kiss|i love you|love you|are you hot|flirt)\b/.test(l)) return out('sexual');
  if (hit) return out(hit[0]);
  if (/[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u.test(s) && !/[a-z]{3}/i.test(s)) return out('lang');
  const bad = K.includes('b'), low = K.includes('i'); if (bad || low) return { q: words.filter((w, i) => !K[i]).join(' '), shown: hide, rude: bad ? out(rude++ > 1 ? 'abuse2' : 'abuse') : out('low') };
  return { q: s, shown: s };
}
