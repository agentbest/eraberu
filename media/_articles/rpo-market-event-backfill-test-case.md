---
title: "採用イベントの予約者が欠席した場合のフォロー｜ダミー案件を使った確認"
description: "採用イベントの予約者が欠席した場合のフォローについて、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "採用イベントの予約者が欠席した場合のフォロー"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-market-event-backfill-test-case"
related: ["rpo-market-event-backfill-postmortem","rpo-market-event-backfill-exceptions","rpo-market-event-backfill-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「無断欠席をすべて辞退と扱い資料希望者を見落とす」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、通常の処理と、止めるケースを具体例とともに整理します。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>希望を確認した人に限って資料や次回枠を案内する</span></li>
    <li><strong>意図的に再現する例外</strong><span>無断欠席をすべて辞退と扱い資料希望者を見落とす</span></li>
    <li><strong>確認する合格条件</strong><span>参加しなかった人を選考辞退と混同せず記録できる</span></li>
  </ul>
  <p><strong>具体例</strong> 説明会の欠席者に面接応募を迫らず、希望があれば次回の情報を送る。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
