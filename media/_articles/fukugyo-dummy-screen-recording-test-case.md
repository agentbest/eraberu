---
title: "人事副業で操作手順を録画する前の準備｜ダミー案件を使った確認"
description: "人事副業で操作手順を録画する前の準備について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "fukugyo"
series: "業務別"
target: "人事副業で操作手順を録画する前の準備"
reader: "person"
tags: ["実務スキル","人事副業"]
slug: "fukugyo-dummy-screen-recording-test-case"
related: ["fukugyo-dummy-screen-recording-postmortem","fukugyo-dummy-screen-recording-exceptions","fukugyo-dummy-screen-recording-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「画面の通知や別タブから候補者情報が映る」という事態を避けるには、人事副業で操作手順を録画する前の準備における判断の前提を先にそろえます。通常の処理と、止めるケースを、実務で確認できる形にします。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>録画前に別タブと通知を閉じてダミー操作を確認する</span></li>
    <li><strong>意図的に再現する例外</strong><span>画面の通知や別タブから候補者情報が映る</span></li>
    <li><strong>確認する合格条件</strong><span>見る人が個人情報を含まない説明動画を使える</span></li>
  </ul>
  <p><strong>具体例</strong> 面接案内の設定画面を撮るときは、本番のカレンダーを開かず架空の予定を用意する。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連する人事副業の実務記事](/media/hub/fukugyo-gyomu/)
