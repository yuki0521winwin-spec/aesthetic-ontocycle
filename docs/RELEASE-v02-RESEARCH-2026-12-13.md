# v0.2研究機能の公開確認 2026-12-13

公開サイト：https://yuki0521winwin-spec.github.io/aesthetic-ontocycle/
配信コード：dd9b09d7ecabcd2e883c9d4b499de0ea99b37720

## 実装
独立した出典台帳、共有sourceId、関係型・根拠・反例の改訂、同一版への複数注釈者の判断比較、v2 JSON入出力とv1移行。判断の区分と理由を表示し、未評価・分岐を合意や不一致へ勝手に集約しない。
重要な判断はDECISIONS.md、形式と移行の制約はANNOTATIONS.md、研究上の残課題はROADMAP.mdとADVERSARIAL_REVIEW.mdに記録。

## 確認した事実
- ローカル自動テスト18件、JavaScript構文検査、差分の空白検査が成功。
- localhostで出典登録・共有参照、関係の改訂と旧版保持、A/Bの異論比較、旧版の未評価、Cの判断保留、再読込、v2出力と重複しない再読込を確認。詳細はVALIDATION.md。
- GitHub Test成功：https://github.com/yuki0521winwin-spec/aesthetic-ontocycle/actions/runs/49066253322
- GitHub Publish Pages成功：https://github.com/yuki0521winwin-spec/aesthetic-ontocycle/actions/runs/49066253296
- 公開先の8ファイルがHTTP 200でローカルとバイト単位で一致。
- 公開URLのChromeで出典台帳・関係編集・注釈者比較の画面を確認。PCA累積寄与率71.3%。取得したブラウザエラーログなし。
- docs/CONVERSATION.mdとSTATE.mdはPagesで404。検証用の架空データは配信内容に含めていない。

## 限界
原典の学術的照合や複数人による独立した研究実験を行ったという意味ではない。モバイル、実ブラウザでの破損データ注入・同時書込み競合は未検証。v1の互換出力は独立出典ID・関係・判断を失うため、完全なバックアップはv2で行う。
