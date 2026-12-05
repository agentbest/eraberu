---
title: "リンク先の求人が古くなったときのスカウト対応｜問題が起きた後の振り返り"
description: "リンク先の求人が古くなったときのスカウト対応について、影響の確認から再発防止までを具体例と図解で整理します。"
pillar: "scout"
series: "改善"
target: "リンク先の求人が古くなったときのスカウト対応"
reader: "company"
tags: ["改善","スカウト代行"]
slug: "scout-scout-destination-outdated-postmortem"
related: ["scout-scout-destination-outdated-setup","scout-scout-destination-outdated-handover-card","scout-scout-destination-outdated-two-options"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「送信済みの相手が現在の条件と異なる求人を見る」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、影響の確認から再発防止までを具体例とともに整理します。

## 三つの時刻を分けて書く

問題が最初に起きた時刻、担当者が気付いた時刻、対応した時刻を分けて記録します。分からない時点は推測で埋めず、どの記録があれば判断できるかを書きます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜影響の確認から再発防止まで</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>最初に確認する問題</strong><span>送信済みの相手が現在の条件と異なる求人を見る</span></li>
    <li><strong>事実確認に使う記録</strong><span>送信履歴・旧URL・現行の求人情報</span></li>
    <li><strong>次回の運用で確かめること</strong><span>過去の案内と現在の条件を区別して説明できる</span></li>
  </ol>
  <p><strong>具体例</strong> URLは同じでも勤務条件が更新された場合、候補者との合意済み事項に影響する差分を確認する。</p>
</figure>

## 次回試す変更を一つ選ぶ

報告を増やす前に、担当が必要な情報を受け取る場所と期限を見直します。変更した手順は次の実案件で一度試し、結果を見て継続するか判断します。

[関連するスカウト代行の実務記事](/media/hub/scout-kaizen/)
