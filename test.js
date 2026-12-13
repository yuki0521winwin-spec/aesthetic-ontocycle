const {test}=require('node:test');const assert=require('node:assert/strict');const {AXES,NODES,EDGES}=require('./data');const {pca,distance}=require('./model');
test('data integrity',()=>{assert.equal(new Set(NODES.map(n=>n.id)).size,NODES.length);for(const n of NODES)if(n.v){assert.equal(n.v.length,AXES.length);assert.ok(n.v.every(x=>x>=0&&x<=3))}for(const [a,b] of EDGES)assert.ok(NODES.some(n=>n.id===a)&&NODES.some(n=>n.id===b));assert.equal(NODES.filter(n=>!n.v).length,1)});
test('PCA dimensions, variance, centering',()=>{let p=pca(NODES.filter(n=>n.v).map(n=>n.v));assert.ok(p.variance>0&&p.variance<=1.000001);assert.ok(p.points.every(r=>r.length===3&&r.every(Number.isFinite)));for(let j=0;j<3;j++)assert.ok(Math.abs(p.points.reduce((s,r)=>s+r[j],0))<1e-8)});
test('rank one and distance',()=>{assert.ok(Math.abs(pca([[1,2],[2,4],[3,6]],1).variance-1)<1e-8);assert.equal(distance([0,0],[3,4]),5)});
const {RECORD_FIELDS,readRecords,importRecords}=require('./records');
const note={...Object.fromEntries(RECORD_FIELDS.map(k=>[k,'仮想の検証用記録'])),date:'2026-12-13T00:00:00Z',additional:'保持する追加属性'};
test('legacy notes and unknown fields survive round trip',()=>{
  assert.deepEqual(readRecords(null),[]);
  assert.deepEqual(readRecords(JSON.stringify([note])),[note]);
  assert.deepEqual(importRecords(JSON.stringify({version:1,records:[note]})),[note]);
});
test('corrupt storage is rejected, not silently reset to an empty list',()=>{
  for(const raw of ['[null]','{}','null','[1]','[{}]','invalid']) assert.throws(()=>readRecords(raw));
  assert.throws(()=>readRecords(JSON.stringify([{...note,experience:null}])));
});
test('import rejects unsupported versions and malformed entries',()=>{
  for(const obj of [null,{}, {version:2,records:[note]}, {version:1,records:[note,null]}])
    assert.throws(()=>importRecords(JSON.stringify(obj)));
});
const {ANNOTATION_FIELDS,validateAnnotation,validateAnnotations,appendAnnotation}=require('./annotations');
const draft={...Object.fromEntries(ANNOTATION_FIELDS.map(k=>[k,''])),node:'ok',kind:'仮説',claim:'空虚は退屈にもなりうる。',annotator:'検証用',verification:'未照合'};
test('unknown provenance stays empty and is not claimed as verified',()=>{
  assert.equal(validateAnnotation(draft,['ok']).locator,'');
  assert.throws(()=>validateAnnotation({...draft,verification:'原典照合済み'},['ok']));
  assert.throws(()=>validateAnnotation({...draft,kind:'原典の短い引用'},['ok']));
  assert.throws(()=>validateAnnotation({...draft,url:'javascript:alert(1)'},['ok']));
  assert.throws(()=>validateAnnotation({...draft,node:'missing'},['ok']));
});
test('revisions preserve prior interpretations and counterexamples',()=>{
  const first=appendAnnotation([],draft,['ok'],'a','2026-12-13T00:00:00Z');
  const second=appendAnnotation(first,{...draft,claim:'条件に依存する。',counterexample:'不安を感じる仮想例'},['ok'],'b','2026-12-13T01:00:00Z','a');
  assert.equal(first.length,1);assert.equal(second.length,2);
  assert.equal(second[0].claim,draft.claim);assert.equal(second[1].supersedes,'a');
  assert.deepEqual(validateAnnotations(JSON.parse(JSON.stringify(second)),['ok']),second);
});
test('broken annotation history is rejected atomically',()=>{
  const first=appendAnnotation([],draft,['ok'],'a','2026-12-13T00:00:00Z');
  assert.throws(()=>appendAnnotation(first,draft,['ok'],'a','2026-12-13T00:00:00Z'));
  assert.throws(()=>appendAnnotation(first,draft,['ok'],'b','invalid','a'));
  assert.throws(()=>appendAnnotation(first,draft,['ok'],'b','2026-12-13T00:00:00Z','missing'));
  assert.throws(()=>validateAnnotations([null],['ok']));
  assert.equal(first.length,1);
});
const R=require('./research');
const nodeIds=NODES.map(n=>n.id), time='2026-12-13T04:00:00Z';
const source={id:'s1',createdAt:time,author:'架空の著者',title:'検証用の仮想原典',edition:'仮想版',url:'',rights:'検証用'};
const relation={id:'r1',createdAt:time,supersedes:null,from:'ok',to:'de',type:'類比',evidence:'仮想例での比較根拠',sourceId:'s1',locator:'仮想の箇所',annotator:'A',confidence:'暫定',counterexample:'同一思想ではない',basedOn:''};
function researchFixture(){let db=R.append(R.empty(),'sources',source,nodeIds);return R.append(db,'relations',relation,nodeIds)}
function assessment(id,annotator,position,targetId='r1',supersedes=null){return {id,createdAt:time,supersedes,targetId,annotator,position,reason:'検証用の理由'}}
test('v1 migration preserves notes, unknown fields, missing source and export compatibility',()=>{
  const a={...draft,id:'old',createdAt:time,supersedes:null,custom:'追加属性'};
  const b={...a,id:'old2',author:'著者',title:'書名',edition:'',locator:'未確認の箇所'};
  const migrated=R.migrate([a,b],nodeIds);
  assert.equal(migrated.annotations[0].sourceId,null);
  assert.equal(migrated.sources.length,1);assert.equal(migrated.sources[0].edition,'');
  assert.equal(migrated.annotations[1].sourceId,'legacy-source:old2');
  assert.deepEqual(R.legacyExport(migrated).annotations,[a,b]);
  assert.deepEqual(R.merge(migrated,R.migrate([a,b],nodeIds),nodeIds),migrated);
  assert.deepEqual(R.parse(JSON.stringify(R.legacyExport(migrated)),nodeIds),migrated);
});
test('source IDs link annotations and relations without merging similar titles',()=>{
  let db=researchFixture();db=R.append(db,'sources',{...source,id:'s2',edition:'別版'},nodeIds);
  const a={...draft,...source,id:'a1',node:'ok',sourceId:'s1',createdAt:time,supersedes:null,locator:'仮想箇所'};
  db=R.append(db,'annotations',a,nodeIds);
  assert.equal(db.annotations[0].sourceId,db.relations[0].sourceId);
  assert.equal(db.sources.length,2);
  assert.throws(()=>R.append(db,'annotations',{...a,id:'a2',sourceId:'s2'},nodeIds));
  assert.throws(()=>R.append(db,'relations',{...relation,id:'r2',sourceId:'missing'},nodeIds));
});
test('relation revisions preserve direction, author, evidence and old types',()=>{
  const before=researchFixture();
  const after=R.append(before,'relations',{...relation,id:'r2',supersedes:'r1',type:'対立',evidence:'異論の根拠'},nodeIds);
  assert.equal(before.relations.length,1);assert.equal(after.relations[0].type,'類比');
  assert.deepEqual(R.tips(after.relations).map(r=>r.type),['対立']);
  for(const changed of [{from:'de'},{annotator:'B'},{evidence:''},{type:'美の点数'},{supersedes:'missing'}])
    assert.throws(()=>R.append(before,'relations',{...relation,id:'r2',supersedes:'r1',...changed},nodeIds));
});
test('unverified relations cannot silently become evidenced facts',()=>{
  const before=researchFixture();
  assert.throws(()=>R.append(before,'relations',{...relation,id:'r2',confidence:'根拠確認済み',sourceId:null},nodeIds));
  assert.throws(()=>R.append(before,'relations',{...relation,id:'r2',confidence:'根拠確認済み',locator:''},nodeIds));
  assert.throws(()=>R.append(before,'sources',{...source,id:'s2',url:'https://user:password@example.org'},nodeIds));
});
test('comparison separates explicit disagreement, missing assessments and same person',()=>{
  let db=researchFixture();db=R.append(db,'assessments',assessment('j1','A','支持'),nodeIds);
  assert.equal(R.compare(db,'r1','A','B').result,'未評価を含む');
  db=R.append(db,'assessments',assessment('j2','B','異論'),nodeIds);
  assert.equal(R.compare(db,'r1','A','B').result,'判断区分が不一致');
  assert.equal(R.compare(db,'r1','A','A').result,'異なる注釈者を選択');
  assert.equal(R.compare(db,'another-version','A','B').left.length,0);
});
test('comparison counts revision tips and exposes unresolved branches',()=>{
  let db=researchFixture();
  for(const a of [assessment('j1','A','支持'),assessment('j2','B','異論'),assessment('j3','B','支持','r1','j2')])db=R.append(db,'assessments',a,nodeIds);
  assert.equal(R.compare(db,'r1','A','B').result,'判断区分が一致');
  assert.equal(R.compare(db,'r1','A','B').right.length,1);
  db=R.append(db,'assessments',assessment('j4','B','判断保留','r1','j2'),nodeIds);
  assert.equal(R.compare(db,'r1','A','B').result,'改訂が分岐・判断が複数');
  assert.equal(db.assessments.length,4);
});
test('assessments cannot change target or identity during a revision',()=>{
  let db=researchFixture();db=R.append(db,'assessments',assessment('j1','A','支持'),nodeIds);
  assert.throws(()=>R.append(db,'assessments',assessment('j2','B','異論','r1','j1'),nodeIds));
  assert.throws(()=>R.append(db,'assessments',assessment('j2','A','異論','missing'),nodeIds));
});
test('v2 round trip, idempotent merge and conflicting IDs fail without mutation',()=>{
  const db=researchFixture(),snapshot=JSON.stringify(db);
  const incoming=R.parse(snapshot,nodeIds);
  assert.deepEqual(R.merge(db,incoming,nodeIds),db);
  incoming.relations[0].type='対立';assert.throws(()=>R.merge(db,incoming,nodeIds));
  assert.equal(JSON.stringify(db),snapshot);
  const reversed=Object.fromEntries(Object.entries(db).reverse());assert.deepEqual(R.merge(db,reversed,nodeIds),db);
});
test('storage migration leaves original intact and detects stale or failed saves',()=>{
  const old=JSON.stringify([{...draft,id:'old',createdAt:time,supersedes:null}]);
  const data=new Map([['ontocycle-annotations-v1',old]]);
  const storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
  const loaded=R.load(storage,nodeIds);assert.equal(loaded.migrated,true);
  const raw=R.save(storage,loaded.db,loaded.raw,nodeIds);
  assert.equal(data.get('ontocycle-annotations-v1'),old);
  assert.deepEqual(R.load(storage,nodeIds).db,loaded.db);
  data.set('ontocycle-research-v2',JSON.stringify(researchFixture()));
  assert.throws(()=>R.save(storage,loaded.db,raw,nodeIds));
  const failing={getItem:()=>null,setItem:()=>{throw Error('quota')}};
  assert.throws(()=>R.save(failing,researchFixture(),null,nodeIds));
  data.set('ontocycle-research-v2','[null]');assert.throws(()=>R.load(storage,nodeIds));
  assert.equal(data.get('ontocycle-annotations-v1'),old);
});

