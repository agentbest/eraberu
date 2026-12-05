---
title: "辞退の返信が来た後に予約済みフォローを止める方法｜管理表で追う項目"
description: "辞退の返信が来た後に予約済みフォローを止める方法について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "scout"
series: "改善"
target: "辞退の返信が来た後に予約済みフォローを止める方法"
reader: "company"
tags: ["改善","スカウト代行"]
slug: "scout-reply-decline-stop-queue-tracker"
related: ["scout-reply-decline-stop-queue-test-case","scout-reply-decline-stop-queue-setup","scout-reply-decline-stop-queue-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「辞退を受領しても翌日の再送が残る」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、一案件一行で追う情報を具体例とともに整理します。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>辞退記録・予約した送信・対象のスレッド</span></li>
    <li><strong>次の行動欄</strong><span>受領後に予約キューと別求人の連絡を確認する</span></li>
    <li><strong>完了の確認欄</strong><span>停止希望の相手に予定済みメッセージが届かない</span></li>
  </ol>
  <p><strong>具体例</strong> 本人が連絡不要と伝えたら、そのスレッドだけでなく対象となる別の予約も確認する。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連するスカウト代行の実務記事](/media/hub/scout-kaizen/)
