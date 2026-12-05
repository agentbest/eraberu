---
title: "公開求人の勤務地に誤りを見つけた場合｜管理表で追う項目"
description: "公開求人の勤務地に誤りを見つけた場合について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "公開求人の勤務地に誤りを見つけた場合"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-job-location-correction-tracker"
related: ["rpo-job-location-correction-test-case","rpo-job-location-correction-setup","rpo-job-location-correction-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「求人を修正しても応募済みの人に旧住所が伝わったままになる」という事態を避けるには、公開求人の勤務地に誤りを見つけた場合における判断の前提を先にそろえます。一案件一行で追う情報を、実務で確認できる形にします。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>誤掲載期間・対象媒体・応募者への案内履歴</span></li>
    <li><strong>次の行動欄</strong><span>媒体上の修正と既応募者への連絡を並行して管理する</span></li>
    <li><strong>完了の確認欄</strong><span>媒体と個別案内の双方が確認済みの勤務地にそろう</span></li>
  </ol>
  <p><strong>具体例</strong> 地図リンクだけ直して終えず、応募確認メールに旧住所が入っていないかも見る。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
