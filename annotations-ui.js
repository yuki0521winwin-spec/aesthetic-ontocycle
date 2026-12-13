(() => {
  const ids=NODES.map(n=>n.id), labelNode=id=>NODES.find(n=>n.id===id)?.label||id;
  let db=Research.empty(),raw=null,blocked=false;
  const edits={annotation:null,relation:null,assessment:null};
  const forms={};
  const message=text=>document.querySelectorAll('.research-status').forEach(e=>e.textContent=text);
  function field(form,prefix,key,label,choices=null,multiline=false,required=false){
    const l=el('label',label,form);l.htmlFor=prefix+'-'+key;
    const e=el(choices?'select':multiline?'textarea':'input',undefined,form);
    e.id=prefix+'-'+key;e.name=key;e.required=required;
    if(choices)choices.forEach(c=>option(e,...(Array.isArray(c)?c:[c,c])));
    if(key==='url')e.type='url';
    return e;
  }
  function setup(name,prefix,definitions){
    const form=$(prefix+'-form');forms[name]=form;
    for(const args of definitions)field(form,prefix,...args);
    const submit=el('button','端末内に保存',form);submit.type='submit';submit.id=prefix+'-save';
    if(name!=='source'){
      const cancel=el('button','新規に戻る',form);cancel.type='button';cancel.hidden=true;cancel.id=prefix+'-cancel';
      cancel.onclick=()=>reset(name,prefix);
    }
    return form;
  }
  const nodes=NODES.map(n=>[n.id,n.label]);
  const sourceLabels={author:'原典の著者',title:'原典の書名',edition:'版・刊年',url:'出典URL',rights:'権利状況・引用の根拠'};
  setup('source','source',Research.sourceFields.map(k=>[k,sourceLabels[k],null,false,k==='title']));
  setup('annotation','annotation',[
    ['node','対象概念',nodes],['kind','記述の区分',['解釈','仮説','原典の短い引用']],
    ['sourceId','注釈の出典',[]],['locator','頁・章・節などの箇所'],
    ['claim','命題・解釈・短い引用',null,true,true],['annotator','注釈者（仮名可）',null,false,true],
    ['verification','確認状況',['未照合','原典照合済み']],['counterexample','反例・異論・代替解釈',null,true]
  ]);
  setup('relation','relation',[
    ['basedOn','元にする初期関係',[['','新規の関係'],...EDGES.map(([a,b,t],i)=>['example-'+i,labelNode(a)+' → '+labelNode(b)+' / '+t])]],
    ['from','関係の始点',nodes],['to','関係の終点',nodes],['type','関係型',[['','選択してください'],...Research.relationTypes.map(x=>[x,x])],false,true],
    ['evidence','この関係を述べる根拠',null,true,true],['sourceId','関係の出典',[]],['locator','根拠の頁・箇所'],
    ['annotator','関係の注釈者（仮名可）',null,false,true],['confidence','関係の確実性',Research.confidences],
    ['counterexample','関係への反例・代替解釈',null,true]
  ]);
  setup('assessment','assessment',[
    ['targetId','判断する記録と版',[]],['annotator','判断者（仮名・同じ人は同じ表記）',null,false,true],
    ['position','判断区分',[['','選択してください'],...Research.positions.map(x=>[x,x])],false,true],
    ['reason','判断の理由・異論',null,true,true]
  ]);
  function values(name){return Object.fromEntries([...forms[name].elements].filter(e=>e.name).map(e=>[e.name,e.value]))}
  function reset(name,prefix){
    forms[name].reset();edits[name]=null;
    for(const e of forms[name].elements)e.disabled=false;
    $(prefix+'-save').disabled=blocked;
    if(name!=='source')$(prefix+'-cancel').hidden=true;
  }
  function populate(select,choices){
    const value=select.value;select.replaceChildren();choices.forEach(c=>option(select,...c));
    if(choices.some(c=>c[0]===value))select.value=value;
  }
  function sourceName(s){return (s.title||'書名未記録')+' / '+(s.edition||'版未記録')+' ['+s.id+']'}
  function meta(){return {id:crypto.randomUUID(),createdAt:new Date().toISOString()}}
  function persist(next){
    if(blocked)return false;
    try{raw=Research.save(localStorage,next,raw,ids);db=next;render();message('端末内に保存しました。公開サイトやGitHubへは送信されません。');return true}
    catch(err){message('保存していません：'+err.message);return false}
  }
  function guard(action){try{if(blocked)throw Error('保存データの復旧または再読込が必要です。');action()}catch(err){message(err.message)}}
  function change(name,prefix,record,locks){
    edits[name]=record.id;
    for(const e of forms[name].elements)if(e.name){e.value=record[e.name]??'';e.disabled=locks.includes(e.name)}
    $(prefix+'-cancel').hidden=false;message('元の版を残して改訂を追加します。');
    forms[name].scrollIntoView({block:'start',behavior:'smooth'});
  }
  forms.source.onsubmit=e=>{e.preventDefault();guard(()=>{
    const next=Research.append(db,'sources',{...values('source'),...meta()},ids);
    if(persist(next))reset('source','source');
  })};
  forms.annotation.onsubmit=e=>{e.preventDefault();guard(()=>{
    const v=values('annotation'),s=db.sources.find(x=>x.id===v.sourceId);
    const row={...Object.fromEntries(Research.sourceFields.map(k=>[k,s?.[k]||''])),...v,sourceId:s?.id||null,...meta(),supersedes:edits.annotation};
    const next=Research.append(db,'annotations',row,ids);if(persist(next))reset('annotation','annotation');
  })};
  forms.relation.onsubmit=e=>{e.preventDefault();guard(()=>{
    const v=values('relation'),row={...v,sourceId:v.sourceId||null,...meta(),supersedes:edits.relation};
    const next=Research.append(db,'relations',row,ids);if(persist(next))reset('relation','relation');
  })};
  forms.assessment.onsubmit=e=>{e.preventDefault();guard(()=>{
    const row={...values('assessment'),...meta(),supersedes:edits.assessment};
    const next=Research.append(db,'assessments',row,ids);if(persist(next)){
      reset('assessment','assessment');$('assessment-targetId').value=row.targetId;
    }
  })};
  $('relation-basedOn').onchange=e=>{
    const edge=EDGES.find((_,i)=>'example-'+i===e.target.value);
    if(edge){$('relation-from').value=edge[0];$('relation-to').value=edge[1];$('relation-type').value=edge[2]}
  };
  function card(parent,title,row,old){
    const c=el('article',undefined,parent);c.className='record';el('h3',title,c);
    el('p',(old?'改訂前 · ':'')+(row.annotator||'')+' · '+row.createdAt,c).className='muted';
    el('small','ID: '+row.id+(row.supersedes?' / 改訂元: '+row.supersedes:''),c);return c;
  }
  function show(c,label,value){el('p',label+'：'+(value||'未記録'),c)}
  function reviewButton(c,id){const b=el('button','この版への判断を記録',c);b.onclick=()=>{
    reset('assessment','assessment');$('assessment-targetId').value=id;
    document.querySelector('[data-tab="comparison"]').click();
  }}
  function render(){
    const choices=[['','出典未記録'],...db.sources.map(s=>[s.id,sourceName(s)])];
    populate($('annotation-sourceId'),choices);populate($('relation-sourceId'),choices);
    const sp=$('source-list');sp.replaceChildren();
    if(!db.sources.length)el('p','出典はまだありません。',sp);
    for(const s of [...db.sources].reverse()){
      const c=card(sp,s.title||'書名未記録',s,false);
      Research.sourceFields.forEach(k=>show(c,sourceLabels[k],s[k]));
    }
    const ap=$('annotation-list');ap.replaceChildren();
    if(!db.annotations.length)el('p','原典注釈はまだありません。',ap);
    const oldA=new Set(db.annotations.map(r=>r.supersedes));
    for(const r of [...db.annotations].reverse()){
      const c=card(ap,labelNode(r.node)+' · '+r.kind,r,oldA.has(r.id));
      show(c,'命題',r.claim);show(c,'確認状況（自己申告）',r.verification);
      show(c,'出典ID',r.sourceId);show(c,'出典',db.sources.find(s=>s.id===r.sourceId)?.title);
      show(c,'箇所',r.locator);show(c,'反例・異論',r.counterexample);
      const b=el('button','この注釈を改訂',c);b.disabled=blocked;
      b.onclick=()=>change('annotation','annotation',r,['node']);reviewButton(c,r.id);
    }
    const rp=$('relation-list');rp.replaceChildren();
    if(!db.relations.length)el('p','端末内の関係はまだありません。初期関係を選んで根拠を付けることもできます。',rp);
    const oldR=new Set(db.relations.map(r=>r.supersedes));
    for(const r of [...db.relations].reverse()){
      const c=card(rp,labelNode(r.from)+' → '+labelNode(r.to)+' / '+r.type,r,oldR.has(r.id));
      for(const [label,value] of [['根拠',r.evidence],['出典ID',r.sourceId],['箇所',r.locator],['確実性（自己申告）',r.confidence],['反例',r.counterexample],['参照した初期関係',r.basedOn]])show(c,label,value);
      const b=el('button','この関係を改訂',c);b.disabled=blocked;b.onclick=()=>change('relation','relation',r,['from','to','annotator','basedOn']);reviewButton(c,r.id);
    }
    const targets=[...db.annotations.map(a=>[a.id,'注釈：'+labelNode(a.node)+' / '+a.claim+' / '+a.annotator+' ['+a.id+']']),...db.relations.map(r=>[r.id,'関係：'+labelNode(r.from)+' → '+labelNode(r.to)+' / '+r.type+' ['+r.id+']'])];
    populate($('assessment-targetId'),targets.length?targets:[['','判断対象がありません']]);
    populate($('compare-target'),targets.length?targets:[['','比較対象がありません']]);
    const people=[...new Set(db.assessments.map(a=>a.annotator))].sort();
    for(const key of ['compare-left','compare-right'])populate($(key),[['','選択してください'],...people.map(x=>[x,x])]);
    const jp=$('assessment-list');jp.replaceChildren();const oldJ=new Set(db.assessments.map(r=>r.supersedes));
    if(!db.assessments.length)el('p','判断はまだありません。',jp);
    for(const r of [...db.assessments].reverse()){
      const c=card(jp,r.position,r,oldJ.has(r.id));show(c,'対象の版ID',r.targetId);show(c,'理由',r.reason);
      const b=el('button','この判断を改訂',c);b.disabled=blocked;b.onclick=()=>change('assessment','assessment',r,['targetId','annotator']);
    }
    researchRelations=Research.tips(db.relations);detail();draw();renderComparison();
  }
  function renderComparison(){
    const p=$('comparison-results');p.replaceChildren();
    const left=$('compare-left').value,right=$('compare-right').value,target=$('compare-target').value;
    if(!target||!left||!right){el('p','同じ記録の版と、比較する2人を選んでください。',p);return}
    const result=Research.compare(db,target,left,right);el('h3',result.result,p);
    const table=el('table',undefined,p),head=el('tr',undefined,el('thead',undefined,table));
    ['注釈者','判断区分','理由・異論'].forEach(x=>{const th=el('th',x,head);th.scope='col'});
    const body=el('tbody',undefined,table);
    for(const [person,rows] of [[left,result.left],[right,result.right]]){
      if(!rows.length){const tr=el('tr',undefined,body);[person,'未評価','記録なし（不一致ではありません）'].forEach(x=>el('td',x,tr))}
      rows.forEach(r=>{const tr=el('tr',undefined,body);[person,r.position,r.reason].forEach(x=>el('td',x,tr))});
    }
    el('p','区分が同じでも理由や意味が一致するとは限りません。自己申告の仮名であり、評価者の独立性は未検証です。',p).className='muted';
  }
  ['compare-left','compare-right','compare-target'].forEach(id=>$(id).onchange=renderComparison);
  $('research-export').onclick=()=>downloadNote(JSON.stringify(db,null,2),'ontocycle-research.json','application/json');
  $('annotation-export').onclick=()=>downloadNote(JSON.stringify(Research.legacyExport(db),null,2),'ontocycle-annotations.json','application/json');
  $('research-import').onchange=async e=>{
    if(blocked||!e.target.files.length)return;
    try{const incoming=Research.parse(await e.target.files[0].text(),ids);persist(Research.merge(db,incoming,ids))}
    catch(err){message('読込を中止しました：'+err.message)}e.target.value='';
  };
  function lock(){blocked=true;Object.values(forms).forEach(f=>f.querySelector('button[type=submit]').disabled=true);$('research-import').disabled=true}
  try{
    const loaded=Research.load(localStorage,ids);db=loaded.db;raw=loaded.raw;
    if(loaded.migrated)message('旧注釈を読み込みました。旧データは変更せず、次回保存から研究データv2へ保存します。');
  }catch(err){
    lock();message('保存データを読み込めません。上書きを停止しました：'+err.message);
    let recovery=null;try{recovery=localStorage.getItem('ontocycle-research-v2')??localStorage.getItem('ontocycle-annotations-v1')}catch{}
    $('annotation-recovery').hidden=recovery===null;
    $('annotation-recovery').onclick=()=>downloadNote(recovery,'ontocycle-research-recovery.txt','text/plain');
  }
  window.addEventListener('storage',e=>{if(e.key==='ontocycle-research-v2'||e.key===null){lock();message('別タブで研究データが更新されました。入力を控えて再読込してください。')}});
  render();
})();
