(() => {
 const root=$('explore');
 root.innerHTML=`<div class="panel explore-intro"><div class="eyebrow">見る → 言葉にする → 読みを比べる</div><h2>同じ花。場所が変わると、何が見える？</h2><p>まず二つの場面を見て、目が留まったところを自由に記してください。好みや正解を選ぶ必要はありません。</p><p class="tag">仮想の模式図 / 実験結果ではありません</p><p id="flower-conditions" class="muted"></p><button id="flower-swap" type="button">左右を入れ替える</button><p id="flower-order" role="status"></p><div id="flower-scenes" class="flower-grid"></div><p class="muted">図を見づらい場合：Aは無地の壁の前、Bは格子状の窓枠の前。花・器の図形、色、大きさは同じです。画面の色は実際の照度を表しません。</p></div>
 <div class="panel"><h2>1. あなたには、どう見えましたか</h2><label for="flower-observation">目が留まったところ・感じたこと（任意）</label><textarea id="flower-observation" placeholder="違いがない、分からない、何も感じない、でも構いません。"></textarea><p class="muted">入力はこの画面の下書きです。保存するまで再読込で失われます。個人情報は書かないでください。</p><button id="flower-reveal" type="button" aria-expanded="false" aria-controls="flower-readings">概念・原典・反例へ進む（未記入でも可）</button></div>
 <div id="flower-readings" hidden><div class="panel"><h2 id="flower-readings-title" tabindex="-1">2. ひとつの見方に決めず、読み比べる</h2><p>以下は研究者が用意した解釈候補です。あなたの記述を分析・診断した結果ではありません。最初の記述は保持し、読み進めた後の考えを別に記録します。</p><div id="flower-before" class="record"></div><div id="flower-reading-cards" class="flower-grid"></div></div>
 <div class="panel"><h2>3. 説明できないことと、次の観察</h2><label for="flower-reflection">読み比べた後の考え・合わない解釈・説明できないこと</label><textarea id="flower-reflection"></textarea><label for="flower-next">次に実際の場所で確かめたいこと</label><textarea id="flower-next" placeholder="何を変え、何を同じにするか。結果を決めずに書いてみてください。"></textarea><p class="muted">例えば同じ花と器を移し、背景・光・見る位置を一度に変えすぎないよう記録する。画面での気づきが実空間でも起きるかは未確認です。</p><div class="row"><button id="flower-unknown" type="button">未分類の概念を見に行く</button><button id="flower-save" type="button">この探索を端末の研究ノートに保存</button><button id="flower-notes" type="button">保存した研究ノートを見る</button></div><p id="flower-save-status" role="status"></p><p class="muted">自動送信はしません。「茶事の記録」のJSON出力に含まれます。保存は追記で、以前の記録を変更しません。</p></div></div>`;
 $('flower-conditions').textContent=FLOWER_CASE.conditions;
 const shape='<path d="M198 222 Q218 167 199 109" fill="none" stroke="#566b48" stroke-width="5"/><path d="M207 180 Q164 152 174 139 Q204 139 207 180M205 161 Q241 127 247 146 Q240 167 205 161" fill="#77805a"/><g fill="#d3a499"><ellipse cx="199" cy="101" rx="13" ry="24"/><ellipse cx="199" cy="101" rx="13" ry="24" transform="rotate(60 199 101)"/><ellipse cx="199" cy="101" rx="13" ry="24" transform="rotate(120 199 101)"/></g><circle cx="199" cy="101" r="7" fill="#dcc594"/><path d="M177 216 Q172 240 182 263 L220 263 Q230 240 225 216Z" fill="#9a8970"/><ellipse cx="201" cy="216" rx="24" ry="5" fill="#665d50"/>';
 let order='AB',before='',observedOrder='AB',revealed=false;
 function scenes(){
  $('flower-scenes').replaceChildren();
  for(const key of order){const fig=el('figure',undefined,$('flower-scenes'));fig.className='flower-scene';
   const title=key==='A'?'A｜無地の壁の前':'B｜窓枠の前';
   fig.innerHTML='<svg viewBox="0 0 400 300" role="img" aria-label="'+title+'、同一の花と器の模式図"><rect width="400" height="300" fill="#c1b5a0"/>'+(key==='B'?'<rect x="30" y="25" width="340" height="203" fill="#c1b5a0" stroke="#766f61" stroke-width="8"/><path d="M112 25V228M288 25V228M30 77H370M30 170H370" stroke="#766f61" stroke-width="7"/>':'')+'<path d="M0 269H400V300H0Z" fill="#766452"/>'+shape+'</svg>';
   el('figcaption',title,fig);
  }$('flower-order').textContent='表示順：'+order.split('').join(' → ');
 }
 scenes();$('flower-swap').onclick=()=>{order=order==='AB'?'BA':'AB';scenes()};
 function navigate(id){document.querySelector('#nav [data-tab="'+id+'"]').click();}
 function toConcept(id){choose(id);$('filter').value='すべて';if(id==='unknown'){$('mode').value='layers';$('mode').onchange()}navigate('atlas');$('pick').focus()}
 const back=el('button','花の比較へ戻る（下書きを保持）');back.type='button';back.onclick=()=>{navigate('explore');$('flower-readings-title').focus()};$('atlas').prepend(back);
 for(const r of FLOWER_CASE.readings){
  const card=el('article',undefined,$('flower-reading-cards'));card.className='panel';el('h3',r.title,card);el('p',r.claim,card);
  el('h4','反例・別の可能性',card);el('p',r.counter,card);el('p',r.boundary,card).className='warning';
  const label=el('label',undefined,card),check=el('input',undefined,label);check.type='checkbox';check.value=r.id;check.className='flower-reading-choice';label.append(' この読みを記録の検討対象にする（賛同ではない）');
  const btn=el('button','概念空間で「'+NODES.find(n=>n.id===r.node).label+'」を見る',card);btn.type='button';btn.onclick=()=>toConcept(r.node);
  const d=el('details',undefined,card);el('summary','原典と確認範囲を読む',d);
  const e=EVIDENCE_CHECKS.find(e=>e.id===r.evidence);
  for(const [label,value] of [['確認状況',e.status],['版',e.edition],['箇所',e.locator],['確認した記述',e.finding],['未確認・限界',e.limit]])el('p',label+'：'+value,d);
  const a=el('a','参照資料を別タブで開く',d);a.href=e.url;a.target='_blank';a.rel='noopener';el('p',e.rights,d).className='muted';
 }
 $('flower-reveal').onclick=()=>{if(!revealed){before=$('flower-observation').value;observedOrder=order;revealed=true;$('flower-observation').readOnly=true;$('flower-before').textContent='読む前の記述：'+(before||'未記入（違いなしという判断ではありません）')+'\n読む前の表示順：'+observedOrder;}
 $('flower-readings').hidden=false;$('flower-reveal').setAttribute('aria-expanded','true');$('flower-readings-title').focus();};
 $('flower-unknown').onclick=()=>toConcept('unknown');$('flower-notes').onclick=()=>navigate('field');
 $('flower-save').onclick=()=>{try{
  if(storageBlocked)throw Error('既存ノートの読込に問題があります。「茶事の記録」の復旧用出力を先に確認してください。');
  const note=flowerNote({observation:before,reflection:$('flower-reflection').value,next:$('flower-next').value,order:observedOrder,readingIds:[...root.querySelectorAll('.flower-reading-choice:checked')].map(x=>x.value)},crypto.randomUUID(),new Date().toISOString());
  records=appendFlowerNote(localStorage,note,readRecords);renderRecords();$('flower-save-status').textContent='研究ノートに保存しました。再保存すると新しい記録として追記します。';
 }catch(e){$('flower-save-status').textContent='保存できませんでした：'+e.message+' 下書きはこの画面に残っています。';}};
 const originalRender=renderRecords;renderRecords=function(){originalRender();[...$('records').children].forEach((card,i)=>{if(records[i]?.exploration?.caseId===FLOWER_CASE.id){const b=el('button','この記録の花の比較を開く',card);b.type='button';b.onclick=()=>{navigate('explore');$('flower-observation').focus()};}})};renderRecords();
})();
