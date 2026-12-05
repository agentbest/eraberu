---
title: "面接後に評価が未提出のときの催促｜ダミー案件を使った確認"
description: "面接後に評価が未提出のときの催促について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "面接後に評価が未提出のときの催促"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-feedback-reminder-test-case"
related: ["rpo-feedback-reminder-postmortem","rpo-feedback-reminder-exceptions","rpo-feedback-reminder-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「急ぐ案件と通常案件が同じ催促で埋もれる」という事態を避けるには、面接後に評価が未提出のときの催促における判断の前提を先にそろえます。通常の処理と、止めるケースを、実務で確認できる形にします。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>候補者への返答期限に近い評価を優先して依頼する</span></li>
    <li><strong>意図的に再現する例外</strong><span>急ぐ案件と通常案件が同じ催促で埋もれる</span></li>
    <li><strong>確認する合格条件</strong><span>判断待ちと評価未入力の案件を区別できる</span></li>
  </ul>
  <p><strong>具体例</strong> 翌日に候補者へ結果連絡する案件は、面接官に期限と必要な評価項目を明記する。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
