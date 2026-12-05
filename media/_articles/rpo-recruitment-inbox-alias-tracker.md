---
title: "採用窓口のメールアドレスを変更するときの移行｜管理表で追う項目"
description: "採用窓口のメールアドレスを変更するときの移行について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "採用窓口のメールアドレスを変更するときの移行"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-recruitment-inbox-alias-tracker"
related: ["rpo-recruitment-inbox-alias-test-case","rpo-recruitment-inbox-alias-setup","rpo-recruitment-inbox-alias-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「返信先が古いアドレスのまま候補者との連絡が切れる」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、一案件一行で追う情報を具体例とともに整理します。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>使用中の署名・自動返信・既存スレッド</span></li>
    <li><strong>次の行動欄</strong><span>送信元と返信先の変更を試験し旧窓口の監視期限を置く</span></li>
    <li><strong>完了の確認欄</strong><span>変更前に始まった連絡も取りこぼさず追える</span></li>
  </ol>
  <p><strong>具体例</strong> 新しいアドレスから送る前に、旧アドレスへの返信がどこへ届くかをテストする。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
