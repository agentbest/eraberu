---
title: "公開求人の勤務地に誤りを見つけた場合｜ダミー案件を使った確認"
description: "公開求人の勤務地に誤りを見つけた場合について、通常の処理と、止めるケースを具体例と図解で整理します。"
pillar: "rpo"
series: "業務別"
target: "公開求人の勤務地に誤りを見つけた場合"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-job-location-correction-test-case"
related: ["rpo-job-location-correction-postmortem","rpo-job-location-correction-exceptions","rpo-job-location-correction-review-points"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

「求人を修正しても応募済みの人に旧住所が伝わったままになる」という事態を避けるには、公開求人の勤務地に誤りを見つけた場合における判断の前提を先にそろえます。通常の処理と、止めるケースを、実務で確認できる形にします。

## 実在の案件に影響しない環境で試す

架空の案件IDと資料を用意し、外部へ本番通知が届かない場所で一度通します。作った本人以外が同じ手順を操作し、途中で補足が必要になったときはその時点を記録します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜通常の処理と、止めるケース</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>試す通常作業</strong><span>媒体上の修正と既応募者への連絡を並行して管理する</span></li>
    <li><strong>意図的に再現する例外</strong><span>求人を修正しても応募済みの人に旧住所が伝わったままになる</span></li>
    <li><strong>確認する合格条件</strong><span>媒体と個別案内の双方が確認済みの勤務地にそろう</span></li>
  </ul>
  <p><strong>具体例</strong> 地図リンクだけ直して終えず、応募確認メールに旧住所が入っていないかも見る。</p>
</figure>

## 例外ケースを一件足す

通常の処理が通ったら、意図的に情報を一つ欠かせます。無理に正解を推測せず、担当者が処理を止め、確認先へ照会できれば例外側の試行は完了です。

[関連する採用代行の実務記事](/media/hub/rpo-gyomu/)
