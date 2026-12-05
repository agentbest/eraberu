---
title: "並行するスカウト施策の対象重複｜週次で確認する指標"
description: "並行するスカウト施策の対象重複について、発生件数と滞留を見分ける週次記録を整理します。"
pillar: "scout"
series: "運用・費用"
target: "並行するスカウト施策の対象重複"
reader: "company"
tags: ["運用設計","スカウト代行"]
slug: "scout-campaign-overlap-metrics"
related: ["scout-campaign-overlap-intake","scout-campaign-overlap-handover","scout-campaign-overlap-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

並行するスカウト施策の対象重複では、「同じ候補者に別担当から同日に送信する」ことがあります。この記事では、発生件数と滞留を見分ける週次記録を使って、発生前の準備と担当者が取る行動を整理します。

## 集計対象を固定する

週の開始時点で扱っていた件数と、週内に新たに入った件数を分けます。「候補者IDと配信対象の求人ID」を起点とし、同じ案件が複数回更新されても案件数には一回だけ含めます。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜週次確認で見るポイント</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>集計の起点</strong><span>候補者IDと配信対象の求人ID</span></li>
    <li><strong>滞留時の対応</strong><span>配信前に施策横断で候補者を照合する</span></li>
    <li><strong>翌週も追う状態</strong><span>重複候補に担当求人を一つ割り当てられる</span></li>
  </ul>
</figure>

## 滞留の内訳を読む

たとえば10件のうち完了6件、期限内の処理中2件、期限超過2件なら、期限超過の2件を会議に持ち込みます。「配信前に施策横断で候補者を照合する」に必要な時間と、途中で判断を待った時間を区別します。

## 翌週に比べられる形にする

曜日、数え方、参照元を記録し、数値の隣に今週の変更点を書きます。翌週も同じ条件で「重複候補に担当求人を一つ割り当てられる」状態に達した件数を比較します。件数が少ない週は割合に加えて分子と分母を示します。

関連する手順は[スカウト代行の実務記事](/media/hub/scout-unyo/)でも確認できます。
