// Editorial ontology prototype. These records describe claims, not captured real objects.
const FOURFOLD={version:2,feature:'ver.2｜茶の美と四方対象',
 poles:[
 {id:'RO',label:'実在的対象',axis:'対象 / 実在',definition:'関係や記述によって尽くされない対象。',warning:'物理素材の一覧やデータ上のIDそのものではない。'},
 {id:'RQ',label:'実在的性質',axis:'性質 / 実在',definition:'対象が何であるかに関わる、現れに尽くされない性質。',warning:'RQは美しさの隠れた成分ではない。同一個体の追跡・測定値・用途の条件と自動的に同一視しない。'},
 {id:'SO',label:'感覚的対象',axis:'対象 / 現れ',definition:'出会いのなかで、ひとまとまりとして現れる対象。',warning:'単なる性質の束でも、必ず実在物に対応する写しでもない。'},
 {id:'SQ',label:'感覚的性質',axis:'性質 / 現れ',definition:'その出会いで現れる色・手触りなどの性質。',warning:'視覚だけに限定しない。「美しい」という判断とは別に記録する。'}],
 tensions:[
 {id:'time',label:'時間',from:'SO',to:'SQ',question:'現れの変化のなかで、何を同じものと受け取るか。'},
 {id:'space',label:'空間',from:'RO',to:'SQ',question:'現れている特徴によって、対象を語り尽くせるか。'},
 {id:'essence',label:'本質',from:'RO',to:'RQ',question:'対象と、それを何たらしめる性質の関係は何か。同一性を保つ条件の問いと区別して検討する。'},
 {id:'eidos',label:'エイドス',from:'SO',to:'RQ',question:'何を欠けば、この現れをこの対象として捉えられなくなるか。'}],
 sourceIds:['harman-fourfold-2010','harman-quadruple-edition-audit','harman-art-edition-audit','taxier-2020','howdyshell-2020'],
 cases:[
 {...{"essentiality":"この現れを一碗たらしめる性質は何か。円さや容量を候補にしても、変形した器や想像上の器を含めた反例が必要。現時点でRQの内容は未確定。","review":"同じ一碗でも今日は美を感じず、別の客は美しいと言う。個体の持続を認定できても、美的判断は一意に決まらない。","enactment":"器をただ特徴の一覧として見る時と、触れ方・構えが変わる時を区別して記述する。身体が関わったことだけでallureとは認定しない。"},id:'bowl',title:'茶碗を回して見る',object:'この一碗',identity:'同じ個体を手で回すと仮定する。見かけの一致だけで同一個体とは認定しない。',
 encounters:['客Aが正面から見る（時点1）','同じ客Aが回して見る（時点2）'],appearances:['ひとまとまりの茶碗として現れる','別の面でも同じ茶碗として受け取る、という想定'],qualities:['釉の明るい斑が見える','暗い面と指に当たる凹凸が際立つ'],
 ro:'見える面・用途・銘・価格を列挙しても、この一碗を尽くしたとはしない。',rq:'欠け・修復・粉砕のどこで同一個体が失われるか。器として使えることと、この一碗であることを分けて問う。',
 judgment:'客Aは「不揃いな面が、手を止めさせて美しい」と述べる、という仮想判断。',reason:'注意を引く形の差から、ひとつの器へ見直したことを理由候補とする。',counter:'同じ凹凸を持ちにくいと感じる客Bもいる。珍しさ・価格への期待でも注意は止まる。',
 ontology:'茶碗の個体、茶碗という種別、現れ、用途を別にする。修復後の同一性は物質量だけで決めない。',allure:'斑や凹凸を見ても「この器はこれだけではない」と感じる経験を検討する。ただの見づらさ・無知と区別できるか。'},
 {...{"essentiality":"背景が変わっても一本の花として現れる際、何がそのまとまりに不可欠なのか。輪郭が見やすいことや植物種の識別を、そのままRQの把握としない。","review":"背景を変えて美しく感じても、花のRQが変化したとは言えない。逆に花の個体を同じと追跡しても、見え方も判断も変わりうる。","enactment":"花へ向き直る、間合いを変えるなど、客の関与を別の記述として扱う。背景の余白だけを美の十分条件にしない。"},id:'flower',title:'同じ花を異なる場所へ',object:'追跡中の一本の花',identity:'同じ花と器を移動すると仮定する。既存の比較図は同一図形であり、生きた花の移動を観測した証拠ではない。',
 encounters:['客Aが無地の壁の前で見る','同じ客Aが窓枠の前で見る'],appearances:['一本の花としてまとまって見える','背景が変わっても一本の花として捉える、という想定'],qualities:['輪郭の周囲に線が少ない','輪郭の周囲に格子の線がある'],
 ro:'花と背景の取り合わせを説明しても、花の存在をその関係だけへ還元しない、という立場を試す。',rq:'枯れる・花弁が落ちる・別の茎へ取り替えるという変化のうち、何が同一性を失わせるかは未決。',
 judgment:'客Aは「無地の背景で花の姿が静かで美しい」と述べる、という仮想判断。',reason:'輪郭へ注意を向けやすいことを理由候補にする。',counter:'無地を退屈に感じ、格子との交差を美しいと感じる客Bもいる。輪郭の見つけやすさと美は一致しない。',
 ontology:'花・器・背景は別の対象参照。取り合わせ全体をさらに一対象とするかは追加の存在論的主張になる。',allure:'花を配置の効果だけで説明できないという読みを試す。花と場所の切り分けを問うバラッドの読みも残す。'},
 {...{"essentiality":"一服がそもそも一対象かを保留したまま、経験として何を欠くとこの一服と捉えられないかを問う。茶の作法や客の満足を本質の一覧へ置き換えない。","review":"手順が整い、一回の出来事として続いても、緊張や疎外が残る場合がある。手順の充足・出来事の統一・美は別の主張。","enactment":"客は外から採点するだけでなく飲む・待つ・応じる。この参与を記述しても、茶事全体が美的な新対象になったという存在論的結論は追加の仮説。"},id:'tea',title:'一服を一つの出来事とする？',object:'始まりと終わりを仮定した一服',identity:'点て始めから飲み終わりまでを一回とする暫定境界。録画の再生や別の一服は同一の出来事としない。',
 encounters:['客Aが受け取る場面','同じ客Aが飲み終える場面'],appearances:['これからいただく一服としてまとまる','振り返って一続きの一服として受け取る、という想定'],qualities:['湯気・器の温かさ・かすかな音','苦味の余韻・手から離れた器・沈黙'],
 ro:'一服全体に、器・茶・亭主・客の一覧へ還元できない統一があるか。まず対象性そのものを仮説として置く。',rq:'どの中断や参与者の変化で別の出来事になるのか。慣習的な手順を本質と即断しない。',
 judgment:'客Aは「受け取りから余韻までのまとまりが美しい」と述べる、という仮想判断。',reason:'始まりと終わりを関連付けた経験を理由候補とする。',counter:'客Bには緊張や疎外だけが残るかもしれない。連続した経験の成立から独立した実在的対象の存在は導けない。',
 ontology:'出来事の境界と参与関係を明示する。経験の統一と、出来事が実在的対象であるという主張を別にする。',allure:'言葉にしきれない余韻を検討する。「説明できない」をすべて美や撤退の証拠にしない。'}]};