test('editorial evidence preserves traceable scope and covers each philosopher without changing node status',()=>{
  const {EVIDENCE_CHECKS}=require('./evidence');
  const seen=new Set();
  for(const r of EVIDENCE_CHECKS){
    assert.ok(!seen.has(r.id));seen.add(r.id);
    for(const field of ['edition','locator','finding','limit','rights','checkedAt','reviewer','status'])assert.ok(typeof r[field]==='string'&&r[field].trim());
    assert.equal(new URL(r.url).protocol,'https:');
    assert.ok(r.nodes.length&&r.nodes.every(id=>NODES.some(n=>n.id===id)));
  }
  for(const id of ['ok','hi','ya','de','da','si','ha','ba'])assert.ok(EVIDENCE_CHECKS.some(r=>r.nodes.includes(id)));
  assert.ok(NODES.every(n=>n.status==='仮説・要原典照合'));
  assert.equal(NODES.find(n=>n.id==='unknown').v,null);
});

const F=require('./exploration');
const flowerInput={observation:'違いを感じない',reflection:'<b>不明</b>',next:'実物でも比べる',order:'BA',readingIds:['relation','judgment']};
test('flower exploration keeps before/after, missing observations and source references without scoring',()=>{
 const n=F.flowerNote(flowerInput,'case-note-1',time);
 assert.equal(n.kind,'思考実験');assert.equal(n.experience,'違いを感じない');assert.equal(n.exploration.afterReading,'<b>不明</b>');assert.equal(n.exploration.order,'BA');
 assert.deepEqual(n.exploration.evidenceIds,['barad-2007-iv','sibley-pending']);
 assert.equal(F.flowerNote({...flowerInput,observation:''},'n2',time).experience,'');
 assert.throws(()=>F.flowerNote({...flowerInput,observation:'',reflection:' ',next:''},'n3',time));
 assert.throws(()=>F.flowerNote({...flowerInput,readingIds:['fabricated']},'n4',time));
 const E=require('./evidence').EVIDENCE_CHECKS;
 for(const r of F.FLOWER_CASE.readings){assert.ok(NODES.some(n=>n.id===r.node));assert.ok(E.some(e=>e.id===r.evidence));assert.ok(r.counter&&r.boundary)}
 const {importRecords}=require('./records');assert.deepEqual(importRecords(JSON.stringify({version:1,records:[n]})),[n]);
});
test('flower save preserves existing records, rejects corruption and does not report quota writes as success',()=>{
 const {readRecords}=require('./records'),n=F.flowerNote(flowerInput,'n1',time),old={...n,exploration:{...n.exploration,id:'old'},extra:'preserve'};
 let raw=JSON.stringify([old]);const storage={getItem:()=>raw,setItem:(k,v)=>raw=v};
 const saved=F.appendFlowerNote(storage,n,readRecords);assert.deepEqual(saved[1],old);assert.equal(JSON.parse(raw).length,2);
 assert.throws(()=>F.appendFlowerNote(storage,n,readRecords));
 raw='[null]';assert.throws(()=>F.appendFlowerNote(storage,n,readRecords));assert.equal(raw,'[null]');
 assert.throws(()=>F.appendFlowerNote({getItem:()=>null,setItem:()=>{throw Error('quota')}},n,readRecords),/quota/);
 let reads=0;assert.throws(()=>F.appendFlowerNote({getItem:()=>++reads===1?'[]':JSON.stringify([old]),setItem:()=>assert.fail('must not overwrite')},n,readRecords),/別の画面/);
});

