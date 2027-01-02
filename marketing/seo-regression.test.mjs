// node --experimental-strip-types --test seo-regression.test.mjs
import test from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import Papa from 'papaparse';
import { fetchBlogPosts } from './lib/blog-api.ts';
import { marketingHref } from './lib/marketing-href.ts';
import { cents, compareCosts, articleCost, seoReturn } from './lib/seo-budget.ts';
import { periods, metrics } from './lib/seo-report.ts';
import { parseChecks, compareSearches, searchExample } from './lib/seo-competitors.ts';
import { marketLabel } from './lib/canada-rank.ts';

test('SEO ROI counts only additional sales at their contribution after variable costs', () => {
  const result = seoReturn("7800", "500", "200", "30");
  assert.deepEqual(result, { spend: 780000, margin: 30000, sales: 30, revenue: 1500000,
    contribution: 900000, net: 120000, breakEven: 26, roi: 120000 / 780000 });
  assert.equal(seoReturn("7800", "500", "200", "26").net, 0);
  assert.equal(seoReturn("7800,01", "500", "200", "26").breakEven, 27);
  assert.equal(seoReturn("7800.01", "500", "200", "26").net, -1);
  assert.equal(seoReturn("1.20", "0.30", "0.20", "12").breakEven, 12);
  assert.equal(seoReturn("100", "50", "0", "0").roi, -1);
  assert.equal(seoReturn("10", "20", "20", "5").breakEven, null);
  assert.equal(seoReturn("10", "20", "25", "5").breakEven, null);
  assert.equal(seoReturn("10", "20", "25", "5").net, -3500);
  assert.ok(Number.isSafeInteger(seoReturn("9999999.99","9999999.99","0","999999").net));
});

test('SEO ROI rejects invalid numbers without changing the units or rounding input', () => {
  for (const v of ["", "-2", "1e3", "$4", "1,200", "10.005", "10000000"]) {
    assert.equal(seoReturn(v, "500", "200", "1"), null);
    assert.equal(seoReturn("10", v, "200", "1"), null);
    assert.equal(seoReturn("10", "500", v, "1"), null);
  }
  for (const v of ["", "-2", "2.5", "1,000", "1000000", "1e2"])
    assert.equal(seoReturn("10", "30", "5", v), null);
  assert.equal(seoReturn("0", "500", "100", "10"), null);
  assert.equal(seoReturn("100", "0", "100", "10"), null);
});

test('Canadian SEO competitors count searches once per host and keep the best page', () => {
  const result = compareSearches(searchExample);
  assert.deepEqual(result.sites.slice(0,2).map(s=>[s.host,s.hits.length,s.firsts]), [
    ['seobility.net',3,2],['seositecheckup.com',3,1]
  ]);
  assert.equal(result.sites.length,5);
  const repeated=compareSearches('one | www.Example.ca/a | example.ca/b | en.example.ca\ntwo\texample.ca/c?t=private\tb.ca\tc.ca');
  assert.equal(repeated.sites[0].hits.length,2);
  assert.equal(repeated.sites[0].hits[0].page,'example.ca/a');
  assert.equal(repeated.sites[0].hits[1].page,'example.ca/c');
  assert.equal(repeated.sites.length,4);
  for (const value of ['one|a.ca|b.ca|c.ca','a|a.ca|b.ca|c.ca\n A |e.ca|f.ca|g.ca',
    'a|a.ca|b.ca|c.ca\nb|c.ca|b.ca', 'a|a.ca|b.ca|c.ca\nb|a.ca|a.ca|user@example.org',
    'a|a.ca|b.ca|c.ca\nb|a.ca|a.ca|javascript:alert(1)',searchExample.repeat(25)]) {
    assert.throws(()=>compareSearches(value));
  }
});

test('the actual rank checker text export round-trips for each market, with or without a matching page',()=>{
  const labels=markets.map(marketLabel);
  const sample={checked_domain:'a.ca',checked_at:'2026-12-28T13:34:15+00:00',keyword:'bikes',city:'Ottawa',
    found:true,position:1,matched_url:'https://a.ca/bikes',total_results:8,
    top3:['a.ca/bikes','b.ca','c.ca'].map((v,i)=>({position:i+1,url:'https://'+v}))};
  for(const city of markets) {
    const found=rankNote({...sample,city}).replaceAll('\n','\r\n');
    const missed=rankNote({...sample,city,keyword:'e-bikes',found:false,matched_url:'',position:null,
      top3:[...sample.top3.slice(1),{position:1,url:'https://d.ca'}].sort((a,b)=>a.position-b.position)});
    const data=parseChecks([found,missed],labels);
    assert.equal(data.market,marketLabel(city));
    assert.equal(compareSearches(data.text).sites[0].hits.length,2);
  }
  const first=rankNote(sample), next=rankNote({...sample,keyword:'repairs'});
  for (const bad of [next.replace('Ottawa','Toronto'), next.replace('2026-12-28','2026-11-28'),
      next.replace('#3 ','#2 '), next.replace('Ottawa','N/A'), next.replace('English','French'),next.split('\n').slice(0,-1).join('\n')]) {
    assert.throws(()=>parseChecks([first,bad],labels));
  }
});

test('a report uses two consecutive periods even across a leap day or a new year', () => {
  assert.deepEqual(periods('2024-03-05'), ['2024-01-10','2024-02-06','2024-02-07','2024-03-05']);
  assert.deepEqual(periods('2027-01-01'), ['2026-11-07','2026-12-04','2026-12-05','2027-01-01']);
  for (const date of ['','2024-02-31','not a date']) assert.throws(()=>periods(date));
});

test('a report distinguishes missing data, zero clicks and undefined CTR', () => {
  assert.deepEqual(metrics('0','0',''), {clicks:0, impressions:0, ctr:null, position:null});
  assert.deepEqual(metrics('0','230',''), {clicks:0, impressions:230, ctr:0, position:null});
  assert.deepEqual(metrics('50','1 000','7,2'), {clicks:50, impressions:1000, ctr:5, position:7.2});
  assert.equal(metrics('240','2\u202f000','5.2').ctr,12);
  for (const row of [['','20',''],['0','',''],['-2','4','4'],['5','4','2'],['0','0','8'],
    ['2','9','0'],['1','20','2,3,4'],['1','1e3',''],['0.4','500',''],['2','3 4','']]) {
    assert.throws(()=>metrics(...row));
  }
});

