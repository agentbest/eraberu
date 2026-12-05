---
title: "内定通知を送る直前の宛先確認｜管理表で追う項目"
description: "内定通知を送る直前の宛先確認について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "内定通知を送る直前の宛先確認"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-offer-recipient-check-tracker"
related: ["rpo-offer-recipient-check-test-case","rpo-offer-recipient-check-setup","rpo-offer-recipient-check-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「似た氏名の候補者へ誤った添付を送る」という事態を避けるには、内定通知を送る直前の宛先確認における判断の前提を先にそろえます。一案件一行で追う情報を、実務で確認できる形にします。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>候補者ID・宛先・添付内容の承認版</span></li>
    <li><strong>次の行動欄</strong><span>送信画面で三つを照合してから送る</span></li>
    <li><strong>完了の確認欄</strong><span>送付履歴が候補者ごとに一意に残る</span></li>
  </ol>
  <p><strong>具体例</strong> 同姓の候補者がいる場合は氏名だけで探さず、対象求人と候補者IDで照合する。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
