---
title: "シフト求人の勤務可能時間を確認する方法｜管理表で追う項目"
description: "シフト求人の勤務可能時間を確認する方法について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "シフト求人の勤務可能時間を確認する方法"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-workday-schedule-readback-tracker"
related: ["rpo-workday-schedule-readback-test-case","rpo-workday-schedule-readback-setup","rpo-workday-schedule-readback-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「応募者の希望と必須の勤務時間を同じ欄に記録する」という事態を避けるには、シフト求人の勤務可能時間を確認する方法における判断の前提を先にそろえます。一案件一行で追う情報を、実務で確認できる形にします。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>希望曜日・勤務可能時間・求人側の必須枠</span></li>
    <li><strong>次の行動欄</strong><span>本人の希望と求人の必須枠を別欄で照合する</span></li>
    <li><strong>完了の確認欄</strong><span>候補者が何曜日の何時を想定しているか確認できる</span></li>
  </ol>
  <p><strong>具体例</strong> 土曜勤務について毎週必須なのか月に数回でよいのかを、求人側の担当者に確認する。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
