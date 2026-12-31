/* English words to sounds, for the light reading voices (voice-worker.js). Our own, so the app needs nothing with a license the
   App Store can't take: the dictionary (words.gz) comes from misaki (Apache 2.0) and, for names, the CMU dictionary (BSD), and rules learned from it guess the rest.
   Sounds are written the way the voice learned them (IPA, with ˈ and ˌ for stress). Works on its own in a browser, worker or Node. */
let DICT = new Map(), RULES = new Map();
export function loadWords(text) {
  const [a, b] = text.split('\n\n'); DICT = new Map(); RULES = new Map();
  for (const l of a.split('\n')) { const i = l.indexOf('\t'); DICT.set(l.slice(0, i), l.slice(i + 1)); }
  for (const l of b.split('\n')) { const i = l.indexOf('\t'); RULES.set(l.slice(0, i), l.slice(i + 1)); }
}
const obj = s => new Map(s.trim().split(/\s+/).map(x => x.split('=')));
// little words, the way they're said inside a sentence
const WEAK = obj(`and=ænd the=ðə i=aɪ to=tə a=ɐ an=ɐn he=hiː of=ʌv was=wʌz it=ɪt in=ɪn his=hɪz that=ðæt my=maɪ me=mˌiː as=æz with=wɪð is=ɪz had=hæd her=hɜː at=æt we=wiː but=bˌʌt all=ˈɔːl him=hˌɪm you=juː for=fɔːɹ not=nˌɑːt so=sˌoʊ she=ʃiː be=biː they=ðeɪ were=wɜː on=ˌɔn this=ðɪs when=wɛn then=ðˈɛn have=hæv up=ˌʌp them=ðˌɛm could=kʊd from=fɹʌm by=baɪ into=ˌɪntʊ are=ɑːɹ if=ɪf now=nˈaʊ or=ɔːɹ what=wʌt no=nˈoʊ will=wɪl one=wˈʌn down=dˌaʊn there=ðɛɹ us=ˌʌs out=ˈaʊt some=sˌʌm our=ˌaʊɚ must=mˈʌst over=ˌoʊvɚ would=wʊd which=wˌɪtʃ before=bᵻfˌɔːɹ their=ðɛɹ can=kæn went=wɛnt go=ɡˌoʊ do=dˈuː may=mˈeɪ about=ɐbˌaʊt your=jʊɹ through=θɹuː how=hˌaʊ has=hæz upon=əpˌɑːn where=wˌɛɹ though=ðˌoʊ than=ðæn off=ˈɔf got=ɡɑːt who=hˌuː any=ˌɛni these=ðiːz those=ðoʊz its=ɪts should=ʃˌʊd might=mˌaɪt shall=ʃˌæl without=wɪðˌaʊt under=ˌʌndɚ been=bˌɪn am=æm while=wˌaɪl every=ˈɛvɹi gone=ɡˈɔn long=lˈɔŋ poor=pˈʊɹ says=sˈɛz o=ˈoʊ oh=ˈoʊ`);
// names and foreign words from the free books that the rules get wrong
const NAMES = obj(`valjean=vælʒˈɑːn cosette=koʊzˈɛt marius=mˈæɹiəs javert=ʒəvˈɛɹ thénardier=teɪnˌɑːɹdiˈeɪ thenardier=teɪnˌɑːɹdiˈeɪ fantine=fɑːntˈiːn gavroche=ɡævɹˈoʊʃ d'artagnan=dɑːɹtˈænjən athos=ˈæθoʊs porthos=pˈɔːɹθoʊs aramis=ˈæɹəmˌɪs milady=mɪlˈeɪdi quixote=kiːhˈoʊtiː sancho=sˈæntʃoʊ panza=pˈænzə dulcinea=dˌʌlsɪnˈeɪə rocinante=ɹˌoʊsɪnˈænteɪ dantès=dɑːntˈɛs dantes=dɑːntˈɛs villefort=vˈiːlfɔːɹ danglars=dɑːŋɡlˈɑːɹ caderousse=kˌædəɹˈuːs mercédès=mˌɛɹsədˈɛs cristo=kɹˈɪstoʊ morrel=mɚɹˈɛl raskolnikov=ɹæskˈɔlnɪkˌɔːf alyosha=ˌæliˈoʊʃə mitya=mˈɪtjə dmitri=dᵻmˈiːtɹi ivan=ˈaɪvən fyodor=fjˈoʊdɔːɹ grushenka=ɡɹuːʃˈɛŋkə katerina=kˌætɚɹˈiːnə karamazov=kˌæɹəmˈɑːzɔːf vronsky=vɹˈɑːnski karenina=kəɹˈɛnɪnə levin=lˈɛvɪn alexey=əlˈɛksi stepan=stɛpˈɑːn alexandrovitch=ˌælɪɡzˈændɹəvɪtʃ arkadyevitch=ɑːɹkˈɑːdjəvɪtʃ ivanovna=ivˈɑːnəvnə petrovitch=pətɹˈoʊvɪtʃ passepartout=pˌæspɑːɹtˈuː phileas=fˈɪliəs fogg=fˈɑːɡ hermione=hɚmˈaɪəni heathcliff=hˈiːθklɪf heidi=hˈaɪdi marilla=məɹˈɪlə peggotty=pˈɛɡəɾi micawber=mɪkˈɔːbɚ traddles=tɹˈædəlz halcombe=hˈɔːlkəm rochester=ɹˈɑːtʃɛstɚ moreau=mɔːɹˈoʊ pinocchio=pɪnˈoʊkioʊ geppetto=dʒəpˈɛɾoʊ munchausen=mˈʌntʃaʊzən scaramouche=skˈæɹəmˌuːʃ zenda=zˈɛndə queequeg=kwˈiːkwɛɡ ishmael=ˈɪʃmeɪl ahab=ˈeɪhæb pequod=pˈiːkwɑːd starbuck=stˈɑːɹbʌk syme=sˈaɪm tiberius=taɪbˈɪɹiəs cthulhu=kəθˈuːluː arkham=ˈɑːɹkəm d'urberville=dˈɜːbɚvˌɪl d'urbervilles=dˈɜːbɚvˌɪlz bennet=bˈɛnɪt bingley=bˈɪŋli andré=ɑːndɹˈeɪ señor=seɪnjˈɔːɹ señora=seɪnjˈɔːɹə monsieur=məsjˈɜː madame=mədˈɑːm mademoiselle=mˌædəmwəzˈɛl m'sieur=məsjˈɜː de=də le=lə la=lɑː du=duː des=deɪ von=vɑːn van=væn et=ɛt jo=dʒˈoʊ warn't=wˈɔːɹnt tis=tˈɪz 'tis=tˈɪz 'twas=twˈʌz twas=twˈʌz 'em=əm gatsby=ɡˈætsbi drakula=dɹˈækjʊlə hyde=hˈaɪd utterson=ˈʌɾɚsən lanyon=lˈænjən telemachus=təlˈɛməkəs ulysses=juːlˈɪsiːz achilles=əkˈɪliːz penelope=pənˈɛləpi laurie=lˈɔːɹi laozi=lˌaʊdzˈʌ helsing=hˈɛlsɪŋ tolkien=tˈoʊlkiːn
 bonacieux=bˌɑːnəsjˈuː alexandrovna=ˌælɪɡzˈændɹəvnə smerdyakov=smˌɛɹdjəkˈɔːf pyotr=pjˈoʊtɚ razumihin=ɹəzˈuːmɪhɪn chauvelin=ʃˈoʊvəlæn dounia=dˈuːnjə curdie=kˈɜːdi dickon=dˈɪkən fauchelevent=fˌoʊʃləvˈɑːn cavor=kˈeɪvɔːɹ enjolras=ˌɑːnʒoʊlɹˈɑːs kolya=kˈoʊljə debray=dəbɹˈeɪ mowgli=mˈaʊɡli porfiry=pɔːɹfˈɪɹi svidrigaïlov=svˌɪdɹɪɡˈaɪlɔːf verinder=vˈɛɹɪndɚ d'arnot=dɑːɹnˈoʊ d'azyr=dæzˈɪɹ dejah=dˈeɪʒə thoris=θˈɔːɹɪs courfeyrac=kˌʊɹfeɪɹˈæk laertes=leɪˈɜːɾiːz bertuccio=bɛɹtˈuːtʃioʊ jondrette=ʒɑːndɹˈɛt heep=hˈiːp trenor=tɹˈɛnɚ comte=kˈoʊmt comtesse=koʊmtˈɛs spenlow=spˈɛnloʊ moncharmin=mˌɑːnʃɑːɹmˈæn aouda=aʊˈuːdə livres=lˈiːvɹəz rodya=ɹˈoʊdjə pulcheria=pʊlkˈɛɹiə darya=dˈɑːɹjə d'avrigny=dˌævɹiːnjˈiː kercadiou=kˌɛɹkɑːdjˈuː sviazhsky=svjˈɑːʃski avdotya=əvdˈoʊtjə daaé=daɪˈeɪ mas'r=mˈæsɚ seryozha=sɛɹjˈoʊʒə infadoos=ˌɪnfədˈuːz romanovna=ɹoʊmˈɑːnəvnə chagny=ʃˈɑːnji oblonsky=əblˈɑːnski veslovsky=vəslˈɔfski strelsau=stɹˈɛlzaʊ dieu=djˈɜː petrovna=pətɹˈoʊvnə esmeralda=ˌɛzmɚɹˈældə parfenovitch=pɑːɹfˈɛnəvɪtʃ giry=ʒˈɪɹi ilyitch=ˈɪlɪtʃ mabeuf=məbˈɜːf procureur=pɹˌɑːkjʊɹˈɜː barrois=bæɹwˈɑː zossima=zˈɔsɪmə zossimov=zˈɔsɪmɔːf nastasya=nəstˈɑːsjə zametov=zəmˈeɪtɔːf épinay=ˈeɪpɪnˌeɪ luscinda=luːsˈɪndə toomai=tˈuːmaɪ ratignolle=ɹˈætɪnjˌoʊl hohlakov=hˈoʊləkɔːf sofya=sˈoʊfjə éponine=ˈeɪpənˌiːn bhaer=bˈɛɹ montfermeil=mˌɑːnfɚmˈeɪ amadís=ˈæmədiːs climène=klɪmˈɛn miüsov=mjˈuːsɔːf montreuil=mɑːntɹˈɔɪ agafea=ˌæɡəfˈiːə leandre=leɪˈɑːndɹə lebeziatnikov=ləbˌɛzjˈætnɪkɔːf peleg=pˈiːlɛɡ katavasov=kˌætəvˈɑːsɔːf kalganov=kælɡˈɑːnɔːf païssy=paɪˈiːsi umbopa=ʌmbˈoʊpə semyonovna=sɛmjˈoʊnəvnə tholomyès=tˌɑːləmjˈɛs houyhnhnm=hwˈɪnəm houyhnhnms=hwˈɪnəmz stiva=stˈiːvə mihalovna=mɪhˈaɪləvnə akela=əkˈeɪlə mokroe=mˈoʊkɹɔɪ arobin=ˈæɹəbɪn mousqueton=mˌuːskətˈoʊn golenishtchev=ɡˌoʊlənˈiːʃtʃɛf coquenard=kˌoʊkənˈɑːɹ arsène=ɑːɹsˈɛn eumaeus=juːmˈiːəs zodanga=zoʊdˈæŋɡə tashtego=tæʃtˈiːɡoʊ arkadyevna=ɑːɹkˈɑːdjəvnə smurov=smˈʊɹɔːf jeddak=dʒˈɛdæk fetyukovitch=fɛtjˈuːkəvɪtʃ dmitrievitch=dmˈiːtɹiəvɪtʃ babet=bæbˈeɪ quatermain=kwˈɔːɹɾɚmˌeɪn daroga=dəɹˈoʊɡə gogol=ɡˈoʊɡəl karenin=kəɹˈɛnɪn ippolit=ˌɪpəlˈiːt jacopo=jˈɑːkəpoʊ kostya=kˈoʊstjə 'twere=twˈɜː twere=twˈɜː hain't=hˈeɪnt ain't=ˈeɪnt marmee=mˈɑːɹmi agrafena=ˌæɡɹəfˈeɪnə raoul=ɹɑːˈuːl morcerf=mɔːɹsˈɛɹf abbé=æbˈeɪ d'artagnan=dɑːɹtˈænjən tréville=tɹeɪvˈiːl fyodorovitch=fjˈoʊdəɹəvɪtʃ ivanovitch=ɪvˈɑːnəvɪtʃ pavlovitch=pˈɑːvləvɪtʃ sergey=sɛɹɡˈeɪ percival=pˈɜːsɪvəl grimaud=ɡɹɪmˈoʊ philippe=fɪlˈiːp eugénie=juːʒeɪnˈiː adèle=ədˈɛl marya=mˈɑːɹjə gillenormand=ʒˌiːjənɔːɹmˈɑːn grigory=ɡɹɪɡˈɔːɹi lizaveta=lˌiːzəvˈɛtə levi=lˈiːvaɪ epps=ˈɛps keogh=kjˈoʊ jacques=ʒˈɑːk louise=luːˈiːz pontmercy=pˌɑːnmɛɹsˈiː katya=kˈɑːtjə doña=dˈoʊnjə pedro=pˈeɪdɹoʊ bossuet=bˌɔːsweɪ mercutio=mɚkjˈuːʃioʊ duc=dˈuːk sainte=sˈænt procurator=pɹˈɑːkjɚɹˌeɪɾɚ ay=ˈaɪ aye=ˈaɪ ch=tʃ yds=jˈɑːɹdz viz=nˈeɪmli bade=bˈæd ere=ˈɛɹ thou=ðˈaʊ thee=ðˈiː thy=ðˈaɪ thine=ðˈaɪn hath=hˈæθ doth=dˈʌθ`);
