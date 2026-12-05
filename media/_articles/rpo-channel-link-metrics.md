---
title: "複数の流入経路で応募受付する場合の照合｜週次で確認する指標"
description: "複数の流入経路で応募受付する場合の照合について、発生件数と滞留を見分ける週次記録を整理します。"
pillar: "rpo"
series: "業務別"
target: "複数の流入経路で応募受付する場合の照合"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-channel-link-metrics"
related: ["rpo-channel-link-intake","rpo-channel-link-handover","rpo-channel-link-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

複数の流入経路で応募受付する場合の照合では、「同じ応募が媒体と採用サイトの双方に計上される」ことがあります。この記事では、発生件数と滞留を見分ける週次記録を使って、発生前の準備と担当者が取る行動を整理します。

## 集計対象を固定する

週の開始時点で扱っていた件数と、週内に新たに入った件数を分けます。「ATSの応募IDと流入元の記録」を起点とし、同じ案件が複数回更新されても案件数には一回だけ含めます。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜週次確認で見るポイント</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>集計の起点</strong><span>ATSの応募IDと流入元の記録</span></li>
    <li><strong>滞留時の対応</strong><span>流入元の集計ルールを統一して重複候補を確認する</span></li>
    <li><strong>翌週も追う状態</strong><span>媒体別内訳と応募数合計を照合できる</span></li>
  </ul>
</figure>

## 滞留の内訳を読む

たとえば10件のうち完了6件、期限内の処理中2件、期限超過2件なら、期限超過の2件を会議に持ち込みます。「流入元の集計ルールを統一して重複候補を確認する」に必要な時間と、途中で判断を待った時間を区別します。

## 翌週に比べられる形にする

曜日、数え方、参照元を記録し、数値の隣に今週の変更点を書きます。翌週も同じ条件で「媒体別内訳と応募数合計を照合できる」状態に達した件数を比較します。件数が少ない週は割合に加えて分子と分母を示します。

関連する手順は[採用代行の実務記事](/media/hub/rpo-gyomu/)でも確認できます。
