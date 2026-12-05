---
title: "並行するスカウト施策の対象重複｜例外を見つけたときの判断"
description: "並行するスカウト施策の対象重複について、通常の手順から外れた案件を処理する判断表を整理します。"
pillar: "scout"
series: "運用・費用"
target: "並行するスカウト施策の対象重複"
reader: "company"
tags: ["運用設計","スカウト代行"]
slug: "scout-campaign-overlap-exception"
related: ["scout-campaign-overlap-intake","scout-campaign-overlap-handover","scout-campaign-overlap-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

並行するスカウト施策の対象重複では、「同じ候補者に別担当から同日に送信する」ことがあります。この記事では、通常の手順から外れた案件を処理する判断表を使って、発生前の準備と担当者が取る行動を整理します。

## 止める対象を切り出す

「同じ候補者に別担当から同日に送信する」兆候がある場合、処理中の全案件を一律に止める前に、対象IDと影響範囲を特定します。関連案件の候補が複数あるときは「候補者IDと配信対象の求人ID」で照合します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜例外が出たときの判断</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>例外の兆候</strong><span>同じ候補者に別担当から同日に送信する</span></li>
    <li><strong>判断材料</strong><span>候補者IDと配信対象の求人ID</span></li>
    <li><strong>再開前の確認</strong><span>重複候補に担当求人を一つ割り当てられる</span></li>
  </ul>
</figure>

## 判断表に三つの行を置く

確認済みなら担当が続行、情報不足なら不足項目の所有者へ照会、本来の判断権限を超える場合は承認者へ保留を依頼します。照会には「配信前に施策横断で候補者を照合する」に必要な事実と回答期限を添えます。

## 保留から戻す

回答を受けたら対象・根拠・承認者を記録します。「重複候補に担当求人を一つ割り当てられる」ことを確認してから処理を再開し、外部連絡が関係する場合は照会前に送った案内との矛盾を点検します。

関連する手順は[スカウト代行の実務記事](/media/hub/scout-unyo/)でも確認できます。
