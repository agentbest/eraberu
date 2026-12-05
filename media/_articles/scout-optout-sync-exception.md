---
title: "連絡不要の返信を受けた後の送信停止｜例外を見つけたときの判断"
description: "連絡不要の返信を受けた後の送信停止について、通常の手順から外れた案件を処理する判断表を整理します。"
pillar: "scout"
series: "運用・費用"
target: "連絡不要の返信を受けた後の送信停止"
reader: "company"
tags: ["運用設計","スカウト代行"]
slug: "scout-optout-sync-exception"
related: ["scout-optout-sync-intake","scout-optout-sync-handover","scout-optout-sync-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

連絡不要の返信を受けた後の送信停止では、「別の求人担当が同じ候補者へ追送する」ことがあります。この記事では、通常の手順から外れた案件を処理する判断表を使って、発生前の準備と担当者が取る行動を整理します。

## 止める対象を切り出す

「別の求人担当が同じ候補者へ追送する」兆候がある場合、処理中の全案件を一律に止める前に、対象IDと影響範囲を特定します。関連案件の候補が複数あるときは「停止の意思表示と該当する送信範囲」で照合します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜例外が出たときの判断</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>例外の兆候</strong><span>別の求人担当が同じ候補者へ追送する</span></li>
    <li><strong>判断材料</strong><span>停止の意思表示と該当する送信範囲</span></li>
    <li><strong>再開前の確認</strong><span>配信直前に停止対象を検索できる</span></li>
  </ul>
</figure>

## 判断表に三つの行を置く

確認済みなら担当が続行、情報不足なら不足項目の所有者へ照会、本来の判断権限を超える場合は承認者へ保留を依頼します。照会には「運用ルールに沿って停止を記録し配信対象を更新する」に必要な事実と回答期限を添えます。

## 保留から戻す

回答を受けたら対象・根拠・承認者を記録します。「配信直前に停止対象を検索できる」ことを確認してから処理を再開し、外部連絡が関係する場合は照会前に送った案内との矛盾を点検します。

関連する手順は[スカウト代行の実務記事](/media/hub/scout-unyo/)でも確認できます。