test('writing quotes compare one published article including time in CAD cents', () => {
  const quote = {unit:'word', price:'0,20', quantity:'1000', minutes:'30'};
  assert.deepEqual(articleCost(quote,'60'), {invoice:20000, time:3000, total:23000});
  assert.deepEqual(articleCost({...quote,unit:'month',price:'60',quantity:'4',minutes:'90'},'60'),
    {invoice:1500, time:9000, total:10500});
  assert.deepEqual(articleCost({...quote,unit:'hour',price:'45',quantity:'2,5',minutes:'0'},'0'),
    {invoice:11250, time:0, total:11250});
  assert.equal(articleCost({...quote,unit:'month',price:'80',quantity:'3'},'50').total,5167);
  assert.equal(articleCost({...quote,unit:'article',price:'250',quantity:''},'0').total,25000);
  for (const change of [{quantity:'0'},{quantity:'3,5'},{minutes:'-1'},{price:'1.2.3'},
      {minutes:''},{unit:'month',quantity:'0'},{unit:'hour',quantity:'0,00'},
      {unit:'month',quantity:'0.5'},{unit:'hour',quantity:'9999999'}, {price:'1e2'}]) {
    assert.equal(articleCost({...quote,...change},'80'),null);
  }
  assert.equal(articleCost(quote,''),null);
});
import { editions, reviewedLanding } from './lib/canada-landings.ts';
import { compareReports, downloadText, inView, parseReport } from './lib/rank-comparison.ts';
import { checkedHost, checkReport, actionPlan } from './lib/homepage-check.ts';
import { firstRepair, frenchChecks, auditReading, compareReadings, repairFor } from './lib/audit-lesson.ts';
import { markets, rankNote, rankSample } from './lib/canada-rank.ts';
import { keywordResult, keepPair, keywordNote } from './lib/keyword-review.ts';

