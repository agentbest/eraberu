---
title: "スカウト返信担当が交代するときの送信前確認｜管理表で追う項目"
description: "スカウト返信担当が交代するときの送信前確認について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "scout"
series: "改善"
target: "スカウト返信担当が交代するときの送信前確認"
reader: "company"
tags: ["改善","スカウト代行"]
slug: "scout-scout-shift-handoff-handover-tracker"
related: ["scout-scout-shift-handoff-handover-test-case","scout-scout-shift-handoff-handover-setup","scout-scout-shift-handoff-handover-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「前任者が調整中の候補者へ新担当が別の日時を出す」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、一案件一行で追う情報を具体例とともに整理します。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>未返信のスレッド・仮押さえ枠・返信期限</span></li>
    <li><strong>次の行動欄</strong><span>次の担当が交代前の候補日時と合意を確認する</span></li>
    <li><strong>完了の確認欄</strong><span>返信内容がこれまでのやり取りとつながる</span></li>
  </ol>
  <p><strong>具体例</strong> 候補者が第一希望を伝えている場合は、新担当が改めて希望日時を聞く前に空き状況を確認する。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連するスカウト代行の実務記事](/media/hub/scout-kaizen/)
