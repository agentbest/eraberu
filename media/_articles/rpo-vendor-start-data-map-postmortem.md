---
title: "新しい採用代行へ既存案件を渡す際の項目対応｜問題が起きた後の振り返り"
description: "新しい採用代行へ既存案件を渡す際の項目対応について、影響の確認から再発防止までを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "新しい採用代行へ既存案件を渡す際の項目対応"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-vendor-start-data-map-postmortem"
related: ["rpo-vendor-start-data-map-setup","rpo-vendor-start-data-map-handover-card","rpo-vendor-start-data-map-two-options"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「旧台帳の「対応済」と新台帳の「完了」で意味が異なる」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、影響の確認から再発防止までを具体例とともに整理します。

## 三つの時刻を分けて書く

問題が最初に起きた時刻、担当者が気付いた時刻、対応した時刻を分けて記録します。分からない時点は推測で埋めず、どの記録があれば判断できるかを書きます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜影響の確認から再発防止まで</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>最初に確認する問題</strong><span>旧台帳の「対応済」と新台帳の「完了」で意味が異なる</span></li>
    <li><strong>事実確認に使う記録</strong><span>旧台帳の状態名・新台帳の状態名・例外案件</span></li>
    <li><strong>次回の運用で確かめること</strong><span>作業中と完了を混同せず移行できる</span></li>
  </ol>
  <p><strong>具体例</strong> 対応済が「候補者へ連絡済」を指す場合は、選考終了に変換しない。</p>
</figure>

## 次回試す変更を一つ選ぶ

報告を増やす前に、担当が必要な情報を受け取る場所と期限を見直します。変更した手順は次の実案件で一度試し、結果を見て継続するか判断します。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
