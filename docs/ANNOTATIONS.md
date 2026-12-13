# 原典注釈 v0.2プレビュー

既存の概念ノードに出典と解釈を関連付ける最初の実装。研究上の真偽・美的価値を自動認定しない。

## 記録する内容
node（概念ID）、kind（解釈・仮説・原典の短い引用）、claim、author、title、edition、locator、url、rights、annotator、verification、counterexample。
空文字は未記録を意味し、ゼロや否定に置き換えない。idは注釈ID、createdAtは保存時刻であり、原典刊行時刻や体験時刻ではない。supersedesは改訂元ID。元の記録は保持する。

## 保存と互換性
localStorageのontocycle-annotations-v1に保存。暗号化保管庫ではない。出力形式は {format: "ontocycle-annotations", version: 1, annotations: [...]} 。茶事ノートのversion 1 JSONとは別物。
読込では同じID・同じ内容は重複追加せず、同じIDで異なる内容は読込を中止。改訂元より後に改訂を並べる。読込形式の検証完了後に一括保存。破損保存時は上書きを止め、元の文字列を復旧用に出力する。

## 限界と次の開発
原典引用の事実確認は人が行う。入力欄が埋まっていても正しい引用とは限らない。原典の長文や個人情報を入れない。出典の独立ID、関係型編集、注釈者間の比較、RDF/JSON-LD、上流互換性は未実装。8次元の手動注釈に自動変換しない。
