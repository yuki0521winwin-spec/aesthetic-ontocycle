// Public editorial checks, separate from participant notes and self-reported verification.
const EVIDENCE_CHECKS = [
{
  "id": "harman-quadruple-edition-audit",
  "nodes": [
    "ha"
  ],
  "title": "四方対象：英語版・日本語版と候補頁",
  "status": "版の書誌を確認／原典の該当頁は未照合",
  "edition": "The Quadruple Object, Zero Books, 2011, ISBN 9781846947001。日本語：四方対象、岡嶋隆佑監訳、山下智弘・鈴木優花・石井雅巳訳、人文書院、2017、ISBN 9784409030943。",
  "locator": "英語版49–50、100–101、111–113頁などが二次資料の参照候補。日本語版の対応頁は未特定。",
  "url": "https://www.collectiveinkbooks.com/zer0-books/our-books/quadruple-object-the",
  "finding": "出版社の英語版書誌と、版元ドットコムの日本語版書誌を確認。原著の版と邦訳の版を別に扱う。",
  "limit": "本文PDFリンクは取得できず、頁画像も未確認。候補頁を原典照合済みにしない。各命題の候補頁と確認経路はdocs/HARMAN-PRIMARY-REVIEW-2026-12-13.md。",
  "rights": "書誌・短い独自記録のみ。原典の再配布なし。",
  "checkedAt": "2026-12-13",
  "reviewer": "Codexによる編集上の調査（独立専門家ではない）"
},
{
  "id": "harman-art-edition-audit",
  "nodes": [
    "ha"
  ],
  "title": "Art and Objects：RQ・美・版年の照合状況",
  "status": "書誌・公開抜粋・検索索引・二次参照を確認／原典頁画像は未照合",
  "edition": "Art and Objects, Polity。ハードカバーISBN 9781509512676、ペーパーバック9781509512683。販売情報2019年、CiNii書誌2020年。刊記の索引断片も2020年だが画像未確認。",
  "locator": "23–24頁候補：PDF検索索引（24は本文頁の表示あり、23は未確定）。34頁：Taxier 2020注6。39・91・178頁：同注11–13。",
  "url": "https://www.wiley.com/en-us/art-and-objects-p-9781509512676",
  "finding": "公開Preliminary Note抜粋は美をRO–SQの緊張として述べる。検索索引の24頁断片はSO–RQを認知的理解と区別している。RQを美の隠れた成分とする根拠にはならない。",
  "limit": "原著全体・該当頁画像・特定の刷は未確認。2019/2020を異なる版と即断しない。検索断片は仮確認に留め、前後文脈と頁付を原本で再確認する。",
  "rights": "長文引用・原典ファイルの再配布なし。書誌と独自要約のみ。",
  "checkedAt": "2026-12-13",
  "reviewer": "Codexによる編集上の調査（独立専門家ではない）"
},
{
  "id": "howdyshell-2020",
  "nodes": [
    "ha"
  ],
  "title": "Howdyshell：本質論の未決定性への批判",
  "status": "二次研究HTML要旨・第1節を確認",
  "edition": "Stanford Howdyshell, The Essences of Objects: Explicating a Theory of Essence in Object-Oriented Ontology, Open Philosophy 3(1), 2020, 1–10, DOI 10.1515/opphil-2020-0001。",
  "locator": "要旨・第1節。論文全体の書誌頁は1–10、該当印刷頁画像は未確認。",
  "url": "https://www.degruyterbrill.com/document/doi/10.1515/opphil-2020-0001/html",
  "finding": "何が本質的で何が非本質的かを区別する問題を指摘し、独自の補完案を提示する。",
  "limit": "補完案をハーマン自身の確定した定義としない。RQを個体追跡の条件へ直結させないための批判として参照。",
  "rights": "独自要約とリンクのみ。",
  "checkedAt": "2026-12-13",
  "reviewer": "Codexによる編集上の調査（独立専門家ではない）"
},
{
  "id": "harman-fourfold-2010",
  "nodes": [
    "ha"
  ],
  "title": "ハーマン：四項と四つの緊張（2010）",
  "status": "著者論文のHTML本文を部分照合",
  "edition": "Graham Harman, Time, Space, Essence, and Eidos: A New Theory of Causation, Cosmos and History 6(1), 2010, pp. 1–17（論文全体の書誌頁）",
  "locator": "HTML第4節 A Quadruple Cosmology、末尾の四項と緊張の議論。該当印刷頁は未照合。",
  "url": "https://cosmosandhistory.org/index.php/journal/article/view/133",
  "finding": "対象／性質と実在／現れを区別し、SO–SQ＝時間、RO–SQ＝空間、RO–RQ＝本質、SO–RQ＝エイドスという対応を確認。本文はintentional objectという語も用いる。",
  "limit": "2011年The Quadruple Objectの特定版・頁、2019年Art and Objects本文は未照合。茶の三事例と型定義は本プロジェクトの仮説。理論の真実性や美的効果は未実証。",
  "rights": "本文は再配布せず独自要約とリンクのみ。",
  "checkedAt": "2026-12-13",
  "reviewer": "Codexによる編集上の照合（独立専門家ではない）"
},
{
  "id": "taxier-2020",
  "nodes": [
    "ha"
  ],
  "title": "Taxier：対象指向の美的解釈への内部批判",
  "status": "二次研究のHTML要旨・導入・第2節・第6節・結論と注を確認",
  "edition": "Eric Taxier, Two Ambiguities in Object-Oriented Aesthetic Interpretation, Open Philosophy, 2020, DOI 10.1515/opphil-2020-0139",
  "locator": "HTML本文と注。599–603頁候補は本文転記の頁標識による。論文頁画像は未照合。",
  "url": "https://www.degruyterbrill.com/document/doi/10.1515/opphil-2020-0139/html",
  "finding": "allureのRO–SQへの位置付けを紹介し、SO–SQの美的解釈などに曖昧さを指摘する。四項を置くだけで美の分類が一義的に決まるわけではない。",
  "limit": "原著34頁（美）、39・91・178頁（SO–SQの位置付け）は二次資料の注による候補。鑑賞者の関与と、経験の内側／存在論の外側の区別を参照するが、茶への適用は独自仮説。原著照合済みとはしない。",
  "rights": "長文引用・本文の再配布なし。",
  "checkedAt": "2026-12-13",
  "reviewer": "Codexによる編集上の照合（独立専門家ではない）"
},
  {
    "id": "okakura-iv",
    "nodes": [
      "ok",
      "imagine"
    ],
    "title": "岡倉天心：不完全性と想像力",
    "status": "電子本文の該当箇所を確認",
    "edition": "The Book of Tea / Project Gutenberg #769（2016-01-17更新）",
    "locator": "第IV章 The Tea-Room：冒頭の数寄屋の説明と、非対称性の説明",
    "url": "https://www.gutenberg.org/cache/epub/769/pg769-images.html",
    "finding": "未完成なものを想像で補い、客自身との関係で茶室の効果を完成するという記述がある。",
    "limit": "印刷初版・邦訳頁は未照合。「空なら必ず美しい」や因果効果の証明ではない。",
    "rights": "電子版の本文はリンクで参照し、ここでは独自の短い要約のみ。",
    "checkedAt": "2026-12-13",
    "reviewer": "Codexによる資料照合（独立した専門家レビュー未実施）"
  },
  {
    "id": "yanagi-homon",
    "nodes": [
      "ya",
      "other"
    ],
    "title": "柳宗悦：不二と他力",
    "status": "電子本文の該当箇所を確認",
    "edition": "青空文庫『民藝四十年』所収「美の法門」／底本：岩波文庫1984年第1刷・2011年第29刷",
    "locator": "「美の法門」五・六（不二の美と他力門）",
    "url": "https://www.aozora.gr.jp/cards/001520/files/54958_53049.html",
    "finding": "美醜の二分を越える美と、仏の力に任せる他力門が論じられている。",
    "limit": "初出私家本・印刷頁は未照合。「計算論的他力」は本プロジェクトの類比であり柳の主張ではない。直観と知識の独立性も今回未照合。",
    "rights": "本文転載なし。底本情報を明示した独自要約。",
    "checkedAt": "2026-12-13",
    "reviewer": "Codexによる資料照合（独立した専門家レビュー未実施）"
  },
  {
    "id": "dewey-iii",
    "nodes": [
      "de",
      "tea"
    ],
    "title": "デューイ：行為と受容",
    "status": "公開抜粋を確認・版照合は未完",
    "edition": "Western Oregon University公開教材：Art as Experience (1934) 第III章抜粋",
    "locator": "PDF第7・9ページ（PDF内の位置。印刷本の頁ではない）",
    "url": "https://people.wou.edu/~girodm/611/Dewey.pdf",
    "finding": "行為と受容の関係を経験の構造として論じる箇所を確認。",
    "limit": "教材には説明の挿入もある。原刊本との逐字照合は未完。茶事への応用は独自仮説。",
    "rights": "本文転載なし。教材の再配布許諾は未確認。",
    "checkedAt": "2026-12-13",
    "reviewer": "Codexによる資料照合（独立した専門家レビュー未実施）"
  },
  {
    "id": "harman-barad",
    "nodes": [
      "ha",
      "ba"
    ],
    "title": "ハーマンによるバラッド批判",
    "status": "著者論文の該当箇所を確認",
    "edition": "Graham Harman, Rhizomes 30 (2016)",
    "locator": "Abstractおよび本文の実在論・関係主義を論じる前半",
    "url": "https://rhizomes.net/issue30/harman.html",
    "finding": "存在論上の対立を述べる一方、思考と死んだ物質の二分を退ける点では共通性を認める。",
    "limit": "ハーマンの批判を確認したのであって、バラッドの本そのものを照合したとはしない。「対立」の一本の線では共通性が落ちる。",
    "rights": "本文転載なし。著者論文へのリンクと独自要約。",
    "checkedAt": "2026-12-13",
    "reviewer": "Codexによる資料照合（独立した専門家レビュー未実施）"
  },
  {
    "id": "hisamatsu-bibliography",
    "nodes": [
      "hi",
      "self",
      "quiet"
    ],
    "title": "久松真一：英訳OCRの部分確認",
    "status": "英訳OCRを確認・頁画像と日本語版は未照合",
    "edition": "Zen and the Fine Arts, Gishin Tokiwa訳、Kodansha International。公開OCRの版表示：初版1971／初ペーパーバック1982、ISBN 0-87011-519-7",
    "locator": "英訳目次：The Seven Characteristics p.28、Zen and the Seven Characteristics p.53。列挙はOCR上p.29、無相の自己との関係はp.53（頁画像未確認）",
    "url": "https://www.academia.edu/143504226/S_Hisamatsu_Zen_and_the_Fine_Arts",
    "finding": "七性格を相互に不可分・同等の重要性を持つものとして列挙し、無相の自己をその根源とする記述を公開OCRで確認。",
    "limit": "OCR誤読・当該刷の同定は未検証。日本語『禅と美術』墨美社1958の本文・対応頁は未照合。七つの独立した得点や最適化指標としては扱わない。",
    "rights": "公開OCRへのリンクと独自要約のみ。英訳・図版の再配布許諾は未確認。",
    "checkedAt": "2026-12-13",
    "reviewer": "Codexによる資料照合（独立した専門家レビュー未実施）"
  },
  {
    "id": "danto-pending",
    "nodes": [
      "da",
      "context"
    ],
    "title": "ダントー：視覚的に同じ作品と物",
    "status": "第1章の本文・印刷頁を画像で部分照合",
    "edition": "The Transfiguration of the Commonplace, Harvard University Press, 1981に対応する第1章スキャン。スキャンに奥付なし、刷は未確定",
    "locator": "第1章 Works of Art and Mere Real Things、pp.1–3（公開PDF第1–2ページ。p.1は章冒頭と次頁2から同定）",
    "url": "https://pcnw.org/files/Danto.pdf",
    "finding": "同じ外観の赤い面を、異なる作品や単なる物として並べる思考実験を確認。p.2では作品への美的・批評的評価と、作品であることの区別を論じる。",
    "limit": "第2章の歴史的文脈の議論・全著作・邦訳・刷は未照合。同名1974年論文とは別資料。茶碗の事例は本研究の類比。",
    "rights": "章スキャンを再配布せずリンクと独自要約のみ。",
    "checkedAt": "2026-12-13",
    "reviewer": "Codexによる資料照合（独立した専門家レビュー未実施）"
  },
  {
    "id": "sibley-pending",
    "nodes": [
      "si",
      "taste"
    ],
    "title": "シブリー：原論文の書誌と照合候補頁",
    "status": "書誌・候補頁を確認・原論文本文は未照合",
    "edition": "Aesthetic Concepts, The Philosophical Review 68(4), October 1959, pp.421–450, DOI 10.2307/2182490",
    "locator": "掲載範囲421–450頁。命題の候補p.427、批評家の働きp.443（二次文献による頁指定、原論文では未照合）",
    "url": "https://www.jstor.org/stable/2182490",
    "finding": "原論文の識別情報と、次に確認する頁を絞り込んだ。本文の確認済み命題は今回追加していない。",
    "limit": "JSTORと大学掲載PDFから本文を取得できず。2001年再録版の頁と混同しない。非美的条件からの論理的保証の否定を、統計的予測不可能へ拡張しない。",
    "rights": "原典の引用や上流データは転載しない。",
    "checkedAt": "2026-12-13",
    "reviewer": "Codexによる資料照合（独立した専門家レビュー未実施）"
  },
  {
    "id": "barad-2007-iv",
    "nodes": [
      "ba"
    ],
    "title": "バラッド：内部作用と行為的切断",
    "status": "2007年書籍の本文・印刷頁を画像で部分照合",
    "edition": "Meeting the Universe Halfway: Quantum Physics and the Entanglement of Matter and Meaning, Duke University Press, 2007（標題紙確認、刷は未確定）",
    "locator": "第4章、pp.139–141（公開PDF第7–8ページ。標題紙は第3ページ）",
    "url": "https://ificantdance.studio/devikaChotoeBodiesAndTechnologies/downloads/Karen-Barad-Meeting-the-Universe-Half-Way-Chapter-4-Angential-Realism.pdf",
    "finding": "p.139で既存の独立した関係項を前提としない内部作用、p.140で現象内の関係項・切断・客観性、p.141で行為性を属性ではなく再構成として論じる。",
    "limit": "切断は人の任意の主観的選択ではない。茶事への応用やハーマンとの統合は実証されていない。全章・邦訳・注の照合は未完。",
    "rights": "原典PDF・頁画像は公開物に含めず、独自要約のみ。",
    "checkedAt": "2026-12-13",
    "reviewer": "Codexによる資料照合（独立した専門家レビュー未実施）"
  }
];
if(typeof module!=='undefined')module.exports={EVIDENCE_CHECKS};
