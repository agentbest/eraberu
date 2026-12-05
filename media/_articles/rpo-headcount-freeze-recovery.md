---
title: "採用枠が一時停止したときの対応｜対応漏れから復旧する手順"
description: "採用枠が一時停止したときの対応について、抜けた対応を特定して再開する復旧手順を整理します。"
pillar: "rpo"
series: "業務別"
target: "採用枠が一時停止したときの対応"
reader: "company"
tags: ["候補者対応","採用代行"]
slug: "rpo-headcount-freeze-recovery"
related: ["rpo-headcount-freeze-intake","rpo-headcount-freeze-handover","rpo-headcount-freeze-pilot"]
pubDate: 2026-12-05
reviewedAt: 2026-12-05
---

採用枠が一時停止したときの対応では、「停止決定後も媒体や代行先から連絡が続く」ことがあります。この記事では、抜けた対応を特定して再開する復旧手順を使って、発生前の準備と担当者が取る行動を整理します。

## 影響時間を切り分ける

まず「停止決定後も媒体や代行先から連絡が続く」状態がいつから起きたかを調べます。最終正常時点以降の記録を「停止対象の求人IDと進行中の候補者」から取り出し、実行済み・未実行・結果不明に分けます。

<figure class="editorial-diagram editorial-diagram--flow">
  <figcaption>図解｜対応漏れからの復旧</figcaption>
  <ol class="editorial-diagram__cards" role="list">
    <li><strong>影響の兆候</strong><span>停止決定後も媒体や代行先から連絡が続く</span></li>
    <li><strong>状況の照合</strong><span>停止対象の求人IDと進行中の候補者</span></li>
    <li><strong>復旧した状態</strong><span>候補者ごとの連絡方針と担当者が確定する</span></li>
  </ol>
</figure>

## 再実行の前に照合する

結果不明のものは対象を確定するまで再実行を控えます。未実行のものは期限順に並べ、最も影響の大きい一件で「新規受付と進行中選考の扱いを別々に指示する」を行い、処理結果を確認してから範囲を広げます。

## 復旧後の記録を残す

「候補者ごとの連絡方針と担当者が確定する」ことを別の担当者が確認します。復旧した数、取り残した数、次回の検知方法を残し、必要な連絡があれば判明している影響と次の案内時点を伝えます。

関連する手順は[採用代行の実務記事](/media/hub/rpo-gyomu/)でも確認できます。