const TEA_TYPES={ObjectReference:'対象参照',Encounter:'出会いの条件',Appearance:'現れの記述',QualityDescription:'性質の記述',IdentityHypothesis:'同一性の仮説',EssentialityQuestion:'本質的性質への問い',Judgment:'美的判断'};
const TEA_RELATIONS={about:['Encounter','ObjectReference'],inEncounter:['Appearance','Encounter'],presents:['QualityDescription','Appearance'],questionsIdentity:['IdentityHypothesis','ObjectReference'],questionsEssentiality:['EssentialityQuestion','Appearance'],judges:['Judgment','Appearance']};
function teaGraph(caseId){
 const c=FOURFOLD.cases.find(c=>c.id===caseId);if(!c)throw Error('未知の事例');
 const prefix='tea-fourfold:'+c.id+':',nodes=[],edges=[];
 const node=(id,type,text,extra={})=>nodes.push({id:prefix+id,type,text,provenance:'authored-synthetic',...extra});
 const edge=(from,type,to)=>edges.push({from:prefix+from,type,to:prefix+to,status:'authored-model'});
 node('object','ObjectReference',c.object,{identityRule:c.identity,objecthood:c.id==='tea'?'hypothesis':'scenario-assumption'});
 for(let i=0;i<2;i++){node('encounter'+i,'Encounter',c.encounters[i]);node('appearance'+i,'Appearance',c.appearances[i],{pole:'SO'});node('quality'+i,'QualityDescription',c.qualities[i],{pole:'SQ'});edge('encounter'+i,'about','object');edge('appearance'+i,'inEncounter','encounter'+i);edge('quality'+i,'presents','appearance'+i)}
 node('identity','IdentityHypothesis',c.rq,{epistemicStatus:'hypothesis'});edge('identity','questionsIdentity','object');
 node('essentiality','EssentialityQuestion',c.essentiality,{theoreticalPole:'RQ',epistemicStatus:'open-question',sourceIds:['harman-fourfold-2010','harman-art-edition-audit']});edge('essentiality','questionsEssentiality',c.id==='tea'?'appearance1':'appearance0');
 node('judgment','Judgment',c.judgment,{reason:c.reason,counterexample:c.counter});edge('judgment','judges',c.id==='tea'?'appearance1':'appearance0');
 return {format:'ontocycle-tea-ontology',schemaVersion:2,caseId:c.id,scope:'仮想事例の記述モデル。実在的対象そのもののデジタル化ではない。RDF/OWL互換は未検証。',sourceIds:[...FOURFOLD.sourceIds],review:{identityAndBeauty:c.review,beholderParticipation:c.enactment,status:"interpretive-hypothesis",sourceIds:["taxier-2020"]},claims:[{pole:"RO",text:c.ro,status:"interpretive-hypothesis",sourceIds:["harman-fourfold-2010"]},{topic:"allure",text:c.allure,status:"interpretive-hypothesis",sourceIds:["taxier-2020"]}],nodes,edges};
}
function validateTeaGraph(g){
 if(g?.format!=='ontocycle-tea-ontology'||g.schemaVersion!==2||!Array.isArray(g.nodes)||!Array.isArray(g.edges))throw Error('形式が不正');
 const ids=new Map();for(const n of g.nodes){if(ids.has(n.id)||!n.id||!TEA_TYPES[n.type]||typeof n.text!=='string'||!n.text.trim()||n.provenance!=='authored-synthetic')throw Error('記述の型またはIDが不正');if(n.pole==='RQ')throw Error('記述・判断・同一性の仮説をRQそのものとしない');if(n.theoreticalPole&&(n.theoreticalPole!=='RQ'||n.type!=='EssentialityQuestion'||n.epistemicStatus!=='open-question'))throw Error('RQへの参照は未解決の問いとして保持する');if(n.type==='EssentialityQuestion'&&(n.theoreticalPole!=='RQ'||n.epistemicStatus!=='open-question'))throw Error('本質的性質への問いの状態が不正');if(n.pole==='RO')throw Error('ROを記述レコードそのものと同一視しない');if(n.type==='Judgment'&&(!n.reason||!n.counterexample))throw Error('判断には理由と反例が必要');ids.set(n.id,n)}
 for(const e of g.edges){const signature=TEA_RELATIONS[e.type];if(!signature||ids.get(e.from)?.type!==signature[0]||ids.get(e.to)?.type!==signature[1])throw Error('関係の参照または定義域・値域が不正')}
 for(const n of g.nodes.filter(n=>n.type==='Appearance'))if(g.edges.filter(e=>e.from===n.id&&e.type==='inEncounter').length!==1)throw Error('現れには一つの出会いが必要');
 for(const n of g.nodes.filter(n=>n.type==='EssentialityQuestion'))if(g.edges.filter(e=>e.from===n.id&&e.type==='questionsEssentiality').length!==1)throw Error('本質的性質への問いには対象とする現れが必要');
 return g;
}
if(typeof module!=='undefined')module.exports={FOURFOLD,TEA_TYPES,TEA_RELATIONS,teaGraph,validateTeaGraph};
