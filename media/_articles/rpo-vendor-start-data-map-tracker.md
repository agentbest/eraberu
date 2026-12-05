---
title: "新しい採用代行へ既存案件を渡す際の項目対応｜管理表で追う項目"
description: "新しい採用代行へ既存案件を渡す際の項目対応について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "新しい採用代行へ既存案件を渡す際の項目対応"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-vendor-start-data-map-tracker"
related: ["rpo-vendor-start-data-map-test-case","rpo-vendor-start-data-map-setup","rpo-vendor-start-data-map-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「旧台帳の「対応済」と新台帳の「完了」で意味が異なる」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、一案件一行で追う情報を具体例とともに整理します。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>旧台帳の状態名・新台帳の状態名・例外案件</span></li>
    <li><strong>次の行動欄</strong><span>状態名の対応表を作り少数の案件で照合する</span></li>
    <li><strong>完了の確認欄</strong><span>作業中と完了を混同せず移行できる</span></li>
  </ol>
  <p><strong>具体例</strong> 対応済が「候補者へ連絡済」を指す場合は、選考終了に変換しない。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
