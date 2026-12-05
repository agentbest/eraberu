---
title: "スカウト対象を狭めるときの条件の順序｜管理表で追う項目"
description: "スカウト対象を狭めるときの条件の順序について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "scout"
series: "改善"
target: "スカウト対象を狭めるときの条件の順序"
reader: "company"
tags: ["改善","スカウト代行"]
slug: "scout-split-audience-filters-tracker"
related: ["scout-split-audience-filters-test-case","scout-split-audience-filters-setup","scout-split-audience-filters-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「複数条件を一度に加えて有望な候補まで消える」という事態を避けるには、スカウト対象を狭めるときの条件の順序における判断の前提を先にそろえます。一案件一行で追う情報を、実務で確認できる形にします。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>必須の経験・代替可能な経験・検索件数</span></li>
    <li><strong>次の行動欄</strong><span>条件を一つずつ切り替え除外された経歴を確認する</span></li>
    <li><strong>完了の確認欄</strong><span>検索件数の変化と除外理由を説明できる</span></li>
  </ol>
  <p><strong>具体例</strong> 特定のツール名を必須にする前に、同種の業務を別ツールで経験した人を確認する。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連するスカウト代行の実務記事](/media/hub/scout-kaizen/)