test('A keyword comparison keeps two distinct expressions on the same site without guessing a missing rank', () => {
  const payload = {domain:'velo.ca',keyword:'vélo',overall_score:30,current_position:null,
    factors:[{score:0,evidence:'Absent des 10 premiers resultats'},{score:75},{score:30}],
    top_competitors:[{domain:'cycles.ca',position:1,title:'Atelier'}]};
  const a = keywordResult(payload,'velo.ca','Vélo');
  assert.ok(a);
  const b = keywordResult({...payload, keyword:'roues', current_position:7, overall_score:62,
    factors:[{score:64},{score:75}]} ,'velo.ca','roues');
  assert.ok(b);
  assert.deepEqual(keepPair([a], b), [a,b]);
  assert.deepEqual(keepPair([a,b], b), [a,b]);
  const c = {...b, keyword:'vélos rouges'};
  assert.deepEqual(keepPair([a,b], c), [b,c]);
  assert.deepEqual(keepPair([a,b], {...c,domain:'ailleurs.ca'}), [{...c,domain:'ailleurs.ca'}]);
  const note = keywordNote([a,b]);
  assert.match(note,/vélo.*30\/100.*non observé/);
  assert.match(note,/roues.*62\/100.*#7/);
  assert.match(note,/cycles.ca/);
  assert.doesNotMatch(note,/10 premiers|probabilité|undefined/);
  assert.equal(b.technical,null);
  assert.equal(keywordResult({...payload,factors:[{score:0},{score:51}]},'velo.ca','vélo'),null);
  const example = keywordResult({...payload,quick_wins:[{title:'Vérifier',description:'Le prix du service'}]},'velo.ca','vélo');
  assert.match(keywordNote([example]), /Piste à vérifier .*Le prix du service/);
});

test('Reject a wrong cache hit or empty and malformed search results', () => {
  const item = {domain:'velo.ca',keyword:'roues',overall_score:40,current_position:null,
    factors:[{score:0},{score:75}], top_competitors:[{domain:'other.ca',position:1}]};
  for (const override of [{domain:'other.ca'}, {keyword:'roués'}, {factors:[]}, {current_position:0},
    {overall_score:101}, {top_competitors:[]}, {top_competitors:[{position:0,domain:'other.ca'}]}]) {
    assert.equal(keywordResult({...item,...override}, 'velo.ca', 'roues'),null);
  }
});

test('Canadian rank snapshots preserve position gaps and only match the requested location and domain', () => {
  const row = {domain: 'shop.ca', url: 'https://www.shop.ca/repairs', position: 3, title: 'Bike repair'};
  const sample = {language: 'en', checked_domain: 'shop.ca', checked_at: '2026-12-28T13:10:00Z', city: 'Ottawa',
    keyword: 'bikes', total_results: 2, found: true, matched_url: row.url, position: 3, top3: [row]};
  const read = changes => rankSample({...sample, ...changes}, 'shop.ca', 'bikes', 'Ottawa');
  assert.equal(new Set(markets).size, 17);
  assert.match(rankNote(read({})), /shop.ca #3/);
  for (const change of [{city:'Canada'}, {language:'fr'}, {total_results:0}, {position:2}, {keyword:'other'},
    {matched_url:'https://other.ca/shop.ca'}, {top3:[row, row]}, {top3:[{...row,url:'javascript:alert(1)'}]}]) {
    assert.equal(read(change), null);
  }
  assert.match(rankNote(read({found:false, matched_url:'', position:null, top3:[]})), /absent from this sample/);
});

test('verified indexing edits survive stale CMS timestamps and respect later updates', async () => {
  const { editorialDate } = await import('./lib/editorial-dates.ts');
  for (const path of [
    '/blog/balise-canonique-rel-canonical-eviter-contenu-duplique',
    '/blog/robotstxt-le-fichier-qui-dit-a-google-ou-aller-et-ou-ne-pas-aller',
    '/blog/sitemap-xml-le-soumettre-a-google-sans-te-compliquer-la-vie',
  ]) {
    const revision = date => editorialDate(path, '2026-06-27', date);
    assert.equal(revision('2026-06-28T01:00:00Z'), '2026-12-29');
    assert.equal(revision('2026-07-26T11:43:35Z'), '2026-12-29');
    assert.equal(revision(null), '2026-12-29');
    assert.equal(revision('invalid'), '2026-12-29');
    assert.equal(revision('2026-12-29T17:00:00Z'), '2026-12-29');
    assert.equal(revision('2027-01-07T19:00:00Z'), '2027-01-07');
    assert.equal(editorialDate(path, '2027-01-03', '2026-12-29T17:00:00Z'), undefined);
  }
  assert.equal(editorialDate('/blog/other', '2026-06-27', '2026-12-29T17:00:00Z'), undefined);
});

test('only the revised diagnostic guides get a new editorial date', async () => {
  const { editorialDate } = await import('./lib/editorial-dates.ts');
  for (const path of [
    '/blog/audit-seo-automatique-ce-quun-scan-detecte-et-ce-quil-te-laisse-sur-les-bras',
    '/blog/audit-seo-gratuit-au-quebec-par-ou-commencer-sans-payer-un-sou',
    '/blog/faire-un-audit-seo-gratuit-de-ton-site-au-quebec-par-ou-commencer',
    '/blog/erreurs-seo-frequentes-pme-quebecoises-comment-les-corriger',
    '/blog/declin-de-contenu-seo-reperer-une-page-qui-decroche-avant-de-la-perdre',
    '/blog/cannibalisation-de-mots-cles-quand-tes-propres-pages-se-nuisent',
    '/blog/google-search-console-le-guide-du-debutant-pour-enfin-comprendre-tes-donnees',
    '/blog/seo-bilingue-au-quebec-le-hreflang-qui-evite-que-google-melange-tes-versions',
  ]) {
    assert.equal(editorialDate(path, '2026-07-01'), '2026-12-28');
    assert.equal(editorialDate(path, '2026-07-01', '2027-01-10T08:00:00Z'), '2027-01-10');
  }
  assert.equal(editorialDate('/blog/structure-des-url-ecrire-des-adresses-que-google-comprend', '2026-07-01'), undefined);
});

test('Canadian examples appear once on their intended article and retain a later CMS edit', async () => {
  const { withReadingNote } = await import('./lib/reading-notes.ts');
  const { editorialDate } = await import('./lib/editorial-dates.ts');
  const examples = [
    ["/blog/combien-de-temps-avant-que-ton-seo-donne-des-resultats", ["/tools/services-seo-canada#quotes"]],
    ["/blog/hreflang-pour-site-bilingue-au-canada-servir-la-bonne-langue-a-google", ["/tools/services-seo-canada","/tools/seo-services-canada"]],
    ["/blog/migrer-ton-site-web-sans-perdre-ton-referencement-le-guide-etape-par-etape", ["/tools/seo-services-canada#request"]],
    ["/blog/optimiser-tes-balises-title-et-meta-description-sans-te-compliquer-la-vie", ["/seo#atelier"]],
    ["/blog/sous-domaine-ou-sous-dossier-seo", ["/seo","/en/seo"]],
    ["/blog/structure-url-seo-permaliens", ["/audit-technique-site-web#diagnostic"]],
  ];
  for (const [path, destinations] of examples) {
    const content = withReadingNote(path, 'Texte initial');
    assert.ok(content.startsWith('Texte initial\n\n## '));
    assert.equal(withReadingNote(path, content), content);
    for (const href of destinations) assert.equal(content.split('](' + href + ')').length, 2);
    assert.equal(editorialDate(path, '2026-08-08'), '2026-12-29');
    assert.equal(editorialDate(path, '2026-08-08', '2027-01-11T12:00:00Z'), '2027-01-11');
  }
});

test('the publisher stays separate from individual and team bylines', async () => {
  const { creditedAuthor } = await import('./lib/blog-api.ts');
  for (const label of ['API', 'Admin', '  API ', '', null, undefined]) {
    assert.equal(creditedAuthor(label), undefined);
  }
  for (const name of ["L'équipe Gridar", "Équipe Gridar"]) {
    assert.deepEqual(creditedAuthor(name), { '@type': 'Organization', name });
  }
  for (const name of ['Darius Tokam', 'Darius', 'Sam Exemple']) {
    assert.deepEqual(creditedAuthor(name), { '@type': 'Person', name });
  }
});

test('a request for Canadian SEO quotes covers comparable costs before adding optional scopes', async () => {
  const { quoteRequest } = await import('./lib/seo-quotes.ts');
  for (const fr of [true, false]) {
    const baseline = quoteRequest(fr, '', []);
    assert.ok(baseline.includes(fr ? 'exemple de projet similaire' : 'example of a similar project'));
    for (const word of fr ? ['dollars canadiens','départ','mensuel','suppléments','durée minimale'] :
      ['CAD','setup','monthly','extras','minimum term']) assert.ok(baseline.includes(word), word);
    const questions = fr ? ['Combien de fiches ?', 'Quelles langues ?'] : ['How many locations?', 'Which languages?'];
    const draft = quoteRequest(fr, '  Québec\n  et Lévis  ', questions);
    assert.ok(draft.includes('Québec et Lévis'));
    assert.ok(!baseline.includes('Québec et Lévis'));
    for (const q of questions) {
      assert.ok(!baseline.includes(q));
      assert.equal(draft.split(q).length, 2);
    }
    assert.equal(quoteRequest(fr, '   ', []), baseline);
  }
});

test('monthly extras use the less expensive commitment and never round the crossover down', async () => {
  const { quoteCost, sampleQuotes, monthlyExtraLimit } = await import('./lib/seo-quotes.ts');
  const sample = sampleQuotes.map(q => quoteCost(q, 6));
  assert.deepEqual(monthlyExtraLimit(sample, 6), { offer: 'A', months: 6, cents: 80000, tie: true });
  assert.deepEqual(monthlyExtraLimit(sampleQuotes.map(q => quoteCost(q, 12)), 12),
    { offer: 'B', months: 12, cents: 20000, tie: true });
  const cheap = quoteCost(['0', '100', '0', '12'], 6);
  const other = quoteCost(['0.01', '300', '0', '1'], 6);
  assert.deepEqual(monthlyExtraLimit([other, cheap], 6), { offer: 'B', months: 12, cents: 5001, tie: false });
  assert.equal(monthlyExtraLimit([cheap,cheap], 6), null);
  assert.equal(monthlyExtraLimit([cheap], 6), null);
  assert.equal(monthlyExtraLimit([], 6), null);
  for (const term of [1,3,6,12,24,60]) {
    for (const period of [3,6,12,24]) {
      for (const gap of [1,2,3,6,10,99,123456]) {
        const low = quoteCost(['0','0','0',String(term)], period);
        const high = quoteCost([(gap/100).toFixed(2),'0','0','1'], period);
        const result = monthlyExtraLimit([low,high], period);
        const cost = n => quoteCost(['0','0',(n/100).toFixed(2),String(term)], period).committed;
        assert.ok(cost(result.cents - 1) < high.committed);
        assert.ok(cost(result.cents) >= high.committed);
        assert.equal(result.tie, cost(result.cents) === high.committed);
      }
    }
  }
});

test('Canadian SEO quotes separate the comparison period from the stated minimum', async () => {
  const { quoteCost, sampleQuotes } = await import('./lib/seo-quotes.ts');
  const [a, b] = sampleQuotes.map(q => quoteCost(q, 6));
  assert.deepEqual(a, { monthly: 120000, period: 780000, minimum: 420000, extra: 0, term: 3, committed: 780000 });
  assert.deepEqual(b, { monthly: 90000, period: 720000, minimum: 1260000, extra: 540000, term: 12, committed: 1260000 });
  assert.equal(b.period - a.period, -60000);
  assert.equal(b.committed - a.committed, 480000);
  const [annualA, annualB] = sampleQuotes.map(q => quoteCost(q, 12));
  assert.equal(annualB.committed - annualA.committed, -240000);
  assert.equal(quoteCost(sampleQuotes[1], 12).extra, 0);
  assert.equal(quoteCost(sampleQuotes[0], 12).period, 1500000);
  assert.equal(quoteCost(['1 200,90','0.10','0,20','1'], 3).period,120180);
  assert.equal(quoteCost(['250','0','0','1'],6).period,25000);
  assert.equal(quoteCost(['0','0','0','1'],6).period,0);
});

test('budget covers the longer term with one setup fee and exact cents', async () => {
  const { quoteCost } = await import('./lib/seo-quotes.ts');
  for (const months of [3, 6, 12, 24]) {
    for (let term = 1; term <= 60; term++) {
      const cost = quoteCost(['1200,90', '2.10', '0,20', String(term)], months);
      assert.equal(cost.committed, 120090 + 230 * Math.max(months, term));
      assert.equal(cost.committed, cost.period + cost.extra);
    }
  }
  const a = quoteCost(['0','100','0','3'],6);
  const b = quoteCost(['0','50','0','12'],6);
  assert.notEqual(a.period,b.period);
  assert.equal(a.committed,b.committed);
  assert.equal(quoteCost(['4.51','0','0','60'],3).committed,451);
});

test('a missing fee, an invalid minimum or an ambiguous amount is never treated as zero', async () => {
  const { quoteCost } = await import('./lib/seo-quotes.ts');
  for (const money of ['', ' ', '1,234', '-1', '0.125', '1 2', '1e3', '1,000.00', '30 CAD', 'Infinity']) {
    assert.throws(() => quoteCost(['0',money,'10','3'], 6));
  }
  for (const term of ['0','-1','6.3','', '5e1','61']) assert.throws(() => quoteCost(['0','100','0',term], 6));
  for (const months of [-1,0,1.5,61,NaN]) assert.throws(() => quoteCost(['0','150','0','6'], months));
});

test('Canadian local SEO tools keep English labels, changes and missing counts distinct', async () => {
  const { compareLocal, localCsv, localNextCheck } = await import('./lib/local-seo.ts');
  const rows = compareLocal([['3','4'],['0','7'],['',''],['10','7']], 'en');
  const data = Papa.parse(localCsv(rows, 'en'), { delimiter: ',', skipEmptyLines: true }).data;
  assert.deepEqual(data[0], ['Metric','Before','After','Change','Change (%)']);
  assert.deepEqual(data[1], ['Call button clicks on the profile','3','4','1','33.3']);
  assert.deepEqual(data[2].slice(1), ['0','7','7','']);
  assert.deepEqual(data[3].slice(1), ['','','','']);
  assert.deepEqual(data[4].slice(1), ['10','7','-3','-30']);
  assert.match(localNextCheck(rows), /missed calls/);
  assert.match(localNextCheck([null,null,null,rows[3]]), /profile/);
  assert.match(localNextCheck([rows[0],null,null,null]), /enquiries/);
  assert.throws(() => compareLocal([['','3'],['',''],['',''],['','']], 'en'), /Row 1/);
  assert.throws(() => compareLocal([['',''],['',''],['',''],['','']], 'en'), /at least/);
});

test('local visibility compares counters independently, preserving missing values and zeros', async () => {
  const { compareLocal, localCsv } = await import('./lib/local-seo.ts');
  const result = compareLocal([['20','25'],['0','4'],['',''],['10','7']]);
  assert.deepEqual(result.map(r => r?.change), [5,4,undefined,-3]);
  assert.deepEqual(result.map(r => r?.percent), [25,null,undefined,-30]);
  const rows = Papa.parse(localCsv(result), { delimiter: ';', skipEmptyLines: true }).data;
  assert.equal(rows.length,5);
  assert.deepEqual(rows[2].slice(1), ['0','4','4','']);
  assert.deepEqual(rows[3].slice(1), ['','','','']);
  assert.deepEqual(rows[4].slice(1), ['10','7','-3','-30']);
});

test('local comparison refuses partial, malformed and empty pairs', async () => {
  const { compareLocal } = await import('./lib/local-seo.ts');
  for (const pair of [['','1'],['3',''],['-1','4'],['1e3','0'],['1.2','4'],['=1','7'],['1000000000','9'],['','']]) {
    assert.throws(() => compareLocal([pair,['',''],['',''],['','']]));
  }
  assert.throws(() => compareLocal([['1','2']]));
  assert.equal(compareLocal([['3','4'],['',''],['',''],['','']])[0].percent,33.3);
});

test('only the edited local guides get the new revision date', async () => {
  const { editorialDate } = await import('./lib/editorial-dates.ts');
  for (const slug of ['seo-local-au-quebec-optimiser-ta-fiche-google-business-sans-payer-dagence','seo-local-pme-quebec-fiche-google-business']) {
    assert.equal(editorialDate('/blog/'+slug,'2026-07-19'),'2026-12-28');
    assert.equal(editorialDate('/blog/'+slug,'2026-07-19','2027-01-09T12:00:00Z'),'2027-01-09');
  }
  assert.equal(editorialDate('/blog/seo-local'),undefined);
});

test('the French writing guide keeps its address and own revision date', async () => {
  const { editorialDate } = await import('./lib/editorial-dates.ts');
  const { writingGuide } = await import('./lib/article-brief.ts');
  assert.equal(writingGuide, 'generateur-articles-ia-en-francais-ce-quil-faut-verifier-avant-de-publier');
  assert.equal(editorialDate('/blog/' + writingGuide, '2026-08-18'), '2026-12-28');
});

test('the brief needs a question and evidence and keeps the actual facts separate', async () => {
  const { articleBrief } = await import('./lib/article-brief.ts');
  assert.equal(articleBrief(' ', 'Sur rendez-vous.', 'tu'), null);
  assert.equal(articleBrief('Quand ?', '\n  ', 'vous'), null);
  const text = articleBrief('  Quand livrez-vous ? ', '  Mardi\n  Jeudi  ', 'vous');
  assert.ok(text.includes('Quand livrez-vous ?'));
  assert.ok(text.includes('Mardi\nJeudi'));
  assert.match(text, /vouvoiement/);
  assert.match(text, /Québec/);
  assert.match(text, /[Nn]’invente/);
  assert.ok(!text.includes('tutoiement'));
  const own = articleBrief('Où ?', 'À Alma.', 'tu');
  assert.match(own, /tutoiement/);
  assert.ok(!own.includes('Jeudi'));
});

test('homepage checker sends only the hostname and explains unsupported inputs', () => {
  assert.equal(checkedHost(' HTTPS://www.Gridar.app/ '), 'gridar.app');
  assert.equal(checkedHost('www.exemple.ca'), 'exemple.ca');
  assert.equal(checkedHost('mécanique.ca'), new URL('https://mécanique.ca').hostname);
  for (const value of ['', 'invalid', 'x x.ca', 'test.ca/login', 'test.ca?id=5', 'test.ca#fragment', 'bad_domain.ca', 'ftp://test.ca', 'user@example.ca', '127.0.0.1']) {
    assert.equal(checkedHost(value), '', value);
  }
});

test('the Québec lesson prioritizes missing text over editorial lengths and never invents a fault', () => {
  const fixture = (failures) => ({ checks: Object.keys(frenchChecks).map(key => ({ key, passed: !failures.includes(key) })) });
  assert.equal(firstRepair(fixture(['title_longueur','h1_present','h1_unique'])), frenchChecks.h1_present);
  assert.match(firstRepair(fixture(['h1_present','h1_unique'])).finding, /non détecté/);
  assert.equal(firstRepair(fixture(['meta_description_longueur','meta_description_presente'])), frenchChecks.meta_description_presente);
  assert.match(firstRepair(fixture([])).advice, /Search Console/);
  for (const key of Object.keys(frenchChecks)) assert.equal(firstRepair(fixture([key])), frenchChecks[key]);
});

test('compare only later readings of the same site, by check key and UTC time', () => {
  const rows = [{ cle: 'h1_present', reussi: false }, { cle: 'hierarchie', reussi: true }];
  const domain = 'atelier.ca';
  const first = auditReading(domain, '2026-12-29T15:00:00.876321', rows);
  const now = { domain, date: new Date('2026-12-29T10:00:00.876-05:00'),
    checks: [{key:'hierarchie',passed:false},{key:'h1_present',passed:true}] };
  assert.equal(first.date.getTime(), now.date.getTime());
  assert.equal(auditReading(domain, 'inconnu', rows), null);
  assert.equal(compareReadings(null, now), null);
  assert.equal(compareReadings(first, {...now, domain:'ailleurs.ca'}), null);
  assert.deepEqual(compareReadings(first, now), {fresh:false, changes:[]});
  assert.equal(compareReadings(first, {...now, date: new Date(0)}).fresh, false);
  now.date = new Date('2026-12-29T10:06:00-05:00');
  assert.deepEqual(compareReadings(first, now).changes.map(c => [c.key,c.passed]),
    [['hierarchie',false],['h1_present',true]]);
  assert.deepEqual(compareReadings(first, {...now, checks:first.checks}), {fresh:true, changes:[]});
  assert.equal(repairFor(['unknown']), undefined);
  assert.equal(repairFor(['title_longueur','h1_unique','h1_present']), frenchChecks.h1_present);
});

test('homepage score is tied to the eight checks and keeps real zeros distinct from errors', () => {
  const domain = 'gridar.app';
  const checks = ['title_present','title_longueur','meta_description_presente','meta_description_longueur','h1_present','h1_unique','hierarchie','donnees_structurees'];
  const rows = checks.map((cle,i) => ({cle, reussi: false, poids: [15,10,15,10,15,10,10,15][i]}));
  const payload = {domain, checked_at:'2026-12-28T17:00:00Z', onpage: {score:0, controles:rows}, crawl:{title:'',h1:'',meta_description:''}};
  const r = checkReport(payload,domain);
  assert.equal(r.score,0);
  assert.equal(r.checks.length,8);
  assert.equal(r.next.key,'title_present');
  assert.deepEqual(Object.keys(frenchChecks).sort(), [...checks].sort());
  assert.equal(firstRepair(r), frenchChecks.title_present);
  assert.match(actionPlan(r),/gridar.app/);
  assert.throws(()=>checkReport({...payload,onpage:null},domain));
  assert.throws(()=>checkReport(payload,'example.ca'));
  assert.throws(()=>checkReport({...payload,onpage:{score:0,controles:rows.slice(1)}},domain));
  assert.throws(()=>checkReport({...payload,onpage:{score:0,controles:rows.map(()=>rows[0])}},domain));
  rows.forEach(x=>{x.reussi=true});
  assert.throws(()=>checkReport(payload,domain));
  payload.onpage.score=100;
  assert.equal(checkReport(payload,domain).next,undefined);
});

test('Canadian SEO beginner example uses two distinct top threes from the same study', () => {
  const sample = JSON.parse(readFileSync('lib/canada.json', 'utf8')).find(r => r.key === 'tools');
  assert.equal(sample.fr, 'outils seo canada');
  assert.equal(sample.en, 'seo tools canada');
  assert.equal(sample.ff.length, 3);
  assert.equal(sample.ee.length, 3);
  assert.equal(new Set([...sample.ff, ...sample.ee]).size, 6);
});

test('Canadian search study matches the 48 downloadable observations', () => {
  const rows = JSON.parse(readFileSync('lib/canada.json', 'utf8'));
  const file = readFileSync('public/gridar-canada-2026-12-28.csv', 'utf8');
  const parsed = Papa.parse(file, { header: true, skipEmptyLines: true });
  assert.deepEqual(parsed.errors, []);
  assert.equal(parsed.data.length, 48);
  assert.equal(new Set(rows.map(r => r.key)).size, 12);
  const overlap = (a,b) => a.filter(x => b.includes(x)).length;
  let same = 0;
  const seen = new Set();
  for (const row of rows) {
    for (const [side,query,hl] of [['ff',row.fr,'fr'],['fe',row.fr,'en'],['ef',row.en,'fr'],['ee',row.en,'en']]) {
      const data = parsed.data.find(x => x.query === query && x.hl === hl);
      assert.equal(data.gl, 'ca');
      assert.match(data.timestamp_iso, /^2026-12-28T.*-05:00$/);
      assert.deepEqual(row[side], [data.organic_1, data.organic_2, data.organic_3]);
      assert.equal(new Set(row[side]).size, 3);
      seen.add(data);
    }
    assert.notEqual(row.ff[0], row.ee[0]);
    same += Number(overlap(row.ff,row.fe) === 3) + Number(overlap(row.ee,row.ef) === 3);
  }
  assert.equal(seen.size, 48);
  assert.equal(same, 6);
  assert.equal(rows.filter(r => !overlap(r.ff,r.ee)).length, 11);
  assert.equal(overlap(rows.find(r => r.key === 'services').ff, rows.find(r => r.key === 'services').ee), 3);
  assert.equal(rows.filter(r => !overlap(r.ff.map(x => x.replace(/^fr\./,'')),r.ee)).length, 10);
  assert.equal(rows.find(r => r.key === 'audit').ff[2], 'gridar.app');
});

test('rank report joins exact queries across CSV locales, not their accents or row order', () => {
  const first = parseReport('\ufeffTop queries,Clicks,Impressions,CTR,Position\r\n"rental, ""ottawa""",2,"1,400",0.1%,5.8\r\nLévis,1,40,2%,3\r\nlevi,0,3,0%,2');
  const last = parseReport('Requêtes les plus fréquentes;Clics;Impressions;CTR;Position\nlevis;3;33;9%;10\nLÉVIS;1;80;1%;4,9\n"rental, ""ottawa""";9;1 450;0,6%;2,9');
  const rows = compareReports(first, last);
  assert.equal(rows.length, 4);
  assert.equal(rows[0].before.impressions, 1400);
  assert.equal(rows[0].after.impressions, 1450);
  assert.equal(rows[0].query, 'rental, "ottawa"');
  assert.equal(rows[0].gain, 2.9);
  assert.equal(rows[1].gain, -1.9);
  assert.equal(rows.filter(r => inView(r, 'near')).length, 2);
  assert.equal(rows.filter(r => inView(r, 'down')).length, 1);
  assert.equal(rows.filter(r => inView(r, 'up')).length, 1);
  assert.equal(rows.filter(r => inView(r, 'missing')).length, 2);
  assert.equal(rows.find(r => r.query === 'levi').after, undefined);
  assert.equal(rows.find(r => r.query === 'levis').before, undefined);
});

test('rank reports reject invalid numbers, pages, ambiguous comparisons and repeated queries', () => {
  const header = 'Top queries,Clicks,Impressions,Position\n';
  for (const bad of ['a,0,5,0','a,1,0,3','a,0,5,','a,-1,10,3','a,1,12,NaN','a,1,10,2\nA,1,12,3','a,1,5,2,3']) {
    assert.throws(() => parseReport(header + bad));
  }
  assert.throws(() => parseReport('Top pages,Clicks,Impressions,Position\nabc,10,10,1'));
  assert.throws(() => parseReport('Query,Clicks,Impressions,Position,Position\nabc,10,10,1,2'));
  assert.throws(() => parseReport('PK\u0000'));
  const records = Array.from({ length: 1001 }, (_,i) => i + ',1,2,3');
  assert.equal(parseReport(header + records.slice(0, 1000).join('\n')).length, 1000);
  assert.throws(() => parseReport(header + records.join('\n')));
});

test('rank CSV protects spreadsheet cells and retains zero clicks, absent values and exact boundaries', () => {
  const rows = compareReports([], parseReport('Query\tClicks\tImpressions\tPosition\n=1+1\t0\t20\t3\n@x\t1\t3\t10.1'));
  const csv = downloadText(rows, true);
  assert.ok(csv.includes("\u0022'=1+1\u0022"));
  assert.ok(csv.includes("\u0022'@x\u0022"));
  assert.equal(rows.filter(r => inView(r, 'near')).length, 0);
  const saved = Papa.parse(csv);
  assert.deepEqual(saved.errors, []);
  assert.deepEqual(saved.data[1], ["'=1+1", "", "3", "", "", "0", "", "20"]);
});

test('Québec writing and ranking revisions keep neighbouring articles and newer dates intact', async () => {
  const { editorialDate } = await import('./lib/editorial-dates.ts');
  for (const slug of [
    'balise-title-seo-le-titre-qui-decide-si-on-clique-sur-ton-resultat',
    'comment-ranker-google-quebec-2026',
    'comment-ranker-sur-google-au-quebec-le-plan-qui-tient-la-route',
    'ecrire-du-contenu-seo-en-francais-quebecois-ce-qui-change-vraiment',
    'generation-darticles-seo-par-ia-ce-qui-marche-vraiment',
    'le-brief-de-contenu-seo-automatise-ce-quil-fait-a-ta-place-et-ce-quil-ne-fait-pas',
  ]) {
    const page = '/blog/' + slug;
    assert.equal(editorialDate(page, '2026-07-19', '2026-08-06T13:00:00Z'), '2026-12-28', slug);
    assert.equal(editorialDate(page, '2026-07-19', '2027-01-18T13:00:00Z'), '2027-01-18', slug);
  }
  for (const slug of [
    'generation-darticles-seo-par-ia-ce-que-ca-vaut-vraiment',
    'comment-ranker-sur-google-au-quebec-le-plan-concret-par-etapes',
    'contenu-seo-en-francais-quebecois-ecrire-pour-ton-monde-pas-pour-paris',
  ]) {
    assert.equal(editorialDate('/blog/' + slug, '2026-07-19'), undefined, slug);
  }
});

test('Canadian tool worksheet compares the same work and preserves the neighbouring guide', async () => {
  const { editorialDate } = await import('./lib/editorial-dates.ts');
  const guide = '/blog/outil-seo-francais-canada';
  const next = '/blog/outil-seo-en-francais-au-canada-comment-choisir-sans-te-tromper-de-marche';
  assert.equal(editorialDate(guide, '2026-06-14'), '2026-12-29');
  assert.equal(editorialDate(guide, '2026-06-14', '2027-01-12T00:00:00Z'), '2027-01-12');
  assert.equal(editorialDate(next, '2026-07-19'), undefined);
  const csv = readFileSync(new URL('./public/grille-outil-seo-canada.csv', import.meta.url), 'utf8');
  const {data, errors} = Papa.parse(csv, {delimiter:';', skipEmptyLines:true});
  assert.deepEqual(errors, []);
  assert.equal(data.length, 14);
  assert.deepEqual(data[0].slice(-2), ['Outil A', 'Outil B']);
  assert.equal(new Set(data.map(row => row[0])).size, data.length);
  for (const row of data.slice(1)) {
    assert.equal(row.length, 4);
    assert.ok(row[0] && row[1]);
    assert.deepEqual(row.slice(2), ['', '']);
    assert.ok(row.every(cell => !/^[=+@-]/.test(cell)));
  }
  assert.ok(data.some(row => row[0].includes('CAD')));
  assert.ok(data.some(row => row[0].includes('appareil')));
});

test('December 29 edits preserve publication dates and later CMS revisions', async () => {
  const { editorialDate } = await import('./lib/editorial-dates.ts');
  for (const path of [
    '/blog', '/referencement-pme-quebec', '/logiciel-referencement-automatique',
    '/blog/prix-abonnement-seo-pme-quebec-a-quoi-tattendre-vraiment',
    '/blog/prix-outil-seo-canada-2026',
    '/blog/prix-dun-outil-seo-au-canada-combien-ca-coute-vraiment-et-pour-quoi',
  ]) {
    assert.equal(editorialDate(path, '2026-08-18', '2026-08-18T04:03:59Z'), '2026-12-29', path);
    assert.equal(editorialDate(path, '2026-08-18', '2027-01-10T13:01:00Z'), '2027-01-10', path);
    assert.equal(editorialDate(path, '2027-01-10'), undefined, path);
  }
  assert.equal(editorialDate('/blog/unknown-price-guide', '2026-08-18'), undefined);
  assert.equal(editorialDate('/logiciel-seo-pme-quebec'), '2026-12-28');
});

test('only documented editorial releases override older CMS dates', async () => {
  const { editorialDate } = await import('./lib/editorial-dates.ts');
  const path = '/blog/audit-seo-gratuit-quebec-ce-que-ca-revele';
  assert.equal(editorialDate(path, '2026-06-06', '2026-06-06T08:01:06Z'), '2026-12-29');
  assert.equal(editorialDate('/'), '2026-12-29');
  assert.equal(editorialDate('/tools'), '2026-12-29');
  assert.equal(editorialDate('/tools/seo-roi-calculator'), '2026-12-29');
  assert.equal(editorialDate('/suivi-position-google-canada'), '2026-12-28');
  for (const [slug, edition] of editions) {
    const expected = slug === 'calculateur-prix-outils-seo-canada' ? '2027-01-02' : '2026-12-28';
    assert.equal(editorialDate('/' + slug, edition.revision), expected, slug);
    assert.equal(editorialDate('/' + slug, '2027-01-03T13:01:00Z'), undefined);
  }
  assert.equal(editorialDate(path, '2026-06-06', '2027-02-02T12:30:00Z'), '2027-02-02');
  assert.equal(editorialDate(path, '2027-01-04'), undefined);
  assert.equal(editorialDate('/blog/unrelated', '2026-07-12', '2026-10-23T01:00:00Z'), undefined);
  assert.equal(editorialDate('/gridar-vs-surfer-seo-quel-outil-choisir-au-quebec'), undefined);
  assert.equal(editorialDate('/blog'), '2026-12-29');
});

test('transition costs apply once to year one and can reverse the monthly saving', () => {
  const lines = [{amount:'450',remove:false}, {amount:'160',remove:true}];
  const budget = fees => compareCosts(lines, '89,99', fees);
  assert.deepEqual(budget('890'), {current:61000,removed:16000,next:53999,delta:7001,annual:-4988});
  assert.equal(budget('840,12').annual, 0);
  assert.equal(budget('840.11').annual, 1);
  assert.equal(budget('840,13').annual, -1);
  assert.equal(budget('').annual, 84012);
  assert.equal(budget('0').annual, 84012);
  assert.equal(compareCosts(lines,'161','1,50').annual, -1350);
  for (const fees of ['-1', '0.005', '2,', '1.2,3', '10000000', '1e4']) assert.equal(budget(fees),null);
});

test('Canadian costs keep retained work and report both savings and extra costs', () => {
  const lines = ['400', '130', '30', '50'].map((amount,i) => ({amount, remove:i===1 || i===2}));
  assert.deepEqual(compareCosts(lines,'89,99'), {current:61000,removed:16000,next:53999,delta:7001,annual:84012});
  lines[1].remove = false;
  assert.equal(compareCosts(lines,'89.99').delta, -5999);
  assert.equal(compareCosts(lines,'30').delta, 0);
  assert.equal(compareCosts([{amount:'0', remove:false}],'0').annual, 0);
  assert.equal(cents('9,3'),930);
  for (const v of ['-1','1.003','1.2,3','', '12e3', 'NaN', '10000000', '1 000']) {
    assert.equal(compareCosts(lines,v),null);
    assert.equal(compareCosts([{amount:v,remove:true}],'20'),null);
  }
});

test('reviewed landing pages respect CMS updates and retain their original URLs', () => {
  assert.equal(reviewedLanding(null),null);
  assert.equal(editions.size,8);
  assert.equal(new Set([...editions.values()].map(e=>e.h1)).size,8);
  for (const [slug, edit] of editions) {
    const source = Object.freeze({slug, language:'fr', updated_at:edit.revision, title:'Original', schema_jsonld:{'@type':'Service'}});
    const draft = reviewedLanding(source);
    assert.equal(draft.slug, slug);
    assert.equal(draft.title, edit.title);
    assert.equal(draft.faq.length, edit.questions.length);
    assert.deepEqual(draft.schema_jsonld, {});
    assert.ok(draft.body_markdown.includes('](/'));
    for(const patch of [{slug:'elsewhere'}, {language:'en'}, {updated_at:'2027-02-01'}]){
      const newer = {...source, ...patch};
      assert.equal(reviewedLanding(newer), newer);
    }
  }
});
import { method, worksheet, average, positionGuide, checker, csv } from './lib/position-guides.ts';

test('three distinct Canada guides preserve the source and link to the checker', async () => {
  const { readFile } = await import('node:fs/promises');
  const article = { slug: 'other', title: 'Titre', excerpt: 'Résumé', content: 'Original' };
  assert.equal(positionGuide(article), article);
  const guides = [method, worksheet, average].map(slug => positionGuide({ ...article, slug }));
  assert.equal(new Set(guides.map(p => p.title)).size, 3);
  for (const post of guides) {
    assert.ok(post.content.endsWith(article.content));
    assert.equal(post.content.split('](' + checker + ')').length, 2);
    assert.deepEqual(positionGuide(post), post);
  }
  assert.ok(guides[1].content.includes(csv));
  const rows = (await readFile('public' + csv, 'utf8')).trim().split(/\r?\n/);
  assert.equal(rows.length, 3);
  for (const row of rows.slice(1)) {
    assert.equal(row.split(';').length, rows[0].split(';').length);
    assert.ok(row.startsWith('Exemple fictif;'));
  }
});

test('archive consistently orders same-day articles independent of API order', async () => {
  const { newestFirst } = await import('./lib/blog-search.ts');
  const articles = ['b','a','c'].map(slug => ({slug, published_at: slug === 'c' ? '2026-12-28' : '2026-12-27'}));
  for (const input of [articles, [...articles].reverse()]) {
    assert.deepEqual([...input].sort(newestFirst).map(a => a.slug), ['c', 'a', 'b']);
  }
});

test('Québec blog search covers untagged summaries, punctuation and combined filters', async () => {
  const { filterArticles, topicLabel } = await import('./lib/blog-search.ts');
  const posts = [
    {title: 'L’audit à Lévis', excerpt: 'Une PME du Québec', tags: []},
    {title: 'SEO local', excerpt: 'À Québec', tags: ['SEO', 'IA']},
    {title: 'Rédaction', excerpt: 'D’ici', tags: ['seo']},
  ];
  assert.deepEqual(filterArticles(posts, '   ', ''), posts);
  assert.deepEqual(filterArticles(posts, "Quebec L'audit", ''), [posts[0]]);
  assert.deepEqual(filterArticles(posts, 'LÉVIS', ''), [posts[0]]);
  assert.deepEqual(filterArticles(posts, 'quebec', 'SEO'), [posts[1]]);
  assert.deepEqual(filterArticles(posts, '', topicLabel('seo')), posts.slice(1));
  assert.deepEqual(filterArticles(posts, 'Lévis', 'IA'), []);
  assert.deepEqual(filterArticles(posts, 'absent', ''), []);
});

test('pagination keeps older posts in the sitemap and on the blog', async (t) => {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url) => {
    const page = Number(url.searchParams.get('page'));
    calls.push(page);
    assert.equal(url.searchParams.get('language'), 'fr');
    const results = Array.from({ length: page === 1 ? 100 : 31 },
      (_, i) => ({ slug: 'post-' + ((page - 1) * 100 + i) }));
    return Response.json({ count: 131, next: page === 1 ? 2 : null, results });
  });
  const posts = await fetchBlogPosts();
  assert.deepEqual(calls, [1, 2]);
  assert.equal(posts.length, 131);
  assert.equal(posts.at(-1).slug, 'post-130');
});

