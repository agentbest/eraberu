---
title: "選考結果の自動通知と手動連絡が重なる場合｜問題が起きた後の振り返り"
description: "選考結果の自動通知と手動連絡が重なる場合について、影響の確認から再発防止までを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "選考結果の自動通知と手動連絡が重なる場合"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-duplicate-rejection-notice-postmortem"
related: ["rpo-duplicate-rejection-notice-setup","rpo-duplicate-rejection-notice-handover-card","rpo-duplicate-rejection-notice-two-options"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「候補者に異なる文面で結果連絡が二重に届く」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、影響の確認から再発防止までを具体例とともに整理します。

## 三つの時刻を分けて書く

問題が最初に起きた時刻、担当者が気付いた時刻、対応した時刻を分けて記録します。分からない時点は推測で埋めず、どの記録があれば判断できるかを書きます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜影響の確認から再発防止まで</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>最初に確認する問題</strong><span>候補者に異なる文面で結果連絡が二重に届く</span></li>
    <li><strong>事実確認に使う記録</strong><span>通知の発火条件・手動連絡予定・送信履歴</span></li>
    <li><strong>次回の運用で確かめること</strong><span>候補者一人につき決めた経路で結果を伝えられる</span></li>
  </ol>
  <p><strong>具体例</strong> 例外的に電話で結果を伝える段階では、ステータス変更時の自動メール設定を前もって確認する。</p>
</figure>

## 次回試す変更を一つ選ぶ

報告を増やす前に、担当が必要な情報を受け取る場所と期限を見直します。変更した手順は次の実案件で一度試し、結果を見て継続するか判断します。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