const ABBR = obj(`mr=mister mrs=missus ms=miz dr=doctor st=saint prof=professor capt=captain col=colonel gen=general lieut=lieutenant lt=lieutenant sgt=sergeant rev=reverend hon=honorable messrs=messers mme=madame mlle=mademoiselle jr=junior sr=senior esq=esquire vs=versus etc=etcetera vol=volume ch=chapter no=number lb=pound lbs=pounds oz=ounces ft=feet`);
NAMES.set('missus', 'mˈɪsɪz'); NAMES.set('miz', 'mˈɪz'); NAMES.set('messers', 'mˈɛsɚz'); NAMES.set('etcetera', 'ɛtsˈɛtɚɹə');
const LET = obj(`a=ˈeɪ b=bˈiː c=sˈiː d=dˈiː e=ˈiː f=ˈɛf g=dʒˈiː h=ˈeɪtʃ i=ˈaɪ j=dʒˈeɪ k=kˈeɪ l=ˈɛl m=ˈɛm n=ˈɛn o=ˈoʊ p=pˈiː q=kjˈuː r=ˈɑːɹ s=ˈɛs t=tˈiː u=jˈuː v=vˈiː w=dˈʌbəljˌuː x=ˈɛks y=wˈaɪ z=zˈiː`);

/* ---------- one word ---------- */
const VOW = /[aeiouɑɔæɛɪʊʌɜəɐɚᵻ]/;
const plural = p => p + (/(s|z|ʃ|ʒ)$/.test(p) ? 'ᵻz' : /[ptkfθ]$/.test(p) ? 's' : 'z');
const soft = p => /[aeiouɑɔæɛɪʊʌɜəɹ]ː?t$/.test(p) ? p.slice(0, -1) + 'ɾ' : p.replace(/ɚ$/, 'ɚɹ');   // (a t between vowels: waited, writer)
const past = p => /t$/.test(p) ? soft(p) + 'ᵻd' : p + (/[td]$/.test(p) ? 'ᵻd' : /[pkfθsʃ]$/.test(p) ? 't' : 'd');
const has = w => NAMES.get(w) || DICT.get(w);
function stem(w, tail) { const b = w.slice(0, -tail); if (/([aeiou][bcdfgklmnprstvz]|th|dg|ng|rg|[nr][cs])$/.test(b) && !/[aeiou]{2}.$/.test(b) && has(b + 'e')) return has(b + 'e'); return has(b) || has(b + 'e') || (/([bdfgklmnprtvz])\1$/.test(b) && has(b.slice(0, -1))) || (b.endsWith('i') && has(b.slice(0, -1) + 'y')) || null; }
export let guessed = null; export const watch = () => (guessed = new Set());
function guess(w) {
  if (guessed) guessed.add(w);
  const CT = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3], [3, 3], [3, 4], [4, 4], [5, 5]], s = '#####' + w + '#####', O = [];
  for (let i = 5; i < s.length - 5; i++) { let x = ''; for (let q = 9; q >= 0; q--) { const v = RULES.get(s.slice(i - CT[q][0], i) + '|' + s.slice(i, i + CT[q][1] + 1)); if (v !== undefined) { x = v; break; } } O.push(x); }
  if (!O.some(x => x.includes('ˈ'))) {   // nothing came out stressed: pick the likely syllable, and say that letter the way it's said with stress
    let v = O.map((x, i) => VOW.test(x) ? i : -1).filter(i => i >= 0); if (!v.length) v = [...w].map((c, i) => /[aeiouy]/.test(c) ? i : -1).filter(i => i >= 0).slice(0, 1);
    if (v.length) { const k = v.length > 1 && /[aoi]$/.test(w) ? v[v.length - 2] : v.length > 2 ? v[v.length - 3] : v[0]; for (const [l, r] of [[1, 2], [0, 2], [1, 1], [0, 1], [0, 0]]) { const x = RULES.get('~' + s.slice(k + 5 - l, k + 5) + '|' + s.slice(k + 5, k + 6 + r)); if (x !== undefined) { O[k] = x; break; } } }
  }
  // a vowel between two consonants is never silent, bar an e at the end
  [...w].forEach((c, i) => { if (!O[i] && /[aeiouy]/.test(c) && /[^aeiouy]/.test(w[i - 1] || '#') && /[^aeiouy]/.test(w[i + 1] || 'a') && !/^e[sd]$/.test(w.slice(i))) O[i] = c === 'o' && i < 3 ? 'ɑː' : 'ə'; });
  const o = O.join('').replace(/([bdfɡklmnpstvzʃθ])(ˈ|ˌ)?\1/g, '$2$1'), k = o.indexOf('ˈ'); return k >= 0 ? o.slice(0, k + 1) + o.slice(k + 1).replace(/ˈ/g, '') : o;
}
const memo = new Map();
export function word(w) {
  let p = memo.get(w); if (p === undefined) { p = find(w); if (memo.size > 40000) memo.clear(); memo.set(w, p); } return p;
}
function find(w) {
  let p = has(w), m; if (p) return p;
  if ((m = /^(.+?)'s$/.exec(w))) return plural(word(m[1])); if ((m = /^(.+s)'$/.exec(w))) return word(m[1]);
  if ((m = /^(.+?)'(ll|d|ve|re|m)$/.exec(w))) return word(m[1]) + { ll: 'əl', d: 'd', ve: 'v', re: 'ɚ', m: 'm' }[m[2]];
  if ((m = /^(.+)n't$/.exec(w))) return word(m[1]) + 'ənt'; if ((m = /^(.+in)'$/.exec(w)) && has(m[1] + 'g')) return has(m[1] + 'g').replace(/ŋ$/, 'n');
  if (/'/.test(w)) return word(w.replace(/'/g, '')) || '';
  const plain = w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/[^a-z]/g, ''); if (plain !== w) return plain ? word(plain) : '';
  if (w.length > 3) {
    if (/ies$/.test(w) && (p = has(w.slice(0, -3) + 'y'))) return plural(p);
    if (/es$/.test(w) && (p = has(w.slice(0, -2))) && /(s|z|ʃ|ʒ)$/.test(p)) return plural(p);
    if (/[^s]s$/.test(w) && (p = has(w.slice(0, -1)))) return plural(p);
    if (/ed$/.test(w) && (p = stem(w, 2))) return past(p);
    if (/ing$/.test(w) && (p = stem(w, 3))) return soft(p) + 'ɪŋ';
    if (/ings$/.test(w) && (p = stem(w, 4))) return soft(p) + 'ɪŋz';
    if (/er$/.test(w) && (p = stem(w, 2))) return soft(p) + 'ɚ'; if (/ers$/.test(w) && (p = stem(w, 3))) return soft(p) + 'ɚz';
    if (/est$/.test(w) && (p = stem(w, 3))) return soft(p) + 'ɪst';
    for (const [e, s] of [['fully', 'fəli'], ['ness', 'nəs'], ['less', 'ləs'], ['ful', 'fəl'], ['ly', 'li'], ['ment', 'mənt'], ['like', 'lˌaɪk'], ['ish', 'ɪʃ'], ['wards', 'wɚdz'], ['ward', 'wɚd']]) if (w.endsWith(e) && (p = has(w.slice(0, -e.length)) || (w.slice(-e.length - 1)[0] === 'i' && has(w.slice(0, -e.length - 1) + 'y')))) return p + s;
    for (const [e, s] of [['un', 'ʌn'], ['re', 'ɹiː'], ['over', 'ˌoʊvɚ'], ['under', 'ˌʌndɚ'], ['non', 'nˌɑːn'], ['mis', 'mˌɪs'], ['out', 'ˌaʊt'], ['dis', 'dˌɪs']]) if (w.startsWith(e) && w.length > e.length + 3 && (p = has(w.slice(e.length)))) return s + p;
    // two words run together
    for (let i = w.length - 3; i >= 3; i--) { const a = has(w.slice(0, i)), b = has(w.slice(i)); if (a && b && w.length >= 7) return a + b.replace('ˈ', 'ˌ'); }
  }
  return guess(w);
}

