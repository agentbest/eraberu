---
title: "スカウト返信で知人の紹介を申し出られた場合｜ダミー案件を使った確認"
description: "スカウト返信で知人の紹介を申し出られた場合について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "scout"
series: "改善"
target: "スカウト返信で知人の紹介を申し出られた場合"
reader: "company"
tags: ["改善","スカウト代行"]
slug: "scout-reply-referral-alternative-test-case"
related: ["scout-reply-referral-alternative-postmortem","scout-reply-referral-alternative-exceptions","scout-reply-referral-alternative-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「本人の承諾なしに連絡先を集めてしまう」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、通常の処理と、止めるケースを具体例とともに整理します。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>紹介者から公開求人を共有してもらい本人からの連絡を待つ</span></li>
    <li><strong>意図的に再現する例外</strong><span>本人の承諾なしに連絡先を集めてしまう</span></li>
    <li><strong>確認する合格条件</strong><span>第三者の情報を必要以上に持たずに接点を作れる</span></li>
  </ul>
  <p><strong>具体例</strong> 「知人が興味を持つかも」と言われたら、公開求人を渡し応募するかは知人本人に任せる。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連するスカウト代行の実務記事](/media/hub/scout-kaizen/)
