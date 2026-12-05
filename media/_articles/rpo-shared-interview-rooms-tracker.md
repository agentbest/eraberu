---
title: "複数部署が使う採用面接室の予約管理｜管理表で追う項目"
description: "複数部署が使う採用面接室の予約管理について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "複数部署が使う採用面接室の予約管理"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-shared-interview-rooms-tracker"
related: ["rpo-shared-interview-rooms-test-case","rpo-shared-interview-rooms-setup","rpo-shared-interview-rooms-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「面接室だけ埋まっているのに面接官の空き枠を案内する」という事態を避けるには、複数部署が使う採用面接室の予約管理における判断の前提を先にそろえます。一案件一行で追う情報を、実務で確認できる形にします。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>部屋・面接官・受付の確保状況</span></li>
    <li><strong>次の行動欄</strong><span>三つの空きを照合してから面接を確定する</span></li>
    <li><strong>完了の確認欄</strong><span>招待通知に確定した会場と担当を載せられる</span></li>
  </ol>
  <p><strong>具体例</strong> 会議室Aに空きがあっても、受付担当が不在なら別時間か別会場を検討する。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
