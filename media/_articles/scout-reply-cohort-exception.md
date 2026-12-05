---
title: "月をまたぐスカウト返信の評価｜例外を見つけたときの判断"
description: "月をまたぐスカウト返信の評価について、通常の手順から外れた案件を処理する判断表を整理します。"
pillar: "scout"
series: "運用・費用"
target: "月をまたぐスカウト返信の評価"
reader: "company"
tags: ["運用設計","スカウト代行"]
slug: "scout-reply-cohort-exception"
related: ["scout-reply-cohort-intake","scout-reply-cohort-handover","scout-reply-cohort-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

月をまたぐスカウト返信の評価では、「月末発送分の返信が翌月に偏り月別比較が歪む」ことがあります。この記事では、通常の手順から外れた案件を処理する判断表を使って、発生前の準備と担当者が取る行動を整理します。

## 止める対象を切り出す

「月末発送分の返信が翌月に偏り月別比較が歪む」兆候がある場合、処理中の全案件を一律に止める前に、対象IDと影響範囲を特定します。関連案件の候補が複数あるときは「送信日・返信日・観測終了日」で照合します。

<figure class="editorial-diagram editorial-diagram--compare">
  <figcaption>図解｜例外が出たときの判断</figcaption>
  <ul class="editorial-diagram__cards" role="list">
    <li><strong>例外の兆候</strong><span>月末発送分の返信が翌月に偏り月別比較が歪む</span></li>
    <li><strong>判断材料</strong><span>送信日・返信日・観測終了日</span></li>
    <li><strong>再開前の確認</strong><span>集計対象と観測中の配信を区別できる</span></li>
  </ul>
</figure>

## 判断表に三つの行を置く

確認済みなら担当が続行、情報不足なら不足項目の所有者へ照会、本来の判断権限を超える場合は承認者へ保留を依頼します。照会には「送信日から同じ観測期間で配信群を比較する」に必要な事実と回答期限を添えます。

## 保留から戻す

回答を受けたら対象・根拠・承認者を記録します。「集計対象と観測中の配信を区別できる」ことを確認してから処理を再開し、外部連絡が関係する場合は照会前に送った案内との矛盾を点検します。

関連する手順は[スカウト代行の実務記事](/media/hub/scout-unyo/)でも確認できます。