const Q=require('./fourfold');
test('fourfold separates ontology from judgments and exports typed synthetic encounters',()=>{
 const E=require('./evidence').EVIDENCE_CHECKS;
 assert.deepEqual(Q.FOURFOLD.tensions.map(t=>[t.id,t.from,t.to]),[['time','SO','SQ'],['space','RO','SQ'],['essence','RO','RQ'],['eidos','SO','RQ']]);
 for(const c of Q.FOURFOLD.cases){
  const g=Q.validateTeaGraph(JSON.parse(JSON.stringify(Q.teaGraph(c.id))));
  assert.equal(g.nodes.filter(n=>n.type==='Encounter').length,2);
  assert.equal(g.nodes.filter(n=>n.type==='ObjectReference').length,1);
  assert.ok(g.nodes.every(n=>n.provenance==='authored-synthetic'));
  assert.ok(g.sourceIds.every(id=>E.some(e=>e.id===id)));
  assert.ok(g.claims.every(c=>c.status==='interpretive-hypothesis'&&c.sourceIds.every(id=>g.sourceIds.includes(id))));
  assert.equal(g.nodes.find(n=>n.type==='EssentialityQuestion').epistemicStatus,'open-question');
  assert.ok(c.counter&&c.ontology&&c.identity);
 }
 assert.equal(Q.teaGraph('tea').nodes[0].objecthood,'hypothesis');
 assert.equal(Q.teaGraph('tea').edges.find(e=>e.type==='judges').to,'tea-fourfold:tea:appearance1');
 assert.throws(()=>Q.teaGraph('unknown'));
});
test('ontology validation rejects broken references, category errors and erased context',()=>{
 let g=Q.teaGraph('bowl');g.edges[0].to='missing';assert.throws(()=>Q.validateTeaGraph(g));
 g=Q.teaGraph('bowl');g.edges[0].type='judges';assert.throws(()=>Q.validateTeaGraph(g));
 g=Q.teaGraph('bowl');g.nodes.find(n=>n.type==='QualityDescription').pole='RQ';assert.throws(()=>Q.validateTeaGraph(g));
 g=Q.teaGraph('bowl');g.nodes.find(n=>n.type==='EssentialityQuestion').epistemicStatus='measured';assert.throws(()=>Q.validateTeaGraph(g));
 g=Q.teaGraph('bowl');g.edges=g.edges.filter(e=>e.type!=='inEncounter');assert.throws(()=>Q.validateTeaGraph(g));
 g=Q.teaGraph('bowl');g.nodes.find(n=>n.type==='Judgment').counterexample='';assert.throws(()=>Q.validateTeaGraph(g));
 g=Q.teaGraph('bowl');g.nodes[0].pole='RO';assert.throws(()=>Q.validateTeaGraph(g));
 g=Q.teaGraph('bowl');g.nodes.push(g.nodes[0]);assert.throws(()=>Q.validateTeaGraph(g));
});

