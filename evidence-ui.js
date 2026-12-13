(() => {
  function showChecks(parent, records){
    for(const r of records){
      const card=el('article',undefined,parent);card.className='record';
      el('h3',r.title,card);el('p',r.status,card).className='tag';
      for(const [name,value] of [['参照版',r.edition],['箇所',r.locator],['確認した記述',r.finding],['未確認・限界',r.limit],['扱い',r.rights]])el('p',name+'：'+value,card);
      const link=el('a','参照資料を開く',card);link.href=r.url;
      el('p',r.checkedAt+' / '+r.reviewer,card).className='muted';
    }
  }
  showChecks($('evidence-checks'),EVIDENCE_CHECKS);
  const originalDetail=detail;
  detail=function(){
    originalDetail();
    const records=EVIDENCE_CHECKS.filter(r=>r.nodes.includes(selected));
    if(records.length){el('h3','資料照合の範囲',$('detail'));showChecks($('detail'),records)}
  };
  detail();
})();
