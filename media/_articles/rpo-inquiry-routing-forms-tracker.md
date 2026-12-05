---
title: "求人ページの問い合わせを担当別に振り分ける方法｜管理表で追う項目"
description: "求人ページの問い合わせを担当別に振り分ける方法について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "求人ページの問い合わせを担当別に振り分ける方法"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-inquiry-routing-forms-tracker"
related: ["rpo-inquiry-routing-forms-test-case","rpo-inquiry-routing-forms-setup","rpo-inquiry-routing-forms-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「求人への質問が応募データとして登録される」という事態を避けるには、求人ページの問い合わせを担当別に振り分ける方法における判断の前提を先にそろえます。一案件一行で追う情報を、実務で確認できる形にします。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>問い合わせ種別・求人番号・担当窓口</span></li>
    <li><strong>次の行動欄</strong><span>応募前の質問と正式応募の手続きを別に案内する</span></li>
    <li><strong>完了の確認欄</strong><span>問い合わせのままの記録を応募数に含めず処理できる</span></li>
  </ol>
  <p><strong>具体例</strong> 勤務日を尋ねる問い合わせには応募フォームを要求せず、質問に答えられる担当へ回す。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
