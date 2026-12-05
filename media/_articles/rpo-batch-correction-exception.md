---
title: "採用台帳の一括修正｜例外を見つけたときの判断"
description: "採用台帳の一括修正について、通常の手順から外れた案件を処理する判断表を整理します。"
pillar: "rpo"
series: "業務別"
target: "採用台帳の一括修正"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-batch-correction-exception"
related: ["rpo-batch-correction-intake","rpo-batch-correction-handover","rpo-batch-correction-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

採用台帳の一括修正では、「誤った抽出条件で正常な記録まで上書きする」ことがあります。この記事では、通常の手順から外れた案件を処理する判断表を使って、発生前の準備と担当者が取る行動を整理します。

## 止める対象を切り出す

「誤った抽出条件で正常な記録まで上書きする」兆候がある場合、処理中の全案件を一律に止める前に、対象IDと影響範囲を特定します。関連案件の候補が複数あるときは「修正対象のIDと変更前の値」で照合します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜例外が出たときの判断</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>例外の兆候</strong><span>誤った抽出条件で正常な記録まで上書きする</span></li>
    <li><strong>判断材料</strong><span>修正対象のIDと変更前の値</span></li>
    <li><strong>再開前の確認</strong><span>更新件数と元に戻すための参照先を確認できる</span></li>
  </ul>
</figure>

## 判断表に三つの行を置く

確認済みなら担当が続行、情報不足なら不足項目の所有者へ照会、本来の判断権限を超える場合は承認者へ保留を依頼します。照会には「対象一覧をレビューし少数件で先に試す」に必要な事実と回答期限を添えます。

## 保留から戻す

回答を受けたら対象・根拠・承認者を記録します。「更新件数と元に戻すための参照先を確認できる」ことを確認してから処理を再開し、外部連絡が関係する場合は照会前に送った案内との矛盾を点検します。

関連する手順は[採用代行の実務記事](/media/hub/rpo-gyomu/)でも確認できます。
