---
title: "採用カレンダー連携が止まったときの運用｜例外を見つけたときの判断"
description: "採用カレンダー連携が止まったときの運用について、通常の手順から外れた案件を処理する判断表を整理します。"
pillar: "rpo"
series: "業務別"
target: "採用カレンダー連携が止まったときの運用"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-calendar-disconnect-exception"
related: ["rpo-calendar-disconnect-intake","rpo-calendar-disconnect-handover","rpo-calendar-disconnect-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

採用カレンダー連携が止まったときの運用では、「空いていない枠が候補日時として案内される」ことがあります。この記事では、通常の手順から外れた案件を処理する判断表を使って、発生前の準備と担当者が取る行動を整理します。

## 止める対象を切り出す

「空いていない枠が候補日時として案内される」兆候がある場合、処理中の全案件を一律に止める前に、対象IDと影響範囲を特定します。関連案件の候補が複数あるときは「最終同期時刻と直近の面接予定」で照合します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜例外が出たときの判断</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>例外の兆候</strong><span>空いていない枠が候補日時として案内される</span></li>
    <li><strong>判断材料</strong><span>最終同期時刻と直近の面接予定</span></li>
    <li><strong>再開前の確認</strong><span>手動運用への切り替え対象を全員が把握している</span></li>
  </ul>
</figure>

## 判断表に三つの行を置く

確認済みなら担当が続行、情報不足なら不足項目の所有者へ照会、本来の判断権限を超える場合は承認者へ保留を依頼します。照会には「新規案内を止めて予定を担当者と照合する」に必要な事実と回答期限を添えます。

## 保留から戻す

回答を受けたら対象・根拠・承認者を記録します。「手動運用への切り替え対象を全員が把握している」ことを確認してから処理を再開し、外部連絡が関係する場合は照会前に送った案内との矛盾を点検します。

関連する手順は[採用代行の実務記事](/media/hub/rpo-gyomu/)でも確認できます。
