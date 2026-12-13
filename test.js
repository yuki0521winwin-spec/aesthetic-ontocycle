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
