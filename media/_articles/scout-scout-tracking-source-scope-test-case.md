---
title: "スカウトの成果を面談と選考開始に分けて数える方法｜ダミー案件を使った確認"
description: "スカウトの成果を面談と選考開始に分けて数える方法について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "scout"
series: "改善"
target: "スカウトの成果を面談と選考開始に分けて数える方法"
reader: "company"
tags: ["改善","スカウト代行"]
slug: "scout-scout-tracking-source-scope-test-case"
related: ["scout-scout-tracking-source-scope-postmortem","scout-scout-tracking-source-scope-exceptions","scout-scout-tracking-source-scope-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「情報交換のみの面談を応募開始として集計する」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、通常の処理と、止めるケースを具体例とともに整理します。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>面談件数と選考への移行件数を別々に記録する</span></li>
    <li><strong>意図的に再現する例外</strong><span>情報交換のみの面談を応募開始として集計する</span></li>
    <li><strong>確認する合格条件</strong><span>どの段階で変化が起きたかを数字から追える</span></li>
  </ul>
  <p><strong>具体例</strong> 10件の面談のうち正式に応募したのが4件なら、6件の差をそのまま辞退として扱わない。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連するスカウト代行の実務記事](/media/hub/scout-kaizen/)
