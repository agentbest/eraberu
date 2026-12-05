---
title: "シフト求人の勤務可能時間を確認する方法｜ダミー案件を使った確認"
description: "シフト求人の勤務可能時間を確認する方法について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "シフト求人の勤務可能時間を確認する方法"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-workday-schedule-readback-test-case"
related: ["rpo-workday-schedule-readback-postmortem","rpo-workday-schedule-readback-exceptions","rpo-workday-schedule-readback-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「応募者の希望と必須の勤務時間を同じ欄に記録する」という事態を避けるには、シフト求人の勤務可能時間を確認する方法における判断の前提を先にそろえます。通常の処理と、止めるケースを、実務で確認できる形にします。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>本人の希望と求人の必須枠を別欄で照合する</span></li>
    <li><strong>意図的に再現する例外</strong><span>応募者の希望と必須の勤務時間を同じ欄に記録する</span></li>
    <li><strong>確認する合格条件</strong><span>候補者が何曜日の何時を想定しているか確認できる</span></li>
  </ul>
  <p><strong>具体例</strong> 土曜勤務について毎週必須なのか月に数回でよいのかを、求人側の担当者に確認する。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
