const Research = (() => {
  const legacy = typeof module !== 'undefined' ? require('./annotations') : {validateAnnotations};
  const sourceFields = ['author','title','edition','url','rights'];
  const relationTypes = ['支持','対立','依存','類比','歴史的影響','因果の主張','反例','解釈','応用','比較','仮説','構成','緊張'];
  const positions = ['支持','異論','判断保留'];
  const confidences = ['未評価','暫定','根拠確認済み'];
  const collections = ['sources','annotations','relations','assessments'];
  const empty = () => ({format:'ontocycle-research',version:2,sources:[],annotations:[],relations:[],assessments:[]});
  const fail = message => {throw Error(message)};
  const text = (row, fields) => fields.every(k=>typeof row[k]==='string');
  const present = s => typeof s==='string' && s.trim().length>0;
  function url(value){
    if(!value)return;
    try{const u=new URL(value);if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw Error()}
    catch{fail('出典URLは認証情報を含まないhttp/https URLにしてください。')}
  }
  const stable = value => JSON.stringify(canonical(value));
  function canonical(value){
    if(Array.isArray(value))return value.map(canonical);
    if(value && typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));
    return value;
  }
  function validate(db,nodeIds){
    if(!db||db.format!=='ontocycle-research'||db.version!==2||!collections.every(k=>Array.isArray(db[k])))fail('対応する研究データv2ではありません。');
    const ids=new Set();
    for(const key of collections)for(const r of db[key]){
      if(!r||!present(r.id)||ids.has(r.id)||typeof r.createdAt!=='string'||!Number.isFinite(Date.parse(r.createdAt)))fail('IDの重複または保存時刻の不正があります。');
      ids.add(r.id);
    }
    const sources=new Map(db.sources.map(s=>[s.id,s]));
    for(const s of db.sources){if(!text(s,sourceFields)||!sourceFields.some(k=>present(s[k])))fail('出典の書誌情報がありません。');url(s.url)}
    legacy.validateAnnotations(db.annotations,nodeIds);
    const reference = r => {
      if(r.sourceId!==null && (typeof r.sourceId!=='string'||!sources.has(r.sourceId)))fail('参照先の出典IDがありません。');
      return sources.get(r.sourceId);
    };
    function history(rows,fields){
      const seen=new Map();
      for(const r of rows){
        if(r.supersedes!==null){
          const prev=seen.get(r.supersedes);
          if(!prev||fields.some(k=>r[k]!==prev[k]))fail('改訂元がないか、対象・注釈者が変わっています。');
          if(Date.parse(r.createdAt)<Date.parse(prev.createdAt))fail('改訂時刻が改訂元より前です。');
        }
        seen.set(r.id,r);
      }
    }
    for(const a of db.annotations){
      const s=reference(a);
      if(s && sourceFields.some(k=>a[k]!==s[k]))fail('注釈の書誌情報と参照出典が一致しません。');
      if(!s && sourceFields.some(k=>a[k]!==''))fail('書誌情報のある注釈には出典IDが必要です。');
    }
    // Legacy annotation authors may have changed in v1; preserve that history on migration.
    history(db.annotations,['node']);
    for(const r of db.relations){
      const s=reference(r);
      if(!text(r,['from','to','type','evidence','locator','annotator','confidence','counterexample','basedOn'])||
         !nodeIds.includes(r.from)||!nodeIds.includes(r.to)||!relationTypes.includes(r.type)||
         !confidences.includes(r.confidence)||!present(r.evidence)||!present(r.annotator))fail('関係の対象・型・根拠・注釈者を確認してください。');
      if(r.confidence==='根拠確認済み'&&(!s||!present(s.title)||!present(s.edition)||!present(r.locator)))fail('根拠確認済みには出典・版・箇所が必要です。');
    }
    history(db.relations,['from','to','annotator','basedOn']);
    const targets=new Set([...db.annotations,...db.relations].map(r=>r.id));
    for(const a of db.assessments){
      if(!text(a,['targetId','annotator','position','reason'])||!targets.has(a.targetId)||!positions.includes(a.position)||!present(a.annotator)||!present(a.reason))fail('判断の対象ID・注釈者・区分・理由を確認してください。');
    }
    history(db.assessments,['targetId','annotator']);
    return db;
  }
  function migrate(rows,nodeIds){
    legacy.validateAnnotations(rows,nodeIds);
    const db=empty();
    db.annotations=rows.map(a=>{
      let sourceId=null;
      if(sourceFields.some(k=>present(a[k]))){
        sourceId='legacy-source:'+a.id;
        db.sources.push({id:sourceId,createdAt:a.createdAt,...Object.fromEntries(sourceFields.map(k=>[k,a[k]]))});
      }
      return {...a,sourceId};
    });
    return validate(db,nodeIds);
  }
  function parse(raw,nodeIds){
    const obj=JSON.parse(raw);
    if(obj?.format==='ontocycle-annotations'&&obj.version===1)return migrate(obj.annotations,nodeIds);
    return validate(obj,nodeIds);
  }
  function merge(db,incoming,nodeIds){
    validate(db,nodeIds);validate(incoming,nodeIds);
    const next={...db};
    for(const key of collections){
      const seen=new Map(db[key].map(r=>[r.id,r]));next[key]=[...db[key]];
      for(const row of incoming[key]){
        if(seen.has(row.id)){if(stable(seen.get(row.id))!==stable(row))fail('同じIDで内容が異なります。上書きせず読込を中止しました。')}
        else {next[key].push(row);seen.set(row.id,row)}
      }
    }
    return validate(next,nodeIds);
  }
  function append(db,key,row,nodeIds){
    if(!collections.includes(key))fail('不明な記録種別です。');
    return validate({...db,[key]:[...db[key],row]},nodeIds);
  }
  function tips(rows){const replaced=new Set(rows.map(r=>r.supersedes));return rows.filter(r=>!replaced.has(r.id))}
  function compare(db,targetId,left,right){
    const latest=tips(db.assessments).filter(r=>r.targetId===targetId);
    const a=latest.filter(r=>r.annotator===left),b=latest.filter(r=>r.annotator===right);
    let result='未評価を含む';
    if(left===right)result='異なる注釈者を選択';
    else if(a.length>1||b.length>1)result='改訂が分岐・判断が複数';
    else if(a.length===1&&b.length===1)result=a[0].position===b[0].position?'判断区分が一致':'判断区分が不一致';
    return {left:a,right:b,result};
  }
  function legacyExport(db){return {format:'ontocycle-annotations',version:1,annotations:db.annotations.map(({sourceId,...row})=>row)}}
  function load(storage,nodeIds){
    const raw=storage.getItem('ontocycle-research-v2');
    if(raw!==null)return {db:parse(raw,nodeIds),raw,migrated:false};
    const old=storage.getItem('ontocycle-annotations-v1');
    return {db:old===null?empty():migrate(JSON.parse(old),nodeIds),raw:null,migrated:old!==null};
  }
  function save(storage,next,expectedRaw,nodeIds){
    validate(next,nodeIds);
    if(storage.getItem('ontocycle-research-v2')!==expectedRaw)fail('別のタブでデータが更新されました。入力を控えて再読込してください。');
    const raw=JSON.stringify(next);storage.setItem('ontocycle-research-v2',raw);return raw;
  }
  return {sourceFields,relationTypes,positions,confidences,empty,validate,migrate,parse,merge,append,tips,compare,legacyExport,load,save};
})();
if(typeof module!=='undefined')module.exports=Research;
