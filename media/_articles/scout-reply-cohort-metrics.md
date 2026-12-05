---
title: "月をまたぐスカウト返信の評価｜週次で確認する指標"
description: "月をまたぐスカウト返信の評価について、発生件数と滞留を見分ける週次記録を整理します。"
pillar: "scout"
series: "運用・費用"
target: "月をまたぐスカウト返信の評価"
reader: "company"
tags: ["運用設計","スカウト代行"]
slug: "scout-reply-cohort-metrics"
related: ["scout-reply-cohort-intake","scout-reply-cohort-handover","scout-reply-cohort-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

月をまたぐスカウト返信の評価では、「月末発送分の返信が翌月に偏り月別比較が歪む」ことがあります。この記事では、発生件数と滞留を見分ける週次記録を使って、発生前の準備と担当者が取る行動を整理します。

## 集計対象を固定する

週の開始時点で扱っていた件数と、週内に新たに入った件数を分けます。「送信日・返信日・観測終了日」を起点とし、同じ案件が複数回更新されても案件数には一回だけ含めます。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜週次確認で見るポイント</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>集計の起点</strong><span>送信日・返信日・観測終了日</span></li>
    <li><strong>滞留時の対応</strong><span>送信日から同じ観測期間で配信群を比較する</span></li>
    <li><strong>翌週も追う状態</strong><span>集計対象と観測中の配信を区別できる</span></li>
  </ul>
</figure>

## 滞留の内訳を読む

たとえば10件のうち完了6件、期限内の処理中2件、期限超過2件なら、期限超過の2件を会議に持ち込みます。「送信日から同じ観測期間で配信群を比較する」に必要な時間と、途中で判断を待った時間を区別します。

## 翌週に比べられる形にする

曜日、数え方、参照元を記録し、数値の隣に今週の変更点を書きます。翌週も同じ条件で「集計対象と観測中の配信を区別できる」状態に達した件数を比較します。件数が少ない週は割合に加えて分子と分母を示します。

関連する手順は[スカウト代行の実務記事](/media/hub/scout-unyo/)でも確認できます。
