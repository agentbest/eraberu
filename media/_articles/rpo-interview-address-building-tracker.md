---
title: "同じ敷地に複数棟ある面接会場の案内｜管理表で追う項目"
description: "同じ敷地に複数棟ある面接会場の案内について、一案件一行で追う情報を具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "同じ敷地に複数棟ある面接会場の案内"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-interview-address-building-tracker"
related: ["rpo-interview-address-building-test-case","rpo-interview-address-building-setup","rpo-interview-address-building-qa-review"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「候補者が同じ住所の別棟へ到着する」という事態を防ぐには、担当者が判断に使う情報と、作業を終える条件を共有します。この記事では、一案件一行で追う情報を具体例とともに整理します。

## 一行に担当と期限を足す

案件IDごとに、担当、次の行動、期限、進行中かどうかを残します。氏名や連絡先を別の台帳で管理している場合は、必要な人だけが見られる参照を用意し、管理表への複製を避けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜一案件一行で追う情報</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>管理表から開く資料</strong><span>棟名・入口・受付階・目印</span></li>
    <li><strong>次の行動欄</strong><span>地図のリンクに加えて棟と入口を本文に記載する</span></li>
    <li><strong>完了の確認欄</strong><span>候補者が地図だけに頼らず受付を見つけられる</span></li>
  </ol>
  <p><strong>具体例</strong> 南棟と北棟が同じ住所なら、駅側入口から受付までの目印を一つ添える。</p>
</figure>

## 滞留の理由を拾う

確認待ちを一つの状態として集計し、確認先と返答予定も追えるようにします。次の定例では、期限を過ぎた件と、完了条件をまだ確かめていない件から取り上げます。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
