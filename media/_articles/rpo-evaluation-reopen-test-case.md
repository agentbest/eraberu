---
title: "確定前の面接評価に事実誤認が見つかった場合｜ダミー案件を使った確認"
description: "確定前の面接評価に事実誤認が見つかった場合について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "確定前の面接評価に事実誤認が見つかった場合"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-evaluation-reopen-test-case"
related: ["rpo-evaluation-reopen-postmortem","rpo-evaluation-reopen-exceptions","rpo-evaluation-reopen-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「修正経緯が見えず評価が恣意的に変更されたように見える」という事態を避けるには、確定前の面接評価に事実誤認が見つかった場合における判断の前提を先にそろえます。通常の処理と、止めるケースを、実務で確認できる形にします。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>評価者に事実を照会し修正理由と再確認者を残す</span></li>
    <li><strong>意図的に再現する例外</strong><span>修正経緯が見えず評価が恣意的に変更されたように見える</span></li>
    <li><strong>確認する合格条件</strong><span>評価の修正と採否判断の変更を別々に追える</span></li>
  </ul>
  <p><strong>具体例</strong> 経験年数を読み違えた場合は、その項目を訂正したうえで他項目の根拠も変わるか確認する。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
