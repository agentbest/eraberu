---
title: "選考結果の自動通知と手動連絡が重なる場合｜ダミー案件を使った確認"
description: "選考結果の自動通知と手動連絡が重なる場合について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "選考結果の自動通知と手動連絡が重なる場合"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-duplicate-rejection-notice-test-case"
related: ["rpo-duplicate-rejection-notice-postmortem","rpo-duplicate-rejection-notice-exceptions","rpo-duplicate-rejection-notice-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「候補者に異なる文面で結果連絡が二重に届く」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、通常の処理と、止めるケースを具体例とともに整理します。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>選考段階ごとの通知経路を確定し送信前に履歴を照合する</span></li>
    <li><strong>意図的に再現する例外</strong><span>候補者に異なる文面で結果連絡が二重に届く</span></li>
    <li><strong>確認する合格条件</strong><span>候補者一人につき決めた経路で結果を伝えられる</span></li>
  </ul>
  <p><strong>具体例</strong> 例外的に電話で結果を伝える段階では、ステータス変更時の自動メール設定を前もって確認する。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
