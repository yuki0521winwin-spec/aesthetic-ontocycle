// Source annotations are research claims, not additions to the illustrative 8D vectors.
const ANNOTATION_FIELDS = ['node','kind','claim','author','title','edition','locator','url','rights','annotator','verification','counterexample'];
const ANNOTATION_KINDS = ['解釈','仮説','原典の短い引用'];
function validateAnnotation(a, nodeIds) {
  if (!a || !ANNOTATION_FIELDS.every(k=>typeof a[k]==='string') ||
      !nodeIds.includes(a.node) || !ANNOTATION_KINDS.includes(a.kind) ||
      !['未照合','原典照合済み'].includes(a.verification) ||
      !a.claim.trim() || !a.annotator.trim()) throw Error('対象・命題・注釈者・区分を確認してください。');
  if (a.url && !/^https?:\/\//i.test(a.url)) throw Error('URLはhttpまたはhttpsで記録してください。');
  if (a.verification==='原典照合済み' && ['author','title','edition','locator','rights'].some(k=>!a[k].trim()))
    throw Error('原典照合済みには著者・書名・版・頁または箇所・権利状況が必要です。');
  if (a.kind==='原典の短い引用' && a.verification!=='原典照合済み')
    throw Error('原典引用は実際に照合してから記録してください。未確認なら解釈・仮説を選択してください。');
  return a;
}
function validateAnnotations(rows, nodeIds) {
  if (!Array.isArray(rows)) throw Error('注釈一覧ではありません。');
  const seen = new Map();
  for (const row of rows) {
    validateAnnotation(row,nodeIds);
    if (typeof row.id!=='string' || !row.id || seen.has(row.id) ||
        typeof row.createdAt!=='string' || !Number.isFinite(Date.parse(row.createdAt)) ||
        !(row.supersedes===null || typeof row.supersedes==='string')) throw Error('注釈ID・時刻・履歴が不正です。');
    if (row.supersedes!==null && (!seen.has(row.supersedes) || seen.get(row.supersedes).node!==row.node))
      throw Error('改訂元の注釈がないか、対象が異なります。');
    seen.set(row.id,row);
  }
  return rows;
}
function appendAnnotation(rows, draft, nodeIds, id, createdAt, supersedes=null) {
  const next=[...rows,{...draft,id,createdAt,supersedes}];
  return validateAnnotations(next,nodeIds);
}
if(typeof module!=='undefined') module.exports={ANNOTATION_FIELDS,validateAnnotation,validateAnnotations,appendAnnotation};
