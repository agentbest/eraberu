---
title: "スカウトから複数資料を案内するときの優先順位｜ダミー案件を使った確認"
description: "スカウトから複数資料を案内するときの優先順位について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "scout"
series: "改善"
target: "スカウトから複数資料を案内するときの優先順位"
reader: "company"
tags: ["改善","スカウト代行"]
slug: "scout-candidate-proposal-links-test-case"
related: ["scout-candidate-proposal-links-postmortem","scout-candidate-proposal-links-exceptions","scout-candidate-proposal-links-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「候補者が会社資料と求人詳細のどちらを先に開くか迷う」という事態を避けるには、スカウトから複数資料を案内するときの優先順位における判断の前提を先にそろえます。通常の処理と、止めるケースを、実務で確認できる形にします。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>候補者が最初に確かめたい資料を一つ目に置く</span></li>
    <li><strong>意図的に再現する例外</strong><span>候補者が会社資料と求人詳細のどちらを先に開くか迷う</span></li>
    <li><strong>確認する合格条件</strong><span>どのリンクで何が分かるか文面上で判断できる</span></li>
  </ul>
  <p><strong>具体例</strong> 職務を知りたい人には求人詳細を先に置き、組織紹介は関心がある場合の補足にする。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連するスカウト代行の実務記事](/media/hub/scout-kaizen/)
