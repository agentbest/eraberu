---
title: "選考結果の自動通知と手動連絡が重なる場合｜最初の運用設計"
description: "選考結果の自動通知と手動連絡が重なる場合について、準備から運用開始までを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "選考結果の自動通知と手動連絡が重なる場合"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-duplicate-rejection-notice-setup"
related: ["rpo-duplicate-rejection-notice-exceptions","rpo-duplicate-rejection-notice-qa-review","rpo-duplicate-rejection-notice-sample-script"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「候補者に異なる文面で結果連絡が二重に届く」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、準備から運用開始までを具体例とともに整理します。

## 一件目で前提を確認する

準備を始めた担当者に、どの案件を一件目に使うか決めてもらいます。関係者に確認が必要な資料は、更新者と版が分かる場所を選びます。全件への適用前に、小さな範囲で判断が止まる箇所を拾います。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜準備から運用開始まで</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>準備する情報</strong><span>通知の発火条件・手動連絡予定・送信履歴</span></li>
    <li><strong>最初に行う作業</strong><span>選考段階ごとの通知経路を確定し送信前に履歴を照合する</span></li>
    <li><strong>確認できれば運用を始める</strong><span>候補者一人につき決めた経路で結果を伝えられる</span></li>
  </ol>
  <p><strong>具体例</strong> 例外的に電話で結果を伝える段階では、ステータス変更時の自動メール設定を前もって確認する。</p>
</figure>

## 正式運用に渡す

確認項目のうち、担当・期限・判断先の不足が見つかったら、先に運用手順へ反映します。一件目を担当しなかった人にも手順を読んでもらい、同じ判断ができることを確かめてから対象を広げます。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
