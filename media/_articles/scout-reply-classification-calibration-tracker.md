---
title: "複数担当でスカウト返信を分類する方法｜管理表で追う項目"
description: "複数担当でスカウト返信を分類する方法について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "scout"
series: "改善"
target: "複数担当でスカウト返信を分類する方法"
reader: "company"
tags: ["改善","スカウト代行"]
slug: "scout-reply-classification-calibration-tracker"
related: ["scout-reply-classification-calibration-test-case","scout-reply-classification-calibration-setup","scout-reply-classification-calibration-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「同じ返信を担当者ごとに前向きと質問へ分けて集計する」という事態を避けるには、複数担当でスカウト返信を分類する方法における判断の前提を先にそろえます。一案件一行で追う情報を、実務で確認できる形にします。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>分類ラベル・判断が割れた返信・次の行動</span></li>
    <li><strong>次の行動欄</strong><span>個人を特定しない返信例で分類ルールをそろえる</span></li>
    <li><strong>完了の確認欄</strong><span>集計の分類と実務上の次の行動が一致する</span></li>
  </ol>
  <p><strong>具体例</strong> 「まず条件を教えてください」は、面談希望に数える前に条件の質問として扱う。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連するスカウト代行の実務記事](/media/hub/scout-kaizen/)