test('a failed page cannot replace a complete index', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }));
  await assert.rejects(fetchBlogPosts(), /HTTP 503/);
});

test('invalid pagination and missing posts fail without looping', async (t) => {
  for (const next of [1, null]) {
    const mock = t.mock.method(globalThis, 'fetch', async () =>
      Response.json({ count: 2, next, results: [{ slug: 'a' }] }));
    await assert.rejects(fetchBlogPosts(), /pagination|Incomplete/);
    mock.mock.restore();
  }
});

test('hosted CTAs use existing local routes and preserve external links', () => {
  assert.equal(marketingHref('/contact'), '/#contact');
  assert.equal(marketingHref('https://gridar.app/audit?domain=example.org'), '/audit?domain=example.org');
  assert.equal(marketingHref('https://www.gridar.app/login'), '/login');
  assert.equal(marketingHref('https://gridar.app.example.org/a'), 'https://gridar.app.example.org/a');
  assert.equal(marketingHref('https://gridar.app//example.org'), 'https://gridar.app//example.org');
});

test('the sitemap lists each public guide once and only links to existing documents', async () => {
  const { DOCS_NAV, listDocSlugs, publicDocSlugs } = await import('./lib/docs.ts');
  const files = new Set(await listDocSlugs());
  assert.ok(publicDocSlugs.includes('gsc'));
  assert.ok(publicDocSlugs.includes('multi-domain'));
  assert.ok(publicDocSlugs.includes('use-cases'));
  assert.ok(!publicDocSlugs.includes(''));
  assert.equal(publicDocSlugs.length, new Set(publicDocSlugs).size);
  for (const slug of publicDocSlugs) assert.ok(files.has(slug), slug);
  for (const { slug } of DOCS_NAV) if (slug) assert.ok(publicDocSlugs.includes(slug), slug);
});

