---
title: "複数担当でスカウト返信を分類する方法｜ダミー案件を使った確認"
description: "複数担当でスカウト返信を分類する方法について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "scout"
series: "改善"
target: "複数担当でスカウト返信を分類する方法"
reader: "company"
tags: ["改善","スカウト代行"]
slug: "scout-reply-classification-calibration-test-case"
related: ["scout-reply-classification-calibration-postmortem","scout-reply-classification-calibration-exceptions","scout-reply-classification-calibration-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「同じ返信を担当者ごとに前向きと質問へ分けて集計する」という事態を避けるには、複数担当でスカウト返信を分類する方法における判断の前提を先にそろえます。通常の処理と、止めるケースを、実務で確認できる形にします。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>個人を特定しない返信例で分類ルールをそろえる</span></li>
    <li><strong>意図的に再現する例外</strong><span>同じ返信を担当者ごとに前向きと質問へ分けて集計する</span></li>
    <li><strong>確認する合格条件</strong><span>集計の分類と実務上の次の行動が一致する</span></li>
  </ul>
  <p><strong>具体例</strong> 「まず条件を教えてください」は、面談希望に数える前に条件の質問として扱う。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連するスカウト代行の実務記事](/media/hub/scout-kaizen/)