test('revision 2 does not identify individual persistence or beauty with RQ',()=>{
 for(const c of Q.FOURFOLD.cases){
  const g=Q.teaGraph(c.id);assert.equal(g.schemaVersion,2);
  const i=g.nodes.find(n=>n.type==='IdentityHypothesis'),e=g.nodes.find(n=>n.type==='EssentialityQuestion'),j=g.nodes.find(n=>n.type==='Judgment');
  assert.equal(i.pole,undefined);assert.equal(i.theoreticalPole,undefined);assert.equal(j.pole,undefined);assert.equal(e.theoreticalPole,'RQ');
  assert.ok(g.review.identityAndBeauty&&g.review.beholderParticipation);assert.equal(g.review.status,'interpretive-hypothesis');
  i.pole='RQ';assert.throws(()=>Q.validateTeaGraph(g));
 }
 const g=Q.teaGraph('bowl');g.edges=g.edges.filter(e=>e.type!=='questionsEssentiality');assert.throws(()=>Q.validateTeaGraph(g));
 assert.throws(()=>Q.validateTeaGraph({...Q.teaGraph('bowl'),schemaVersion:1}));
 const checks=require('./evidence').EVIDENCE_CHECKS;
 for(const id of ['harman-quadruple-edition-audit','harman-art-edition-audit'])assert.match(checks.find(e=>e.id===id).status,/未照合/);
});