test('guide links resolve relative to the Markdown file and keep section anchors', async () => {
  const { rewriteDocLink } = await import('./lib/docs.ts');
  for (const [source, href, expected] of [
    ['connect/README.md', 'wordpress.md', '/docs/connect/wordpress'],
    ['connect/hosted.md', './external.md', '/docs/connect/external'],
    ['connect/external.md', 'hosted.md', '/docs/connect/hosted'],
    ['connect/README.md', '../plans-credits.md', '/docs/plans-credits'],
    ['connect/external.md', '../README.md', '/docs'],
    ['getting-started.md', 'connect/README.md', '/docs/connect'],
    ['getting-started.md', 'seo-tools.md#topic-clusters', '/docs/seo-tools#topic-clusters'],
    ['generate-article.md', 'connect/wordpress.md#d%C3%A9pannage', '/docs/connect/wordpress#d%C3%A9pannage'],
    ['editor.md', 'seo-tools.md?src=guide#redirections-301', '/docs/seo-tools?src=guide#redirections-301'],
    ['editor.md', '/docs/seo-tools', '/docs/seo-tools'],
    ['editor.md', '#local', '#local'],
    ['editor.md', 'https://example.org/doc.md', 'https://example.org/doc.md'],
  ]) assert.equal(rewriteDocLink(href, source), expected, source + ' -> ' + href);
});

