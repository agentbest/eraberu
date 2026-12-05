---
title: "古い求人票を参照用に保存するときの整理｜管理表で追う項目"
description: "古い求人票を参照用に保存するときの整理について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "古い求人票を参照用に保存するときの整理"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-postings-archive-tracker"
related: ["rpo-postings-archive-test-case","rpo-postings-archive-setup","rpo-postings-archive-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「旧版が現行の求人文面として再公開される」という事態を避けるには、古い求人票を参照用に保存するときの整理における判断の前提を先にそろえます。一案件一行で追う情報を、実務で確認できる形にします。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>承認済み版・公開終了日・参照可能な保管先</span></li>
    <li><strong>次の行動欄</strong><span>非公開と保管を分けて旧版を識別する</span></li>
    <li><strong>完了の確認欄</strong><span>採用担当が現行版と参考用の版を区別できる</span></li>
  </ol>
  <p><strong>具体例</strong> 前年の求人原稿から文章を移す場合は、給与欄や勤務条件を現行版で再確認する。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
