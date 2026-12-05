---
title: "並行するスカウト施策の対象重複｜少数件で試す手順"
description: "並行するスカウト施策の対象重複について、運用開始前の試行と合格条件を整理します。"
pillar: "scout"
series: "運用・費用"
target: "並行するスカウト施策の対象重複"
reader: "company"
tags: ["運用設計","スカウト代行"]
slug: "scout-campaign-overlap-pilot"
related: ["scout-campaign-overlap-intake","scout-campaign-overlap-handover","scout-campaign-overlap-metrics"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

並行するスカウト施策の対象重複では、「同じ候補者に別担当から同日に送信する」ことがあります。この記事では、運用開始前の試行と合格条件を使って、発生前の準備と担当者が取る行動を整理します。

## 試す件数よりケースを選ぶ

問題なく進む例、情報が欠けた例、直前に変更が入った例を一件ずつ用意します。「候補者IDと配信対象の求人ID」はテスト用に作り、実在の候補者や依頼先に通知が飛ばない経路で試します。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜試行から本番までの流れ</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>テスト用に用意</strong><span>候補者IDと配信対象の求人ID</span></li>
    <li><strong>試行で実施</strong><span>配信前に施策横断で候補者を照合する</span></li>
    <li><strong>本番前の確認</strong><span>重複候補に担当求人を一つ割り当てられる</span></li>
  </ol>
</figure>

## 試行の記録を残す

各ケースで「配信前に施策横断で候補者を照合する」を実施し、期待した結果と実際の結果を並べます。手順を聞かなければ進めなかった箇所も未合格とし、記録した担当者以外にもう一度試してもらいます。

## 本番へ進める条件

「重複候補に担当求人を一つ割り当てられる」ことを承認者と確認します。一部のケースだけが通った場合は処理範囲を通った条件に限り、残りは原因と再試行日を決めます。

関連する手順は[スカウト代行の実務記事](/media/hub/scout-unyo/)でも確認できます。
