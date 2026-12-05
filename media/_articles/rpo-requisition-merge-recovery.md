---
title: "複数求人を統合するときの応募者対応｜対応漏れから復旧する手順"
description: "複数求人を統合するときの応募者対応について、抜けた対応を特定して再開する復旧手順を整理します。"
pillar: "rpo"
series: "業務別"
target: "複数求人を統合するときの応募者対応"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-requisition-merge-recovery"
related: ["rpo-requisition-merge-intake","rpo-requisition-merge-handover","rpo-requisition-merge-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

複数求人を統合するときの応募者対応では、「候補者が応募した職務と案内される職務が食い違う」ことがあります。この記事では、抜けた対応を特定して再開する復旧手順を使って、発生前の準備と担当者が取る行動を整理します。

## 影響時間を切り分ける

まず「候補者が応募した職務と案内される職務が食い違う」状態がいつから起きたかを調べます。最終正常時点以降の記録を「応募時に提示した職務と勤務条件」から取り出し、実行済み・未実行・結果不明に分けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜対応漏れからの復旧</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>影響の兆候</strong><span>候補者が応募した職務と案内される職務が食い違う</span></li>
    <li><strong>状況の照合</strong><span>応募時に提示した職務と勤務条件</span></li>
    <li><strong>復旧した状態</strong><span>新求人への移行理由が応募履歴に残る</span></li>
  </ol>
</figure>

## 再実行の前に照合する

結果不明のものは対象を確定するまで再実行を控えます。未実行のものは期限順に並べ、最も影響の大きい一件で「変更点を確認するための連絡対象を抽出する」を行い、処理結果を確認してから範囲を広げます。

## 復旧後の記録を残す

「新求人への移行理由が応募履歴に残る」ことを別の担当者が確認します。復旧した数、取り残した数、次回の検知方法を残し、必要な連絡があれば判明している影響と次の案内時点を伝えます。

関連する手順は[採用代行の実務記事](/media/hub/rpo-gyomu/)でも確認できます。
