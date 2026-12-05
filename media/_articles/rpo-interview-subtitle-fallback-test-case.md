---
title: "オンライン面接で字幕が使えないときの代替｜ダミー案件を使った確認"
description: "オンライン面接で字幕が使えないときの代替について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "オンライン面接で字幕が使えないときの代替"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-interview-subtitle-fallback-test-case"
related: ["rpo-interview-subtitle-fallback-postmortem","rpo-interview-subtitle-fallback-exceptions","rpo-interview-subtitle-fallback-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「字幕を前提とした候補者が内容を追えない」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、通常の処理と、止めるケースを具体例とともに整理します。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>本人と代替手段を確認し必要なら日程を調整する</span></li>
    <li><strong>意図的に再現する例外</strong><span>字幕を前提とした候補者が内容を追えない</span></li>
    <li><strong>確認する合格条件</strong><span>候補者が質問内容を確認できる手段で選考に参加できる</span></li>
  </ul>
  <p><strong>具体例</strong> 字幕が機能しなければ、質問を文字で共有できるか本人に確認してから進める。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
