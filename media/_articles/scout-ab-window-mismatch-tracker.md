---
title: "スカウト文面を試す期間が施策ごとに異なる場合｜管理表で追う項目"
description: "スカウト文面を試す期間が施策ごとに異なる場合について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "scout"
series: "改善"
target: "スカウト文面を試す期間が施策ごとに異なる場合"
reader: "company"
tags: ["改善","スカウト代行"]
slug: "scout-ab-window-mismatch-tracker"
related: ["scout-ab-window-mismatch-test-case","scout-ab-window-mismatch-setup","scout-ab-window-mismatch-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「返信を待てた期間の差を件名の効果として扱う」という事態を避けるには、スカウト文面を試す期間が施策ごとに異なる場合における判断の前提を先にそろえます。一案件一行で追う情報を、実務で確認できる形にします。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>送信日・観測期間・返信の定義</span></li>
    <li><strong>次の行動欄</strong><span>送信日から同じ経過日数で二群を比較する</span></li>
    <li><strong>完了の確認欄</strong><span>返信率の差と観測条件の差を切り分けられる</span></li>
  </ol>
  <p><strong>具体例</strong> 一方を14日、もう一方を3日しか追えていない場合は、まず両方が観測済みの3日で見る。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連するスカウト代行の実務記事](/media/hub/scout-kaizen/)
