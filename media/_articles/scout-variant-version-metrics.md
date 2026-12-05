---
title: "スカウト文面の版管理｜週次で確認する指標"
description: "スカウト文面の版管理について、発生件数と滞留を見分ける週次記録を整理します。"
pillar: "scout"
series: "運用・費用"
target: "スカウト文面の版管理"
reader: "company"
tags: ["運用設計","スカウト代行"]
slug: "scout-variant-version-metrics"
related: ["scout-variant-version-intake","scout-variant-version-handover","scout-variant-version-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

スカウト文面の版管理では、「同じテンプレート名で異なる文面の実績を比較する」ことがあります。この記事では、発生件数と滞留を見分ける週次記録を使って、発生前の準備と担当者が取る行動を整理します。

## 集計対象を固定する

週の開始時点で扱っていた件数と、週内に新たに入った件数を分けます。「テンプレートIDと文面の版」を起点とし、同じ案件が複数回更新されても案件数には一回だけ含めます。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜週次確認で見るポイント</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>集計の起点</strong><span>テンプレートIDと文面の版</span></li>
    <li><strong>滞留時の対応</strong><span>送信履歴に版を紐づける</span></li>
    <li><strong>翌週も追う状態</strong><span>返信から送信時の文面を確認できる</span></li>
  </ul>
</figure>

## 滞留の内訳を読む

たとえば10件のうち完了6件、期限内の処理中2件、期限超過2件なら、期限超過の2件を会議に持ち込みます。「送信履歴に版を紐づける」に必要な時間と、途中で判断を待った時間を区別します。

## 翌週に比べられる形にする

曜日、数え方、参照元を記録し、数値の隣に今週の変更点を書きます。翌週も同じ条件で「返信から送信時の文面を確認できる」状態に達した件数を比較します。件数が少ない週は割合に加えて分子と分母を示します。

関連する手順は[スカウト代行の実務記事](/media/hub/scout-unyo/)でも確認できます。
