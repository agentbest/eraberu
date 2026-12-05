---
title: "応募通知が届かなかったときの再対応｜週次で確認する指標"
description: "応募通知が届かなかったときの再対応について、発生件数と滞留を見分ける週次記録を整理します。"
pillar: "rpo"
series: "業務別"
target: "応募通知が届かなかったときの再対応"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-retry-queue-metrics"
related: ["rpo-retry-queue-intake","rpo-retry-queue-handover","rpo-retry-queue-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

応募通知が届かなかったときの再対応では、「通知エラーを応募なしと取り違える」ことがあります。この記事では、発生件数と滞留を見分ける週次記録を使って、発生前の準備と担当者が取る行動を整理します。

## 集計対象を固定する

週の開始時点で扱っていた件数と、週内に新たに入った件数を分けます。「応募受信日時と通知エラーの記録」を起点とし、同じ案件が複数回更新されても案件数には一回だけ含めます。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜週次確認で見るポイント</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>集計の起点</strong><span>応募受信日時と通知エラーの記録</span></li>
    <li><strong>滞留時の対応</strong><span>ATSの未対応一覧から連絡漏れを拾う</span></li>
    <li><strong>翌週も追う状態</strong><span>通知を再送しても候補者へ同じ連絡が重複しない</span></li>
  </ul>
</figure>

## 滞留の内訳を読む

たとえば10件のうち完了6件、期限内の処理中2件、期限超過2件なら、期限超過の2件を会議に持ち込みます。「ATSの未対応一覧から連絡漏れを拾う」に必要な時間と、途中で判断を待った時間を区別します。

## 翌週に比べられる形にする

曜日、数え方、参照元を記録し、数値の隣に今週の変更点を書きます。翌週も同じ条件で「通知を再送しても候補者へ同じ連絡が重複しない」状態に達した件数を比較します。件数が少ない週は割合に加えて分子と分母を示します。

関連する手順は[採用代行の実務記事](/media/hub/rpo-gyomu/)でも確認できます。
