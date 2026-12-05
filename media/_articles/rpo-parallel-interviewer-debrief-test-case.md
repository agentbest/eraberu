---
title: "同時進行の面接を振り返るときの情報整理｜ダミー案件を使った確認"
description: "同時進行の面接を振り返るときの情報整理について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "同時進行の面接を振り返るときの情報整理"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-parallel-interviewer-debrief-test-case"
related: ["rpo-parallel-interviewer-debrief-postmortem","rpo-parallel-interviewer-debrief-exceptions","rpo-parallel-interviewer-debrief-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「別の候補者の記録を参照して評価を決める」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、通常の処理と、止めるケースを具体例とともに整理します。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>会議の議題を候補者IDで区切って根拠を確認する</span></li>
    <li><strong>意図的に再現する例外</strong><span>別の候補者の記録を参照して評価を決める</span></li>
    <li><strong>確認する合格条件</strong><span>議論した事実と判断を対象者ごとに追える</span></li>
  </ul>
  <p><strong>具体例</strong> 同じ苗字の応募者が同日に面接した場合は、開始時に担当職務と候補者IDを読み合わせる。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