/* ---------- numbers ---------- */
const ONE = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TEN = '  twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
export function num(n) {
  n = Math.floor(n); if (n < 20) return ONE[n]; if (n < 100) return TEN[n / 10 | 0] + (n % 10 ? ' ' + ONE[n % 10] : '');
  if (n < 1000) return ONE[n / 100 | 0] + ' hundred' + (n % 100 ? ' and ' + num(n % 100) : '');
  for (const [v, l] of [[1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']]) if (n >= v) return num(Math.floor(n / v)) + ' ' + l + (n % v ? (n % v < 100 ? ' and ' : ' ') + num(n % v) : ''); return '';
}
const year = n => n % 1000 < 10 && n >= 2000 && n < 2010 ? num(n) : n % 100 === 0 ? (n % 1000 === 0 ? num(n) : num(n / 100) + ' hundred') : num(n / 100) + (n % 100 < 10 ? ' oh ' : ' ') + num(n % 100);
const ORD = obj('one=first two=second three=third five=fifth eight=eighth nine=ninth twelve=twelfth');
const ordinal = n => num(n).replace(/[a-z]+$/, x => ORD.get(x) || (x.endsWith('y') ? x.slice(0, -1) + 'ieth' : x + 'th'));
const roman = s => { const V = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }; return [...s].reduce((n, c, i, a) => n + (V[c] < (V[a[i + 1]] || 0) ? -V[c] : V[c]), 0); };
const isRoman = s => /^(?=[IVXLC])(XC|XL|L?X{0,3}|C{1,3}(XC|XL|L?X{0,3})?)(IX|IV|V?I{0,3})$/.test(s);
// one written piece as words to say: ['nineteen', 'oh', 'five']
function spell(t, prev) {
  let m;
  if ((m = /^([$£€])([\d,]+)(?:\.(\d\d))?$/.exec(t))) { const n = +m[2].replace(/,/g, ''), u = { $: ['dollar', 'cents'], '£': ['pound', 'pence'], '€': ['euro', 'cents'] }[m[1]]; return (num(n) + ' ' + u[0] + (n === 1 ? '' : 's') + (+m[3] ? ' and ' + num(+m[3]) + ' ' + u[1] : '')).split(' '); }
  if ((m = /^(\d[\d,]*)(st|nd|rd|th)$/i.exec(t))) return ordinal(+m[1].replace(/,/g, '')).split(' ');
  if ((m = /^(\d{1,2}):(\d\d)$/.exec(t))) return (num(+m[1]) + (+m[2] ? (+m[2] < 10 ? ' oh ' : ' ') + num(+m[2]) : " o'clock")).split(' ');
  if ((m = /^(\d{3}0)s$/.exec(t))) return (year(+m[1]).replace(/y$/, 'ie') + 's').split(' ');
  if (/^\d{4}$/.test(t) && +t >= 1100 && +t < 2100) return year(+t).split(' ');
  if ((m = /^(\d[\d,]*)(?:\.(\d+))?(%?)$/.exec(t))) { const n = +m[1].replace(/,/g, ''); if (n < 1e15) return (num(n) + (m[2] ? ' point ' + [...m[2]].map(d => ONE[+d]).join(' ') : '') + (m[3] ? ' percent' : '')).split(' '); }
  if (/\d/.test(t)) return (t.match(/\d+|[A-Za-z]+/g) || []).flatMap(x => /\d/.test(x) ? (x.length > 6 ? [...x].map(d => ONE[+d]) : num(+x).split(' ')) : [x]);
  if (isRoman(t) && (t.length > 1 || /^(chapter|book|part|volume|act|scene|canto|section|letter)$/i.test(prev || '')) && !/^(MIX|DI|LI|MI|DIM|MILL|CIVIC|LIVID|CC|DC|CD|MD|MC|DVD|LCD)$/.test(t)) {
    const king = /^(henry|louis|charles|george|edward|william|james|richard|philip|pius|elizabeth|napoleon|alexander|peter|nicholas|frederick|francis|leo|john|mary)$/i.test(prev || ''), n = roman(t); return king ? ['the', ...ordinal(n).split(' ')] : num(n).split(' '); }
  return null;
}

/* ---------- a sentence ---------- */
// words spelled one way and said two
const PASTISH = /^(have|has|had|was|were|been|be|is|are|i've|he'd|she'd|i'd|they'd|we'd|you've|being|having|well)$/, TOISH = /^(to|will|would|can|could|shall|should|may|might|must|let|can't|cannot|didn't|don't|doesn't|did|do|does|won't|i'll|you'll|he'll|she'll|we'll|they'll|not|never|and)$/, THEISH = /^(the|a|an|my|his|her|their|our|your|its|this|that|no|some|of|every|in|with|high|strong|cold|north|south|east|west)$/;
function twoWays(w, prev, next) {
  switch (w) {
    case 'read': return PASTISH.test(prev) || /^(he|she|it|who)$/.test(prev) ? 'ɹˈɛd' : TOISH.test(prev) || /^(you|we|they)$/.test(prev) ? 'ɹˈiːd' : 'ɹˈɛd';
    case 'live': return THEISH.test(prev) && next && !/^(in|with|on|at|there|here|by|to|and|for|as|alone)$/.test(next) ? 'lˈaɪv' : 'lˈɪv';
    case 'lives': return THEISH.test(prev) || /^(whose|their|men's|two|many|three)$/.test(prev) ? 'lˈaɪvz' : 'lˈɪvz';
    case 'use': return THEISH.test(prev) || prev === 'of' ? 'jˈuːs' : 'jˈuːz';
    case 'used': return next === 'to' ? 'jˈuːst' : 'jˈuːzd';
    case 'close': return /^(to|upon|by|behind|beside|at|as|together|on|against)$/.test(next) && !TOISH.test(prev) || THEISH.test(prev) || /^(so|very|too|quite|came|drew|stood|kept)$/.test(prev) ? 'klˈoʊs' : 'klˈoʊz';
    case 'wind': return TOISH.test(prev) && prev !== 'and' ? 'wˈaɪnd' : 'wˈɪnd';
    case 'wound': return THEISH.test(prev) ? 'wˈuːnd' : /^(up|round|around|through|his|her|its|the)$/.test(next) ? 'wˈaʊnd' : 'wˈuːnd';
    case 'tear': return TOISH.test(prev) ? 'tˈɛɹ' : 'tˈɪɹ';
    case 'tears': return /^(he|she|it|that|which|who)$/.test(prev) ? 'tˈɛɹz' : 'tˈɪɹz';
    case 'lead': return /^(of|the|like|with|molten|as)$/.test(prev) && !/^(the|his|her|them|to|us|me|him|you|in)$/.test(next) ? 'lˈɛd' : 'lˈiːd';
    case 'bow': return TOISH.test(prev) || /^(low|deep|a|with|slight|made)$/.test(prev) ? 'bˈaʊ' : 'bˈoʊ';
    case 'row': return 'ɹˈoʊ'; case 'minute': return 'mˈɪnɪt'; case 'content': return THEISH.test(prev) ? 'kˈɑːntɛnt' : 'kəntˈɛnt';
    case 'object': return THEISH.test(prev) || /^(an|one|only|sole)$/.test(prev) ? 'ˈɑːbdʒɛkt' : 'əbdʒˈɛkt';
    case 'present': return TOISH.test(prev) && prev !== 'and' ? 'pɹᵻzˈɛnt' : 'pɹˈɛzənt'; case 'desert': return THEISH.test(prev) ? 'dˈɛzɚt' : 'dᵻzˈɜːt';
    case 'house': return TOISH.test(prev) && prev !== 'and' && prev !== 'to' ? 'hˈaʊz' : 'hˈaʊs'; case 'excuse': return THEISH.test(prev) ? 'ɛkskjˈuːs' : 'ɛkskjˈuːz';
    case 'that': return !next ? 'ðˈæt' : null; case 'august': return THEISH.test(prev) && next ? null : 'ˈɔːɡʌst';
  }
  return null;
}
const START = p => /^[ˈˌ]?[aeiouɑɔæɛɪʊʌɜəɐɚᵻ]/.test(p);
// text -> { ph: what the voice is given, at: [where a word starts in the text, where its sounds start in ph] for each word }
export function sounds(text) {
  const src = [...text.matchAll(/\S+/g)], bits = [], shout = text === text.toUpperCase();
  src.forEach((m, k) => {
    let t = m[0].normalize('NFC').replace(/[\u00ad\u2060\ufeff]/g, '').replace(/[‘’ʼ`]/g, "'").replace(/[“”«»„]/g, '"');
    const parts = t.split(/(—|–|--+|\.\.\.+|…|[()[\]{}"*_/\\|<>~^+=]|(?<=[A-Za-z])-(?=[A-Za-z]))/).filter(Boolean); let off = 0, here = 0;
    for (let q of parts) {
      here = m.index + off; off += q.length;
      if (/^(—|–|--+)$/.test(q)) { bits.push({ p: '—' }); continue; } if (/^(\.\.\.+|…)$/.test(q)) { bits.push({ p: '…' }); continue; }
      if (/^[()[\]{}]$/.test(q)) { bits.push({ p: ',' }); continue; } if (/^["*_/\\|<>~^+=-]$/.test(q)) continue;
      const mm = /^([^\p{L}\p{N}$£€']*)(.*?)([^\p{L}\p{N}%']*)$/u.exec(q); let core = mm[2], end = mm[3]; if (!core) { const e = /[.,;:!?]/.exec(q); if (e) bits.push({ p: e[0] }); continue; }
      core = core.replace(/^'+(?!(tis|twas|em|twere|twill|cause|til|bout)\b)/i, '').replace(/([^s])'+$/i, (x, a) => /in$/i.test(core.slice(0, -1)) ? x : a); if (!core) { continue; }
      const low = core.toLowerCase(), prev = bits.length && bits[bits.length - 1].w || '', dot = end[0] === '.'; let ws = null;
      if (core === '&') ws = ['and']; else if (/\d|^[IVXLC]+$/.test(core)) ws = spell(core, prev);
      if (!ws && dot && ABBR.has(low) && !(/^(no|ch|col|gen|hon|vol|ft|oz)$/.test(low) && !/^[\dA-Z]/.test(src[k + 1]?.[0] || '')) && !(low === 'no' && !/^\d/.test(src[k + 1]?.[0] || ''))) { ws = [ABBR.get(low)]; end = end.slice(1); if (low === 'etc' && k === src.length - 1) end = '.' + end; }
      if (!ws && ABBR.has(low) && (/^(mr|mrs|ms|dr|mme|mlle|capt|esq)$/.test(low) || core === 'St')) ws = [ABBR.get(low)];
      if (!ws && /^([A-Za-z]\.)+[A-Za-z]$/.test(core) && dot) { ws = core.split('.').map(c => '~' + c.toLowerCase()); if (k < src.length - 1) end = end.slice(1); }
      if (!ws && /^[A-Z]$/.test(core) && core !== 'I' && core !== 'O' && (dot || core !== 'A')) { ws = ['~' + low]; if (dot && k < src.length - 1) end = end.slice(1); }
      if (!ws && !shout && /^[A-Z]{2,4}$/.test(core) && !has(low)) ws = [...low].map(c => '~' + c);
      if (!ws) ws = [low];
      ws.forEach((w, n) => bits.push({ w: w.replace('~', ''), one: w[0] === '~', k: n ? undefined : here }));
      const e = /[.!?…]|[,;:]/.exec(end.replace(/["']/g, '')); if (/\?/.test(end)) bits.push({ p: '?' }); else if (/!/.test(end)) bits.push({ p: '!' }); else if (e) bits.push({ p: e[0] });
    }
  });
  const W = bits.filter(b => b.w);
  W.forEach((b, i) => { const pv = W[i - 1]?.w || '', nx = W[i + 1]?.w || ''; b.s = b.one ? LET.get(b.w) : twoWays(b.w, pv, nx) || WEAK.get(b.w) || word(b.w); });
  W.forEach((b, i) => { const n = W[i + 1], v = n && START(n.s); if (b.one) return; if (b.w === 'the' && v) b.s = 'ðɪ'; else if (b.w === 'to' && v) b.s = 'tʊ'; else if (b.w === 'a' && !n) b.s = 'ˈeɪ'; else if (v && /ɜː$/.test(b.s) && bits[bits.indexOf(b) + 1] === n) b.s += 'ɹ'; });
  let ph = ''; const at = []; let lastP = true;
  for (const b of bits) { if (b.p) { if (!lastP) { ph += b.p; lastP = true; } else if (/[.!?]$/.test(b.p) && /[,;:—…]$/.test(ph)) ph = ph.slice(0, -1) + b.p; continue; } if (!b.s) continue; if (ph) ph += ' '; if (b.k !== undefined) at.push([b.k, ph.length]); ph += b.s; lastP = false; }
  if (ph && !/[.!?…,;:—]$/.test(ph)) ph += '.';
  return { ph, at };
}
