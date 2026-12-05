---
title: "同じ敷地に複数棟ある面接会場の案内｜ダミー案件を使った確認"
description: "同じ敷地に複数棟ある面接会場の案内について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "同じ敷地に複数棟ある面接会場の案内"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-interview-address-building-test-case"
related: ["rpo-interview-address-building-postmortem","rpo-interview-address-building-exceptions","rpo-interview-address-building-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「候補者が同じ住所の別棟へ到着する」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、通常の処理と、止めるケースを具体例とともに整理します。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>地図のリンクに加えて棟と入口を本文に記載する</span></li>
    <li><strong>意図的に再現する例外</strong><span>候補者が同じ住所の別棟へ到着する</span></li>
    <li><strong>確認する合格条件</strong><span>候補者が地図だけに頼らず受付を見つけられる</span></li>
  </ul>
  <p><strong>具体例</strong> 南棟と北棟が同じ住所なら、駅側入口から受付までの目印を一つ添える。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