test('all local guide references resolve to an existing guide, including folder indexes', async () => {
  const { listDocSlugs, readDoc, rewriteDocLink } = await import('./lib/docs.ts');
  const slugs = new Set(await listDocSlugs());
  for (const slug of slugs) {
    const { content, source } = await readDoc(slug);
    for (const [, href] of content.matchAll(/\]\(([^)\s]+\.md(?:[?#][^)\s]*)?)\)/g)) {
      if (href.includes('://')) continue;
      const target = rewriteDocLink(href, source).split(/[?#]/)[0];
      assert.ok(slugs.has(target.replace(/^\/docs\/?/, '')), source + ' -> ' + target);
    }
  }
});

test('editorial notes keep unknown pages intact and never repeat an existing link', async () => {
  const { readingNotes, withReadingNote } = await import('./lib/reading-notes.ts');
  assert.equal(withReadingNote('/blog/other', 'Original'), 'Original');
  for (const path of [
    '/blog/prix-outil-seo-canada-2026',
    '/blog/prix-dun-outil-seo-au-canada-combien-ca-coute-vraiment-et-pour-quoi',
  ]) {
    // These guides now own their examples and their related links in the CMS.
    assert.equal(withReadingNote(path, 'Rapport'), 'Rapport');
  }
  for (const [path, note] of Object.entries(readingNotes)) {
    const links = Array.from(note.matchAll(/\]\((\/[^)]+)\)/g), m => m[1]);
    assert.ok(links.length > 0);
    assert.equal(new Set(links).size, links.length);
    if (links.length === 1) assert.ok(note.endsWith('](' + links[0] + ').'));
    const combined = withReadingNote(path, 'Original');
    assert.equal(combined, 'Original\n\n' + note);
    assert.equal(withReadingNote(path, combined), combined);
    for (const dest of links) {
      assert.notEqual(path, dest);
      assert.ok(!dest.startsWith('//'));
      const once = withReadingNote(path, '[Lien](' + dest + ')');
      for (const href of links) assert.equal(once.split('](' + href + ')').length, 2);
      if (links.length > 1) assert.equal(withReadingNote(path, once), once);
    }
  }
});
