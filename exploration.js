// Authored example and interpretations; no measured or generated participant data.
const FLOWER_CASE={id:'flower-place-v1',title:'同じ花を異なる場所に置く',kind:'仮想の模式図',
 conditions:'同一の花・器の図形を同じ大きさと色で配置。Aは無地の壁、Bは窓枠のある背景。変えるのは背景の構成。照度・距離・匂い・身体の移動を再現した実験ではありません。',
 readings:[
 {id:'attention',node:'imagine',evidence:'okakura-iv',title:'余白が、見る働きを変える？',claim:'背景の余白によって、花の輪郭や続きを想像する働きが変わるかもしれない。',counter:'余白を退屈に感じる、窓枠がある方が花を見つけやすい、どちらも変わらないという場合もある。',boundary:'天心の茶室論を、この図へ応用した仮説。背景の違いによる効果を原典が実証したわけではない。'},
 {id:'relation',node:'ba',evidence:'barad-2007-iv',title:'花と場所を、どう切り分けた？',claim:'花・背景・見る位置をまとめて考えると、何を「花の見え方」と呼んでいるのかが変わるかもしれない。',counter:'図の違いが見えても、存在論としての内部作用を実証したことにはならない。',boundary:'バラッドの議論から考えるための問い。単なる背景効果や人の気分と内部作用を同一視しない。'},
 {id:'object',node:'ha',evidence:'harman-barad',title:'この比較では捉えきれない花は？',claim:'背景との関係を説明しても、花の存在をそれだけで説明し尽くしたことにはならない、という読みがある。',counter:'取り合わせで生じた具体的な差を「捉えきれない」で片付けると、観察を止めてしまう。',boundary:'ハーマンのバラッド批判に基づく解釈候補。両者を一つの理論へ統合しない。'},
 {id:'judgment',node:'si',evidence:'sibley-pending',title:'見えた違いから、美しいと言える？',claim:'「背景に線が少ない」と「静かで美しいと感じる」を分けて記述してみる。',counter:'同じ特徴から落ち着かなさを感じる人や、どちらにも美を感じない人も考えられる。',boundary:'シブリーとの比較のための独自の問い。原論文本文は未照合。候補頁を確認済みとは扱わない。'}]};
function flowerNote(input,id,date){
 for(const k of ['observation','reflection','next','order'])if(typeof input[k]!=='string')throw Error('記録形式が不正です');
 if(!id||!date||!['AB','BA'].includes(input.order))throw Error('記録情報が不正です');
 if(![input.observation,input.reflection,input.next].some(x=>x.trim()))throw Error('気づき、違いなし、保留などを一つ記入してください。');
 if(!Array.isArray(input.readingIds)||input.readingIds.some(x=>!FLOWER_CASE.readings.some(r=>r.id===x)))throw Error('解釈参照が不正です');
 return {kind:'思考実験',title:FLOWER_CASE.title+'（模式図）',date,
 environment:FLOWER_CASE.conditions,event:'図の表示順：'+input.order+'。画面上の比較であり実空間の茶事ではない。',
 experience:input.observation,judgment:input.reflection,
 theory:'次に観察したいこと：'+input.next+'\n検討対象（賛同を意味しない）：'+input.readingIds.map(id=>FLOWER_CASE.readings.find(r=>r.id===id).title).join('／'),
 exploration:{version:1,id,caseId:FLOWER_CASE.id,caseKind:FLOWER_CASE.kind,order:input.order,readingIds:[...input.readingIds],nodeIds:input.readingIds.map(id=>FLOWER_CASE.readings.find(r=>r.id===id).node),evidenceIds:input.readingIds.map(id=>FLOWER_CASE.readings.find(r=>r.id===id).evidence),beforeReading:input.observation,afterReading:input.reflection,next:input.next}};
}
function appendFlowerNote(storage,note,parse){
 const key='ontocycle-records-v1',raw=storage.getItem(key),previous=parse(raw);
 if(previous.some(r=>r.exploration?.id===note.exploration.id))throw Error('この記録は保存済みです');
 const next=[note,...previous];
 if(storage.getItem(key)!==raw)throw Error('別の画面で記録が変わりました。再度保存してください。');
 storage.setItem(key,JSON.stringify(next));return next;
}
if(typeof module!=='undefined')module.exports={FLOWER_CASE,flowerNote,appendFlowerNote};
