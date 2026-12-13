# AIstheticsのライセンス・互換性確認

確認日：2026-12-13。調査者：Codex。これは取得した版の技術調査であり、権利者による許諾や法的意見ではない。

## 確認した事実
- [原論文](https://contempaesthetics.org/2025/07/14/beauty-and-the-bit-ai-driven-philosophical-aesthetics/) §3.1–3.2は原典、オントロジー、知識グラフ、解釈写像を分ける。§4の比較例はDanto第1章。付録は匿名4open.scienceを案内する。
- 匿名URLは本調査の取得ツールでは取得不可。公開GitHub検索で見つけた候補は[StenDoipanni/AIsthetics](https://github.com/StenDoipanni/AIsthetics)。READMEは名称だけで、論文との明示的な対応説明がない。
- 調査対象をcommit `6bf3b772a0d75d5f2f3e41c039c6daeae91668c0` に固定（commit日時2025-01-22）。論文の説明と対応するDanto、Dewey、SibleyのTSV、Turtle、prompt、可視化が存在する。ただし類似した構成は匿名版との同一性の証明ではない。
- tracked files 71件。ファイル名のlicense/licence/copying/notice候補なし。READMEとテキスト群のlicense/licence/copyright/creativecommons/SPDX検索にも一致なし。画像・PDFの権利表記の網羅的目視は未実施。明示的な再利用許諾は確認できなかった。
- [GitHub公式の説明](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)では、公開されていることだけで利用・改変・再配布のライセンスが付くわけではない。論文ページの学術・教育利用に関する表示を、リポジトリや収録原典へ拡張しない。

## 構文検証
RDFLib 7.1.4で24件のTurtleを各ファイル単位で解析し、24件成功。これは推論整合性・抽出精度・原典照合・LLM再現実験の成功ではない。外部importsは取得していない。
coreは138トリプル、8クラス、9オブジェクトプロパティ、5データプロパティ。core自体にowl:importsはない。namespaceは `http://example.org/philtext/`。公開された永続的語彙サービスとしての運用は未確認。
検証結果と各ファイルSHA-256は[AISTHETICS-AUDIT.json](AISTHETICS-AUDIT.json)。原典引用や上流ファイル本体は本リポジトリへ収録しない。

再検証手順（上流コードを実行しない）：

```sh
git clone https://github.com/StenDoipanni/AIsthetics.git /tmp/AIsthetics-review
git -C /tmp/AIsthetics-review checkout 6bf3b772a0d75d5f2f3e41c039c6daeae91668c0
python3 -m venv /tmp/aisthetics-review-env
/tmp/aisthetics-review-env/bin/pip install rdflib==7.1.4
/tmp/aisthetics-review-env/bin/python scripts/audit-upstream.py /tmp/AIsthetics-review
```

## 互換性の照合表
根拠：[固定版core](https://github.com/StenDoipanni/AIsthetics/blob/6bf3b772a0d75d5f2f3e41c039c6daeae91668c0/AIsthetics/aisthetics-core.ttl)。一致判定でなく対応候補と障害を記す。

| 本システム | 上流の構造 | 判定・失われる情報 |
|---|---|---|
| 概念node | Concept | 種類が混在する本システムの全ノードを哲学概念と同一視できない |
| sourceIdと版 | Work、Author、Page | 本システムは文字列の版・箇所。著作・版・実現物の区別とURI方針が不足 |
| 注釈claim | TextualFactoid、hasText、hasGloss、refersTo | 引用と独自解釈をhasTextへ一括変換してはいけない。原典断片の独立IDと位置が必要 |
| annotator | hasAuthor | 上流では原典著者。注釈者と取り違えない |
| relationの方向・型 | hasRelationWith（対称プロパティ） | 有向の支持・因果の主張・歴史的影響を対称化すると意味が失われる |
| supersedes / basedOn | basedOn（TextualFactoid間の推移プロパティ） | こちらは改訂元／初期関係参照。名前が似ていても同義でない |
| 文体カテゴリ | Analytic/SyntheticStylisticCategory | 本システムには未実装。仮の値を自動付与しない |
| 支持・異論・判断保留、反例、分岐 | coreに対応する専用構造を確認できず | 独自の来歴・判断モデルが必要。削除して輸出しない |

結論：部分的な概念対応は検討できるが、現行JSONはRDF/OWLではなく直接入出力非互換。意味を保った往復互換、OWL推論の整合性、LLM生成再現は未検証。変換器は今回導入しない。

## 未確認と次の判断
- 匿名版と公開候補の同一性、論文使用版のcommit。
- コード・オントロジー・人手注釈・生成物・原典抜粋それぞれの再利用許諾。権利者への連絡は実施していない。
- 論文が言及するFaBiO/DoCO/DOLCE等の再利用を含め、全モジュールの意味的整合性。
- 原典断片・解釈・注釈者を分けた中間形式、双方向変換の損失一覧、専門家による対応表レビュー。
- ライセンス未確認のため上流データの複製・配布や自動取込は保留。現在の独立実装と調査結果のリンク・要約で進める。
