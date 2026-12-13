(() => {
  const key='ontocycle-annotations-v1', ids=NODES.map(n=>n.id);
  const panel=$('annotations'), form=$('annotation-form'), list=$('annotation-list');
  const status=$('annotation-status');
  let rows=[],editing=null,blocked=false,raw=null;
  const labels={node:'対象概念',kind:'記述の区分',claim:'命題・解釈・短い引用',author:'原典の著者',title:'原典の書名',edition:'版・刊年',locator:'頁・章・節などの箇所',url:'出典URL',rights:'権利状況・引用の根拠',annotator:'注釈者（仮名可）',verification:'確認状況',counterexample:'反例・異論・代替解釈'};
  for(const name of ANNOTATION_FIELDS){
    const label=el('label',labels[name],form);label.htmlFor='annotation-'+name;
    const choices=name==='node'?NODES.map(n=>[n.id,n.label]):name==='kind'?ANNOTATION_KINDS.map(x=>[x,x]):name==='verification'?['未照合','原典照合済み'].map(x=>[x,x]):null;
    const field=el(choices?'select':['claim','counterexample'].includes(name)?'textarea':'input',undefined,form);
    field.id='annotation-'+name;field.name=name;
    if(choices) choices.forEach(([value,text])=>option(field,value,text));
    if(['claim','annotator'].includes(name))field.required=true;
    if(name==='url')field.type='url';
  }
  const submit=el('button','注釈を端末内に保存',form);submit.type='submit';
  const cancel=el('button','新規注釈に戻る',form);cancel.type='button';cancel.hidden=true;
  const recovery=$('annotation-recovery');
  try{raw=localStorage.getItem(key);rows=validateAnnotations(raw===null?[]:JSON.parse(raw),ids)}catch{
    blocked=true;status.textContent='保存済み注釈を読み込めません。上書きを停止しました。復旧用出力で元データを保存してください。';
    recovery.hidden=raw===null;
  }
  submit.disabled=blocked;$('annotation-import').disabled=blocked;
  recovery.onclick=()=>downloadNote(raw,'ontocycle-annotations-recovery.txt','text/plain');
  function reset(){editing=null;form.reset();cancel.hidden=true;submit.textContent='注釈を端末内に保存';$('annotation-node').disabled=false}
  cancel.onclick=reset;
  function persist(next){
    if(blocked)return false;
    try{localStorage.setItem(key,JSON.stringify(next));rows=next;render();return true}
    catch{status.textContent='保存に失敗しました。入力内容は保持しています。容量や端末の設定を確認してください。';return false}
  }
  function render(){
    list.replaceChildren();
    if(!rows.length)el('p','原典注釈はまだありません。',list);
    const replaced=new Set(rows.map(r=>r.supersedes));
    [...rows].reverse().forEach(r=>{
      const card=el('article',undefined,list);card.className='record';
      el('h3',NODES.find(n=>n.id===r.node).label+' · '+r.kind,card);
      el('p',(replaced.has(r.id)?'改訂前 · ':'')+r.verification+' · '+r.annotator+' · '+r.createdAt,card).className='muted';
      for(const name of ['claim','author','title','edition','locator','url','rights','counterexample'])
        el('p',labels[name]+'：'+(r[name]||'未記録'),card);
      el('small','ID: '+r.id+(r.supersedes?' / 改訂元: '+r.supersedes:''),card);
      const edit=el('button','この注釈を改訂',card);edit.type='button';edit.disabled=blocked;
      edit.onclick=()=>{
        editing=r.id;
        ANNOTATION_FIELDS.forEach(k=>$('annotation-'+k).value=r[k]);
        $('annotation-node').disabled=true;
        submit.textContent='改訂を追加保存';cancel.hidden=false;
        status.textContent='元の注釈を残して改訂を追加します。';$('annotation-claim').focus();
      };
    });
  }
  form.onsubmit=e=>{
    e.preventDefault();if(blocked)return;
    try{
      const draft=Object.fromEntries(ANNOTATION_FIELDS.map(k=>[k,$('annotation-'+k).value]));
      const next=appendAnnotation(rows,draft,ids,crypto.randomUUID(),new Date().toISOString(),editing);
      if(persist(next)){reset();status.textContent='端末内に保存しました。公開サイトやGitHubへは送信されません。'}
    }catch(err){status.textContent=err.message}
  };
  $('annotation-export').onclick=()=>downloadNote(JSON.stringify({format:'ontocycle-annotations',version:1,annotations:rows},null,2),'ontocycle-annotations.json','application/json');
  $('annotation-import').onchange=async e=>{
    if(blocked||!e.target.files.length)return;
    try{
      const obj=JSON.parse(await e.target.files[0].text());
      if(obj?.format!=='ontocycle-annotations'||obj.version!==1)throw Error('対応する原典注釈JSONではありません。');
      validateAnnotations(obj.annotations,ids);
      const next=[...rows];
      for(const item of obj.annotations){
        const existing=next.find(r=>r.id===item.id);
        if(existing){
          if([...ANNOTATION_FIELDS,'id','createdAt','supersedes'].some(k=>existing[k]!==item[k]))throw Error('同じIDの異なる注釈があります。上書きせず中止しました。');
        }else next.push(item);
      }
      validateAnnotations(next,ids);
      if(persist(next))status.textContent='注釈を読み込みました。既存の同一注釈は重複追加していません。';
    }catch(err){status.textContent=err.message}
    e.target.value='';
  };
  render();
})();
