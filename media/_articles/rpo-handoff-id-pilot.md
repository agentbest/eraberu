---
title: "採用代行との候補者ID照合｜少数件で試す手順"
description: "採用代行との候補者ID照合について、運用開始前の試行と合格条件を整理します。"
pillar: "rpo"
series: "業務別"
target: "採用代行との候補者ID照合"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-handoff-id-pilot"
related: ["rpo-handoff-id-intake","rpo-handoff-id-handover","rpo-handoff-id-metrics"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

採用代行との候補者ID照合では、「候補者名の表記ゆれで別人の対応履歴を開く」ことがあります。この記事では、運用開始前の試行と合格条件を使って、発生前の準備と担当者が取る行動を整理します。

## 試す件数よりケースを選ぶ

問題なく進む例、情報が欠けた例、直前に変更が入った例を一件ずつ用意します。「ATSの候補者IDと求人ID」はテスト用に作り、実在の候補者や依頼先に通知が飛ばない経路で試します。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜試行から本番までの流れ</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>テスト用に用意</strong><span>ATSの候補者IDと求人ID</span></li>
    <li><strong>試行で実施</strong><span>媒体側IDとの対応表を作る</span></li>
    <li><strong>本番前の確認</strong><span>担当者が同姓の2件を別レコードとして検索できる</span></li>
  </ol>
</figure>

## 試行の記録を残す

各ケースで「媒体側IDとの対応表を作る」を実施し、期待した結果と実際の結果を並べます。手順を聞かなければ進めなかった箇所も未合格とし、記録した担当者以外にもう一度試してもらいます。

## 本番へ進める条件

「担当者が同姓の2件を別レコードとして検索できる」ことを承認者と確認します。一部のケースだけが通った場合は処理範囲を通った条件に限り、残りは原因と再試行日を決めます。

関連する手順は[採用代行の実務記事](/media/hub/rpo-gyomu/)でも確認できます。
